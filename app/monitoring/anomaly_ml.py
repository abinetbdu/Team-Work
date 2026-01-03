"""
Simplified ML anomaly detection
"""
import numpy as np
import joblib
from sklearn.ensemble import IsolationForest
from sklearn.preprocessing import StandardScaler
import pandas as pd
from typing import List, Dict
import logging

logger = logging.getLogger(__name__)

class MLAnomalyDetector:
    """Machine Learning based anomaly detection"""
    
    def __init__(self, contamination=0.1):
        self.model = IsolationForest(
            contamination=contamination,
            random_state=42,
            n_estimators=100
        )
        self.scaler = StandardScaler()
        self.is_trained = False
        
    def train(self, normal_data: List[Dict]):
        """
        Train on normal data
        Example data: [{"response_time": 0.5, "status_code": 200, ...}, ...]
        """
        try:
            df = pd.DataFrame(normal_data)
            # Select numerical features
            numerical_features = ['response_time', 'status_code', 'content_length']
            df = df[numerical_features].fillna(0)
            
            # Scale the data
            scaled_data = self.scaler.fit_transform(df)
            
            # Train the model
            self.model.fit(scaled_data)
            self.is_trained = True
            logger.info("ML model trained successfully")
            
            # Save the model
            joblib.dump({
                'model': self.model,
                'scaler': self.scaler
            }, 'models/anomaly_detector.pkl')
            
        except Exception as e:
            logger.error(f"Error training ML model: {str(e)}")
    
    def predict(self, data_point: Dict) -> Dict:
        """
        Predict if data point is anomalous
        Returns: {"is_anomaly": bool, "confidence": float, "features": dict}
        """
        if not self.is_trained:
            return {"is_anomaly": False, "confidence": 0, "error": "Model not trained"}
        
        try:
            # Prepare the data point
            features = ['response_time', 'status_code', 'content_length']
            values = [data_point.get(f, 0) for f in features]
            
            # Scale and predict
            scaled_values = self.scaler.transform([values])
            prediction = self.model.predict(scaled_values)
            score = self.model.score_samples(scaled_values)
            
            is_anomaly = prediction[0] == -1
            confidence = float(abs(score[0]))
            
            return {
                "is_anomaly": bool(is_anomaly),
                "confidence": confidence,
                "features": data_point,
                "timestamp": datetime.now()
            }
            
        except Exception as e:
            logger.error(f"Error predicting anomaly: {str(e)}")
            return {"is_anomaly": False, "confidence": 0, "error": str(e)}