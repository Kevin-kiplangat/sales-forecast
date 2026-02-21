import os
import json
import io
import lightgbm as lgb
import tempfile
from abc import ABC, abstractmethod
from prophet.serialize import model_from_json, model_to_json
from prophet import Prophet

# --- Abstract Interface ---
class StorageBackend(ABC):
    @abstractmethod
    def load_manifest(self): pass
    @abstractmethod
    def load_global_lgbm(self, manifest): pass
    @abstractmethod
    def load_prophet_model(self, product_id: str): pass
    @abstractmethod
    def load_encoder(self, manifest): pass
    @abstractmethod
    def save_prophet_model(self, model, product_id: str): pass

# Local Storage Implementation
class LocalStorage(StorageBackend):
    def __init__(self, base_dir="D:/sales_prediction/backend/models"):
        self.base_dir = base_dir
        self.manifest_path = os.path.join(base_dir, "global_lgbm", "model_manifest.json")
        print(f"📂 Storage initialized: Local Disk ({self.base_dir})")

    def load_manifest(self):
        """Step 1: Read the Source of Truth"""
        if not os.path.exists(self.manifest_path):
            # Fallback for flat directory structures during dev
            alt_path = os.path.join(self.base_dir, "model_manifest.json")
            if os.path.exists(alt_path):
                self.manifest_path = alt_path
            else:
                raise FileNotFoundError(f"CRITICAL: Manifest missing at {self.manifest_path}")
        
        with open(self.manifest_path, 'r') as f:
            return json.load(f)

    def load_global_lgbm(self, manifest):
        """Step 2: Load Model & Verify Contract"""
        filename = manifest['active_global_model']
        # Try specific path first, then flat path
        path = os.path.join(self.base_dir, "global_lgbm", filename)
        if not os.path.exists(path):
            path = os.path.join(self.base_dir, filename)
            
        if not os.path.exists(path):
            raise FileNotFoundError(f"LGBM model file {filename} missing!")

        print(f"✅ Loading LGBM from: {path}")
        model = lgb.Booster(model_file=path)

        # --- THE CONTRACT CHECK ---
        expected_feats = manifest['global_model_config']['expected_features']
        actual_feats = model.num_feature()
        
        if actual_feats != expected_feats:
            raise ValueError(
                f"⛔ Model Contract Violation! Manifest expects {expected_feats} cols, "
                f"but loaded model has {actual_feats}. Update manifest or retrain model."
            )
        return model

    def load_encoder(self, manifest):
        """Load JSON Encoder Map (Dict lookup, not Class)"""
        filename = manifest['global_model_config']['encoder_file']
        path = os.path.join(self.base_dir, "global_lgbm", filename)
        if not os.path.exists(path):
             path = os.path.join(self.base_dir, filename)

        with open(path, 'r') as f:
            return json.load(f)

    def load_prophet_model(self, product_id: str):
        """Load Native JSON Prophet Model"""
        # Look in the folder defined in your manifest
        path = os.path.join(self.base_dir, "prophet_individual", f"{product_id}.json")
        
        if not os.path.exists(path):
            return None # Implies "New Model Needed"
            
        with open(path, 'r') as f:
            return model_from_json(f.read())

    def save_prophet_model(self, model, product_id: str):
        """Save Native JSON Prophet Model"""
        directory = os.path.join(self.base_dir, "prophet_individual")
        os.makedirs(directory, exist_ok=True)
        
        path = os.path.join(directory, f"{product_id}.json")
        with open(path, 'w') as f:
            f.write(model_to_json(model))
        print(f"✅ Saved Prophet model for {product_id}")

def get_storage_backend():
    """Factory function to return the active storage backend."""
    return LocalStorage()

