import joblib
import numpy as np
import pandas as pd # Save pandas import (i saw mistakes)
from fastapi import FastAPI
from pydantic import BaseModel
from typing import List
from starlette.middleware.cors import CORSMiddleware # <<< IMPORT REQUIRED FOR CORS

# --- 1. APPLICATION SETUP & ASSET LOADING ---

# Load machine learning artifacts once upon application startup
try:
    # Optimized XGBoost model
    next_purchase_model = joblib.load('model/next_purchase_model.pkl') 
    # Scaler fitted on the training data
    data_scaler = joblib.load('model/next_purchase_scaler.pkl')        
except FileNotFoundError:
    # An error is thrown before the application can be launched
    raise RuntimeError("CRITICAL: Model or scaler files not found. Check ../model/ directory.")


# --- 2. DATA SCHEMA VALIDATION (Pydantic) ---

# Define the expected input structure from the client/frontend
class CustomerFeatures(BaseModel):
    """Schema for validating customer feature input."""
    Recency: int  # Days since the last purchase
    Frequency: int  # Total purchase count
    Monetary: float  # Total monetary spend in the observation window
    Tenure: int  # Days since the customer's first purchase
    Avg_Basket_Value: float  # Average monetary value per transaction

    # Maintains the feature order expected by the model
    model_feature_order: List[str] = ['Recency', 'Frequency', 'Monetary', 'Tenure', 'Avg_Basket_Value']


# --- 3. FASTAPI ENDPOINTS & LOGIC ---

# ----------------
# 3.1. Defining the FastAPI Application
# ----------------
app = FastAPI(
    title="Next Purchase Prediction API",
    description="Predicts the probability of a customer's next purchase.",
    version="1.0"
)

# ----------------
# 3.2. Adding CORS Middleware (MANDATORY for Frontend Communication)
# ----------------
origins = [
    "http://localhost",
    "http://localhost:5173", # Frontend adress
    "http://127.0.0.1:5173",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"], # Allows all methods (GET, POST, OPTIONS)
    allow_headers=["*"],
)
# ----------------
# 3.3. Prediction Endpoint
# ----------------
@app.post("/predict")
def predict_next_purchase(features: CustomerFeatures):
    """
    Accepts customer features via POST request, standardizes the input, 
    and returns the probability of the customer making a next purchase.
    """
    
    # 1. Convert Pydantic data to NumPy (Ordered and Stable)
    ordered_values = [
        features.Recency, 
        features.Frequency, 
        features.Monetary, 
        features.Tenure, 
        features.Avg_Basket_Value
    ]
    # It is converted to the float64 type expected by the scaler.
    input_array = np.array([ordered_values]).astype(np.float64)
    
    # 2. Standardization
    input_scaled = data_scaler.transform(input_array)
    
    # 3. Make a guess
    prediction_proba = next_purchase_model.predict_proba(input_scaled)[:, 1][0]
    
    # 4. Return result
    prediction_label = "High Probability of Next Purchase" if prediction_proba >= 0.5 else "Low Probability / Churn Risk"
    
    # Preventing JSON errors by converting NumPy output to standard Python float.
    return {
        "status": "success",
        "prediction_probability": float(round(prediction_proba, 4)), 
        "prediction_label": prediction_label,
        "model_used": "XGBoost v1.0"
    }
# --- 4. HEALTH CHECK ---

@app.get("/")
def health_check():
    """Simple endpoint to check if the API is running."""
    return {"status": "ok", "service": "Next Purchase Predictor"}