-- CreateTable
CREATE TABLE "sales_history" (
    "product_code" TEXT NOT NULL,
    "ds" TIMESTAMP(3) NOT NULL,
    "y" DOUBLE PRECISION NOT NULL,

    CONSTRAINT "sales_history_pkey" PRIMARY KEY ("product_code","ds")
);

-- CreateTable
CREATE TABLE "sales_forecasts" (
    "product_code" TEXT NOT NULL,
    "forecast_date" TIMESTAMP(3) NOT NULL,
    "predicted_sales" DOUBLE PRECISION NOT NULL,

    CONSTRAINT "sales_forecasts_pkey" PRIMARY KEY ("product_code","forecast_date")
);

-- CreateTable
CREATE TABLE "model_metrics" (
    "id" SERIAL NOT NULL,
    "training_run_date" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "model_version" TEXT NOT NULL DEFAULT 'Hybrid-Prophet-LGBM',
    "wmape" DOUBLE PRECISION,
    "accuracy" DOUBLE PRECISION,
    "rmse" DOUBLE PRECISION,
    "mae" DOUBLE PRECISION,
    "description" TEXT,

    CONSTRAINT "model_metrics_pkey" PRIMARY KEY ("id")
);
