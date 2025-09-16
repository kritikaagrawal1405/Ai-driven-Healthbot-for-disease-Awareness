from fastapi import APIRouter, HTTPException, UploadFile, File, Form
import google.generativeai as genai
import base64
import io
from PIL import Image
import PyPDF2
import tempfile
import os
from dotenv import load_dotenv
from app.ml_model import analyze_chest_xray_detailed, analyze_chest_xray
load_dotenv()

# Create router for medical analysis endpoints
router = APIRouter(prefix="/analyze", tags=["medical-analysis"])

# Configure Gemini AI
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")
if GEMINI_API_KEY:
    genai.configure(api_key=GEMINI_API_KEY)
    model = genai.GenerativeModel('gemini-1.5-flash')
    GEMINI_AVAILABLE = True
else:
    GEMINI_AVAILABLE = False

@router.get("/supported-formats")
def get_supported_formats():
    """Get supported file formats for medical analysis"""
    return {
        "image_formats": {
            "supported_types": ["JPEG", "JPG", "PNG", "WebP"],
            "max_size": "1024x1024 pixels",
            "analysis_types": ["general", "xray", "ct_scan", "mri"]
        },
        "report_formats": {
            "supported_types": ["PDF"],
            "requirements": "PDF must contain readable text (not scanned images)"
        },
        "languages": ["english", "hindi"]
    }

@router.get("/test")
def test_medical_analysis():
    """Test endpoint for medical analysis"""
    return {"message": "Medical analysis endpoints are working!"}

@router.post("/medical-image")
async def analyze_medical_image(
    file: UploadFile = File(...),
    analysis_type: str = Form("general"),
    language: str = Form("english")
):
    """Analyze medical images (X-rays, scans, etc.) using local ResNet50 model for X-rays or Gemini AI for other types"""
    
    # Validate file type
    allowed_types = ["image/jpeg", "image/jpg", "image/png", "image/webp"]
    if file.content_type not in allowed_types:
        raise HTTPException(status_code=400, detail="Only JPEG, PNG, and WebP images are supported")
    
    try:
        # Read and process the image
        image_data = await file.read()
        image = Image.open(io.BytesIO(image_data))
        
        # Convert to RGB if necessary
        if image.mode != 'RGB':
            image = image.convert('RGB')
        
        # Check if this is an X-ray analysis - use local ResNet50 model ONLY for medical image analysis
        if analysis_type == "xray":
            # Save the uploaded image temporarily for local model processing
            with tempfile.NamedTemporaryFile(delete=False, suffix='.jpg') as temp_file:
                image.save(temp_file.name, format='JPEG', quality=95)
                temp_image_path = temp_file.name
            
            try:
                # Use local ResNet50 model for X-ray analysis
                analysis_result = analyze_chest_xray_detailed(temp_image_path)
                
                # Format the response to match the expected API structure
                if "error" in analysis_result:
                    analysis_text = f"**Analysis Error**: {analysis_result['error']}\n\n"
                    analysis_text += "Please try again with a valid chest X-ray image."
                else:
                    analysis_text = f"**AI-Powered Chest X-ray Analysis**\n\n"
                    analysis_text += f"**Diagnosis**: {analysis_result['diagnosis']}\n"
                    analysis_text += f"**Confidence Level**: {analysis_result['confidence']:.1%}\n"
                    analysis_text += f"**Risk Assessment**: {analysis_result.get('risk_level', 'Unknown')}\n\n"
                    
                    analysis_text += f"**Detailed Analysis**:\n"
                    analysis_text += f"• Pneumonia Probability: {analysis_result.get('probability_pneumonia', 0):.1%}\n\n"
                    
                    analysis_text += f"**Recommendations**:\n"
                    for i, rec in enumerate(analysis_result.get('recommendations', []), 1):
                        analysis_text += f"{i}. {rec}\n"
                    
                    analysis_text += f"\n{analysis_result.get('disclaimer', '')}"
                
                return {
                    "analysis": analysis_text,
                    "file_name": file.filename,
                    "file_type": file.content_type,
                    "analysis_type": analysis_type,
                    "language": language,
                    "ai_provider": "resnet50_local",
                    "model_details": {
                        "model_type": "ResNet50",
                        "specialized_for": "Pneumonia Detection",
                        "confidence": analysis_result.get('confidence', 0),
                        "diagnosis": analysis_result.get('diagnosis', 'Unknown')
                    },
                    "disclaimer": "⚠️ This analysis uses a local AI model and is for informational purposes only. Always consult with qualified healthcare professionals for medical diagnosis and treatment decisions."
                }
                
            finally:
                # Clean up temporary file
                try:
                    os.unlink(temp_image_path)
                except:
                    pass
        
        # For non-X-ray analysis, fall back to Gemini AI if available
        elif GEMINI_AVAILABLE:
            # Resize if too large (Gemini has size limits)
            max_size = (1024, 1024)
            if image.size[0] > max_size[0] or image.size[1] > max_size[1]:
                image.thumbnail(max_size, Image.Resampling.LANCZOS)
            
            # Convert to base64 for Gemini
            buffer = io.BytesIO()
            image.save(buffer, format='JPEG', quality=85)
            image_base64 = base64.b64encode(buffer.getvalue()).decode()
            
            # Create analysis prompt based on type
            analysis_prompts = {
                "ct_scan": """
                You are a medical AI assistant analyzing a CT scan image. Please provide:
                1. **Image Description**: Describe the anatomical structures visible
                2. **Potential Findings**: Identify any abnormalities, lesions, or conditions
                3. **Medical Assessment**: Provide a professional medical interpretation
                4. **Recommendations**: Suggest next steps or follow-up care
                5. **Important Notes**: Include any urgent findings that require immediate attention
                
                Please be thorough but remember this is for informational purposes only.
                """,
                "mri": """
                You are a medical AI assistant analyzing an MRI image. Please provide:
                1. **Image Description**: Describe the anatomical structures visible
                2. **Potential Findings**: Identify any abnormalities, lesions, or conditions
                3. **Medical Assessment**: Provide a professional medical interpretation
                4. **Recommendations**: Suggest next steps or follow-up care
                5. **Important Notes**: Include any urgent findings that require immediate attention
                
                Please be thorough but remember this is for informational purposes only.
                """,
                "general": """
                You are a medical AI assistant analyzing a medical image. Please provide:
                1. **Image Description**: Describe what you can see in the image
                2. **Potential Findings**: Identify any abnormalities or conditions visible
                3. **Medical Assessment**: Provide a professional medical interpretation
                4. **Recommendations**: Suggest next steps or follow-up care
                5. **Important Notes**: Include any urgent findings that require immediate attention
                
                Please be thorough but remember this is for informational purposes only.
                """
            }
            
            prompt = analysis_prompts.get(analysis_type, analysis_prompts["general"])
            
            # Add language instruction
            if language == "hindi":
                prompt += "\n\nPlease respond in Hindi (हिन्दी) if possible, otherwise in English."
            else:
                prompt += "\n\nPlease respond in English."
            
            # Add disclaimer
            prompt += "\n\n⚠️ IMPORTANT DISCLAIMER: This analysis is for informational purposes only and should not replace professional medical diagnosis. Always consult with qualified healthcare professionals for medical decisions."
            
            # Use Gemini to analyze the image
            model_vision = genai.GenerativeModel('gemini-1.5-flash')
            
            # Create the content with image
            content = {
                "parts": [
                    {"text": prompt},
                    {
                        "inline_data": {
                            "mime_type": "image/jpeg",
                            "data": image_base64
                        }
                    }
                ]
            }
            
            response = model_vision.generate_content(content)
            
            return {
                "analysis": response.text,
                "file_name": file.filename,
                "file_type": file.content_type,
                "analysis_type": analysis_type,
                "language": language,
                "ai_provider": "gemini",
                "disclaimer": "⚠️ This analysis is for informational purposes only. Always consult with qualified healthcare professionals for medical diagnosis and treatment decisions."
            }
        
        else:
            # No AI service available
            raise HTTPException(
                status_code=503, 
                detail="AI analysis service is not available. For X-ray analysis, ensure the ResNet50 model is properly configured. For other image types, Gemini AI service is required."
            )
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error analyzing image: {str(e)}")

@router.post("/medical-report")
async def analyze_medical_report(
    file: UploadFile = File(...),
    language: str = Form("english")
):
    """Analyze medical reports (PDF format) using Gemini AI"""
    
    if not GEMINI_AVAILABLE:
        raise HTTPException(status_code=503, detail="Gemini AI service is not available")
    
    # Validate file type
    if file.content_type != "application/pdf":
        raise HTTPException(status_code=400, detail="Only PDF files are supported")
    
    try:
        # Read and extract text from PDF
        pdf_data = await file.read()
        
        # Extract text from PDF
        pdf_text = ""
        with tempfile.NamedTemporaryFile(delete=False, suffix='.pdf') as temp_file:
            temp_file.write(pdf_data)
            temp_file.flush()
            
            with open(temp_file.name, 'rb') as pdf_file:
                pdf_reader = PyPDF2.PdfReader(pdf_file)
                for page in pdf_reader.pages:
                    pdf_text += page.extract_text() + "\n"
        
        if not pdf_text.strip():
            raise HTTPException(status_code=400, detail="Could not extract text from PDF. Please ensure the PDF contains readable text.")
        
        # Create analysis prompt
        prompt = f"""
        You are a medical AI assistant analyzing a medical report. Please provide:
        
        1. **Report Summary**: Provide a clear summary of the medical report
        2. **Key Findings**: Highlight the most important medical findings and results
        3. **Medical Assessment**: Provide interpretation of the findings and their significance
        4. **Recommendations**: Suggest next steps, follow-up care, or treatments based on the findings
        5. **Important Notes**: Highlight any urgent findings or red flags that require immediate attention
        
        Medical Report Content:
        {pdf_text[:4000]}  # Limit to avoid token limits
        
        Please be thorough but remember this is for informational purposes only.
        """
        
        # Add language instruction
        if language == "hindi":
            prompt += "\n\nPlease respond in Hindi (हिन्दी) if possible, otherwise in English."
        else:
            prompt += "\n\nPlease respond in English."
        
        # Add disclaimer
        prompt += "\n\n⚠️ IMPORTANT DISCLAIMER: This analysis is for informational purposes only and should not replace professional medical diagnosis. Always consult with qualified healthcare professionals for medical decisions."
        
        # Use Gemini to analyze the report
        response = model.generate_content(prompt)
        
        return {
            "analysis": response.text,
            "file_name": file.filename,
            "file_type": file.content_type,
            "language": language,
            "ai_provider": "gemini",
            "disclaimer": "⚠️ This analysis is for informational purposes only. Always consult with qualified healthcare professionals for medical diagnosis and treatment decisions."
        }
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error analyzing report: {str(e)}")

