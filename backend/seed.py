# seed.py
import asyncio
import pandas as pd
import json
from prisma import Prisma

async def seed_data():
    db = Prisma()
    await db.connect()

    print(">>> 🌱 Seeding Database...")

    # --- 1. Seed History (from sales_data_final.csv) ---
    try:
        print("   -> Loading History...")
        df = pd.read_csv('D:/sales_prediction/backend/datasets/sales_data_final.csv')

        id_vars = ['Product_Code']
        date_cols = [c for c in df.columns if c not in id_vars]
        df_long = df.melt(id_vars=id_vars, value_vars=date_cols, var_name='ds', value_name='y')
        df_long['ds'] = pd.to_datetime(df_long['ds'])

        history_records = [
            {
                'product_code': str(row['Product_Code']),
                'ds': row['ds'],
                'y': float(row['y']),
            }
            for _, row in df_long.iterrows()
        ]

        await db.saleshistory.create_many(data=history_records, skip_duplicates=True)
        print(f"   ✅ Inserted {len(history_records)} history records.")
    except Exception as e:
        print(f"   ❌ Error seeding history: {e}")

    # --- 2. Seed Forecasts (from forecasts.csv exported by notebook) ---
    try:
        print("   -> Loading Forecasts...")
        df_forecast = pd.read_csv('D:/sales_prediction/backend/storage/final_forecast_backup.csv')
        df_forecast['forecast_date'] = pd.to_datetime(df_forecast['forecast_date'])

        forecast_records = [
            {
                'product_code': str(row['product_code']),
                'forecast_date': row['forecast_date'].to_pydatetime(),
                'predicted_sales': float(row['predicted_sales']),
            }
            for _, row in df_forecast.iterrows()
        ]

        await db.salesforecast.delete_many()
        await db.salesforecast.create_many(data=forecast_records, skip_duplicates=True)
        print(f"   ✅ Inserted {len(forecast_records)} forecast records.")
    except Exception as e:
        print(f"   ❌ Error seeding forecasts: {e}")

    # --- 3. Seed Metrics (from metrics.json exported by notebook) ---
    try:
        print("   -> Loading Metrics...")
        with open('D:/sales_prediction/backend/models/global_lgbm/metrics.json', 'r') as f:
            metrics = json.load(f)

        await db.modelmetric.create(
            data={
                'training_run_date': pd.Timestamp.now().to_pydatetime(),
                'model_version': 'Hybrid-Prophet-LGBM-v1',
                'wmape': float(metrics['wmape']),
                'accuracy': float(metrics['accuracy']),
                'rmse': float(metrics['rmse']),
                'mae': float(metrics['mae']),
                'description': 'Automated Weekly Retraining',
            }
        )
        print("   ✅ Inserted metrics from notebook.")
    except Exception as e:
        print(f"   ❌ Error seeding metrics: {e}")

    await db.disconnect()
    print(">>> 🌱 Seeding Complete!")

if __name__ == '__main__':
    asyncio.run(seed_data())
