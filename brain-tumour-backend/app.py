from fastapi import FastAPI, UploadFile, File  # type: ignore[import]
from fastapi.middleware.cors import CORSMiddleware  # type: ignore[import]
from tensorflow.keras.models import load_model  # type: ignore[import]
from PIL import Image  # type: ignore[import]
import numpy as np  # type: ignore[import]

app = FastAPI(title="Brain Tumour Detection API")

# Allow React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load model once at startup
model = load_model("brain_tumour_cnn_v1.keras")

# IMPORTANT: Replace with the exact order from encoder.classes_
CLASS_NAMES = [
    "glioma",
    "meningioma",
    "notumor",
    "pituitary"
]


def preprocess_image(image):
    image = image.convert("L")  # grayscale

    image = image.resize((128, 128))

    image = np.array(image)

    image = image.astype("float32") / 255.0

    image = np.expand_dims(image, axis=-1)

    image = np.expand_dims(image, axis=0)

    return image


@app.get("/")
def home():
    return {"message": "Brain Tumour API Running"}


@app.post("/predict")
async def predict(file: UploadFile = File(...)):

    image = Image.open(file.file)

    processed = preprocess_image(image)

    prediction = model.predict(processed, verbose=0)

    predicted_index = int(np.argmax(prediction))

    confidence = float(np.max(prediction))

    probabilities = {
        CLASS_NAMES[i]: float(prediction[0][i])
        for i in range(len(CLASS_NAMES))
    }

    return {
        "prediction": CLASS_NAMES[predicted_index],
        "confidence": confidence,
        "probabilities": probabilities
    }