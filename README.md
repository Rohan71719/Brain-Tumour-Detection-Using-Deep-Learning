# 🧠 NeuroScan: AI-Powered Brain Tumor Detection System

NeuroScan is a deep learning-based web application for automated brain tumor detection from MRI images. It uses a Convolutional Neural Network (CNN) to classify brain MRI scans into four categories: **Glioma**, **Meningioma**, **Pituitary Tumor**, and **No Tumor**. The trained model is integrated into a responsive web application, enabling users to upload MRI images and receive real-time predictions with confidence scores.

---

## 🚀 Features

- 🧠 Brain tumor detection using a trained CNN model
- 📤 Upload MRI brain images for analysis
- ⚡ Real-time prediction with confidence scores
- 📊 Displays probability distribution for all classes
- 📝 Prediction history for previously analyzed images
- 📚 Brain Atlas module for educational reference
- 📱 Responsive and user-friendly interface
- 🔄 End-to-end integration of frontend and backend

---

## 🩺 Tumor Classes

The model classifies MRI images into the following categories:

- Glioma Tumor
- Meningioma Tumor
- Pituitary Tumor
- No Tumor

---

## 🛠️ Tech Stack

### Frontend
- React
- Vite
- HTML5
- CSS3
- JavaScript

### Backend
- Python
- Flask

### Deep Learning
- TensorFlow
- Keras
- OpenCV
- NumPy
- Pillow (PIL)

---

## 📂 Project Structure

```text
Brain-Tumor-Detection/
│
├── brain-tumour-frontend/      # React + Vite Frontend
│
├── brain-tumour-backend/       # Flask Backend
│
├── screenshots     
│
└── README.md
```

---

## ⚙️ Installation

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/your-username/Brain-Tumour-Detection.git

cd Brain-Tumour-Detection
```

---

### 2️⃣ Frontend Setup

```bash
cd brain-tumour-frontend

npm install

npm run dev
```

Frontend runs on:

```
http://localhost:5173
```

---

### 3️⃣ Backend Setup

```bash
cd brain-tumour-backend

pip install -r requirements.txt

python app.py
```

Backend runs on:

```
http://localhost:5000
```

---

## 📸 Application Modules

- Home Page
- MRI Image Analysis
- Prediction Results
- Prediction History
- Brain Atlas
- About Page

---

## 🎯 Model Performance

- **Model:** Convolutional Neural Network (CNN)
- **Accuracy:** ~93.74%
- **Classes:** 4
- **Framework:** TensorFlow/Keras

---

## 🔮 Future Enhancements

- DICOM image support
- Explainable AI (Grad-CAM)
- Hospital Information System (HIS) integration
- Cloud deployment
- User authentication
- Telemedicine support

---

## 📖 Project Objective

The objective of NeuroScan is to assist in the early detection of brain tumors by combining deep learning with a web-based interface. The system demonstrates the practical deployment of an AI model for MRI image classification and serves as an educational and research-oriented diagnostic support application.

---

## 👨‍💻 Authors

Developed as a **Final Year B.Tech Project**.

**Team Members**

- Rohan Sen
- Sparshak Ghosh
- Utsav Pandit
- Tanmoy Sarkar

---

## 📜 License

This project is developed for academic and educational purposes.
