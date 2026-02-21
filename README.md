
**Sale Prediction – Hybrid Sales Forecasting System**


A production-ready Sales Prediction system that forecasts future sales for multiple products using a hybrid machine learning approach.
The system is designed to deliver accurate, business-oriented forecasts even with limited historical data.

**Project Overview**

This project predicts weekly sales for 800+ products over a 2-year forecast horizon, using only 52 values per product of weekly historical data.
To overcome data constraints, a Hybrid Ensemble Model is used:

Facebook's Prophet for trend (adaptive Linear & Logistic curves) and seasonality (recurring patterns) detection

LightGBM for learning global correction patterns and the Final Ensemble Model

This approach combines time-series forecasting of Prophet with machine learning intelligence of LightGBM.

**Objectives**

*Forecast sales accurately with short historical data

Handle zero and intermittent sales

Provide business-relevant evaluation metrics

Support batch forecasting and live retraining (Only at training phase)

Enable scalable deployment using APIs*

**Level 1: Facebook Prophet**

Captures yearly seasonality and trend

Handles missing values and noisy data

Suitable for short time-series datasets

**Level 2: LightGBM**

Uses Prophet predictions as features

Learns cross-product and global sales patterns

Corrects Prophet prediction errors

**Data Pipeline**

Convert wide-format sales data to long format

Apply log transformation to stabilize variance

Generate cyclical time features (week/month)

Encode product identifiers

**Train hybrid model**

Store forecasts and metrics in the database

**Evaluation Metrics**

WMAPE (Weighted Mean Absolute Percentage Error)

MAE (Mean Absolute Error)

RMSE (Root Mean Square Error)

Business Accuracy = 1 − WMAPE

Metrics are selected to reflect real business impact.

**Tech Stack**
Backend
FastAPI

Facebook Prophet

LightGBM

PostgreSQL

Prisma ORM

**Frontend**

React

Material UI

Recharts

Storage

**Local filesystem (development)**

✨ To Run Locally: (Follow the steps below)
Prerequisites:

**Backend Configuration:**

In the backend folder, create a .env file with your custom credentials as below:

```go
DATABASE_URL="postgresql://db_username:db_password@localhost:5432/database_name"
APP_ENV="development"
```


Create and Set Up a Virtual Environment:

Navigate to the backend directory and create a virtual environment:



**cd backend**
`python -m venv venv`


Activate the virtual environment:

```python
.\venv\Scripts\Activate   # On Windows
# OR
source venv/bin/activate  # On macOS/Linux
```


**Install Dependencies:**

Run the following command to install the necessary Python dependencies:


`pip install -r requirements.txt`



**Prisma Setup:**

Generate Prisma client:

`prisma generate`


**Run database migration:**

`prisma migrate dev --name init`


**Install Jupyter Kernel:**

Install Jupyter kernel to run notebooks in the virtual environment:

`pip install ipykernel`
`python -m ipykernel install --user --name=venv --display-name "Python (venv)"`


**Start Jupyter Lab:**

Run Jupyter Lab to start your notebook environment:

`jupyter lab`


**Run the Seeder Script:**

Populate the database with initial data using the seed.py script:

`python seed.py`


**Start FastAPI Application:**

*Run the FastAPI app locally:*

`uvicorn main:app --reload`

**Frontend Setup:**

Navigate to Frontend Directory:

`cd frontend`


Install Frontend Dependencies:

`npm install`


Start Frontend Application:

`npm run dev`


Now, you should be able to access the frontend at http://localhost:3000 and the backend API at http://localhost:8000.

**API Endpoints**
`Method	Endpoint	Description
GET	/sales/history/{id}	Fetch historical sales data for product
GET	/sales/forecast/{id}	Fetch forecasted sales for product
GET	/metrics/model/	Fetch metrics of the trained model
POST	/sales/forecast/live/{id}	Live retraining & update for product`
Dashboard Features

Sales history visualization

Forecast charts (weekly / monthly / yearly)

KPI cards (Revenue, Growth, Accuracy)

Product heatmap & leaderboard

Export forecasts to CSV

Project Status

 Data pipeline implemented

 Hybrid model trained and validated

 Backend API developed

 Frontend dashboard integrated

 Ready for deployment

 We achieved more than 84% accuracy with the new Ensemble model (from 71% using LightGBM only).

Use Cases

Demand forecasting

Inventory planning

Supply chain optimization

Business decision support