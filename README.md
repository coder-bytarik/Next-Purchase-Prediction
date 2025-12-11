Harika, İngilizce olması çok daha profesyonel duracaktır. Özellikle uluslararası iş başvurularında veya teknoloji dünyasının genel standardında İngilizce README her zaman bir artı puandır.

Aşağıda, projenin teknik derinliğini ve "Full-Stack + AI" entegrasyonunu vurgulayan profesyonel **İngilizce README.md** taslağı bulunmaktadır.

Bunu kopyalayıp `README.md` dosyasının içine yapıştırabilirsin.

````markdown
# 🛍️ Next Purchase Prediction System

**An End-to-End Full-Stack AI Application bridging Machine Learning and Modern Web Technologies.**

## 🚀 Project Overview

This project is a predictive analytics platform designed to calculate the probability of a specific customer making a purchase within the next 90 days. By leveraging historical customer data (RFM Analysis) and an optimized **XGBoost** model, it provides real-time insights through a responsive web interface.

The system demonstrates a seamless integration between a Python-based Machine Learning backend and a React-based frontend.

---

## 🛠️ Tech Stack

### **Backend & Machine Learning**

- **Language:** Python 3.x
- **Framework:** FastAPI (High-performance web framework)
- **ML Libraries:** XGBoost, Scikit-learn, Pandas, NumPy
- **Data Validation:** Pydantic
- **Server:** Uvicorn

### **Frontend**

- **Framework:** React (Vite)
- **Styling:** Tailwind CSS
- **Language:** JavaScript (ES6+)
- **HTTP Client:** Fetch API

---

## ✨ Key Features

- **Real-Time Predictions:** Instant probability calculation based on user input.
- **Interactive Dashboard:** Adjustable sliders for RFM metrics (Recency, Frequency, Monetary, Tenure).
- **Scalable Architecture:** Decoupled Frontend and Backend for independent scaling.
- **Robust Error Handling:** Comprehensive data validation and error management (CORS, Input Types).
- **Responsive Design:** Fully responsive UI built with Tailwind CSS.

---

## ⚙️ Installation & Setup

Follow these steps to run the project locally.

### Prerequisites

- Node.js & npm
- Python 3.8+

### 1. Backend Setup (FastAPI)

Navigate to the project root directory:

```bash
# 1. Create a virtual environment
python -m venv venv

# 2. Activate the virtual environment
# For Windows:
venv\Scripts\activate
# For Mac/Linux:
source venv/bin/activate

# 3. Install dependencies
pip install -r requirements.txt

# 4. Start the API Server
uvicorn src.api:app --reload --port 8000
```
````

_The API will be available at `http://127.0.0.1:8000`._

### 2\. Frontend Setup (React)

Open a new terminal and navigate to the `frontend` folder:

```bash
cd frontend

# 1. Install dependencies
npm install

# 2. Start the Development Server
npm run dev
```

_The application will run at `http://localhost:5173`._

---

## 🧠 Model Information

The core of this application is a classification model trained on e-commerce datasets.

- **Algorithm:** XGBoost Classifier
- **Features Used:**
  - **Recency:** Days since last purchase.
  - **Frequency:** Total number of transactions.
  - **Monetary:** Total spending amount.
  - **Tenure:** Customer lifespan in days.
  - **Avg Basket Value:** Average spending per transaction.
- **Performance:** Optimized for high Recall/Accuracy to effectively identify potential churn or loyal customers.

---

## 📂 Project Structure

```bash
Next_Purchase_Prediction/
├── frontend/             # React Frontend
│   ├── src/
│   ├── tailwind.config.js
│   └── package.json
├── model/                # ML Artifacts
│   ├── next_purchase_model.pkl
│   └── next_purchase_scaler.pkl
├── src/                  # Backend Source Code
│   └── api.py            # FastAPI Application
├── venv/                 # Python Virtual Environment
├── requirements.txt      # Python Dependencies
└── README.md             # Project Documentation
```

## 👨‍💻 Author

**Tarık**

- [GitHub Profile](https://github.com/coder-bytarik)
- [LinkedIn Profile](https://www.linkedin.com/in/mehmet-tar%C4%B1k-cengiz/)

---

_This project was developed for educational purposes to demonstrate Full-Stack AI integration skills._

```

```
