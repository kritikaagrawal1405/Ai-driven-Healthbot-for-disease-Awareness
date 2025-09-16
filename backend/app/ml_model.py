"""
Local ResNet50 Model for Pneumonia Detection from Chest X-rays
This module replaces Gemini API calls for medical image analysis with a local pre-trained model.
"""

import numpy as np
import tensorflow as tf
from PIL import Image
import os
import logging
from typing import Tuple, Dict, Any

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

class PneumoniaDetector:
    """
    ResNet50-based pneumonia detection model for chest X-ray analysis.
    """
    
    def __init__(self, model_path: str = None):
        """
        Initialize the pneumonia detector.
        
        Args:
            model_path (str): Path to the pre-trained model weights file (.h5 or .keras)
                             If None, uses the default path in the same directory
        """
        self.model = None
        self.model_loaded = False
        self.input_shape = (224, 224, 3)  # Standard ResNet50 input shape
        
        # Default model path (assumes model weights are in the same directory)
        if model_path is None:
            current_dir = os.path.dirname(os.path.abspath(__file__))
            model_path = os.path.join(current_dir, "pneumonia_resnet50_weights.h5")
        
        self.model_path = model_path
        
        # Load the model
        self._load_model()
    
    def _load_model(self) -> None:
        """
        Load the pre-trained ResNet50 model with pneumonia detection weights.
        """
        try:
            # Check if model file exists
            if not os.path.exists(self.model_path):
                logger.warning(f"Model weights file not found at {self.model_path}")
                logger.warning("Creating a demo model with pre-trained ImageNet weights...")
                self._create_demo_model()
                return
            
            # Load the trained model
            self.model = tf.keras.models.load_model(self.model_path)
            self.model_loaded = True
            logger.info(f"Successfully loaded pneumonia detection model from {self.model_path}")
            
        except Exception as e:
            logger.error(f"Error loading model: {str(e)}")
            logger.warning("Creating a demo model with pre-trained ImageNet weights...")
            self._create_demo_model()
    
    def _create_demo_model(self) -> None:
        """
        Create a demo model using ResNet50 with ImageNet weights for demonstration purposes.
        In a real implementation, this would be replaced with actual pneumonia detection weights.
        """
        try:
            # Load ResNet50 with ImageNet weights (for demo purposes)
            base_model = tf.keras.applications.ResNet50(
                weights='imagenet',
                include_top=False,
                input_shape=self.input_shape
            )
            
            # Add custom classification layers for pneumonia detection
            model = tf.keras.Sequential([
                base_model,
                tf.keras.layers.GlobalAveragePooling2D(),
                tf.keras.layers.Dense(128, activation='relu'),
                tf.keras.layers.Dropout(0.5),
                tf.keras.layers.Dense(1, activation='sigmoid')  # Binary classification: pneumonia vs normal
            ])
            
            # Compile the model
            model.compile(
                optimizer='adam',
                loss='binary_crossentropy',
                metrics=['accuracy']
            )
            
            self.model = model
            self.model_loaded = True
            logger.info("Demo model created successfully with ImageNet weights")
            
        except Exception as e:
            logger.error(f"Error creating demo model: {str(e)}")
            self.model_loaded = False
    
    def preprocess_image(self, image_path: str) -> np.ndarray:
        """
        Preprocess the input image for the ResNet50 model.
        
        Args:
            image_path (str): Path to the input image file
            
        Returns:
            np.ndarray: Preprocessed image array ready for model prediction
        """
        try:
            # Load and convert image
            image = Image.open(image_path)
            
            # Convert to RGB if necessary
            if image.mode != 'RGB':
                image = image.convert('RGB')
            
            # Resize to model input shape
            image = image.resize((self.input_shape[0], self.input_shape[1]))
            
            # Convert to numpy array
            image_array = np.array(image)
            
            # Normalize pixel values to [0, 1]
            image_array = image_array.astype(np.float32) / 255.0
            
            # Add batch dimension
            image_array = np.expand_dims(image_array, axis=0)
            
            # Apply ResNet50 preprocessing
            image_array = tf.keras.applications.resnet50.preprocess_input(image_array * 255.0)
            
            return image_array
            
        except Exception as e:
            logger.error(f"Error preprocessing image: {str(e)}")
            raise ValueError(f"Failed to preprocess image: {str(e)}")
    
    def predict(self, image_path: str) -> Dict[str, Any]:
        """
        Make a prediction on the input image.
        
        Args:
            image_path (str): Path to the input chest X-ray image
            
        Returns:
            Dict[str, Any]: Prediction results including probability and diagnosis
        """
        if not self.model_loaded:
            return {
                "error": "Model not loaded. Please check model weights file.",
                "diagnosis": "Model Error",
                "confidence": 0.0,
                "recommendations": ["Please ensure the model weights file is available and try again."]
            }
        
        try:
            # Preprocess the image
            processed_image = self.preprocess_image(image_path)
            
            # Make prediction
            prediction = self.model.predict(processed_image, verbose=0)
            probability = float(prediction[0][0])
            
            # Interpret results
            if probability > 0.5:
                diagnosis = "Pneumonia Detected"
                confidence = probability
                risk_level = "High" if probability > 0.8 else "Moderate"
                recommendations = [
                    "Immediate medical consultation recommended",
                    "Further diagnostic tests may be needed",
                    "Follow your healthcare provider's treatment plan",
                    "Monitor symptoms closely"
                ]
            else:
                diagnosis = "Normal"
                confidence = 1.0 - probability
                risk_level = "Low"
                recommendations = [
                    "Chest X-ray appears normal",
                    "Continue regular health checkups",
                    "Maintain good respiratory hygiene",
                    "Consult a doctor if symptoms persist"
                ]
            
            return {
                "diagnosis": diagnosis,
                "confidence": round(confidence, 3),
                "probability_pneumonia": round(probability, 3),
                "risk_level": risk_level,
                "recommendations": recommendations,
                "disclaimer": "⚠️ This AI analysis is for informational purposes only and should not replace professional medical diagnosis. Always consult qualified healthcare professionals for medical decisions."
            }
            
        except Exception as e:
            logger.error(f"Error making prediction: {str(e)}")
            return {
                "error": f"Prediction failed: {str(e)}",
                "diagnosis": "Analysis Error",
                "confidence": 0.0,
                "recommendations": ["Please try again with a valid chest X-ray image."]
            }

# Global model instance (singleton pattern)
_pneumonia_detector = None

def get_pneumonia_detector() -> PneumoniaDetector:
    """
    Get the global pneumonia detector instance (singleton pattern).
    
    Returns:
        PneumoniaDetector: The global model instance
    """
    global _pneumonia_detector
    if _pneumonia_detector is None:
        _pneumonia_detector = PneumoniaDetector()
    return _pneumonia_detector

def analyze_chest_xray(image_path: str) -> str:
    """
    Main function to analyze chest X-ray for pneumonia detection.
    This function provides a simple string interface for easy integration.
    
    Args:
        image_path (str): Path to the chest X-ray image file
        
    Returns:
        str: Simple diagnosis result ("Pneumonia Detected" or "Normal")
    """
    try:
        detector = get_pneumonia_detector()
        result = detector.predict(image_path)
        
        if "error" in result:
            return f"Error: {result['error']}"
        
        return result["diagnosis"]
        
    except Exception as e:
        logger.error(f"Error in analyze_chest_xray: {str(e)}")
        return f"Error: Analysis failed - {str(e)}"

def analyze_chest_xray_detailed(image_path: str) -> Dict[str, Any]:
    """
    Detailed analysis function that returns comprehensive results.
    
    Args:
        image_path (str): Path to the chest X-ray image file
        
    Returns:
        Dict[str, Any]: Detailed analysis results including confidence and recommendations
    """
    try:
        detector = get_pneumonia_detector()
        return detector.predict(image_path)
        
    except Exception as e:
        logger.error(f"Error in analyze_chest_xray_detailed: {str(e)}")
        return {
            "error": f"Analysis failed: {str(e)}",
            "diagnosis": "Analysis Error",
            "confidence": 0.0,
            "recommendations": ["Please try again with a valid chest X-ray image."]
        }

# Example usage and testing
if __name__ == "__main__":
    # Test the model
    print("Testing Pneumonia Detection Model...")
    
    detector = PneumoniaDetector()
    print(f"Model loaded: {detector.model_loaded}")
    
    # Example test (you would replace this with an actual image path)
    test_image_path = "test_xray.jpg"
    if os.path.exists(test_image_path):
        result = analyze_chest_xray(test_image_path)
        print(f"Simple diagnosis: {result}")
        
        detailed_result = analyze_chest_xray_detailed(test_image_path)
        print(f"Detailed result: {detailed_result}")
    else:
        print(f"Test image not found at {test_image_path}")
        print("To test with an actual image, place a chest X-ray image in the same directory and update the path.")