# 🛒 Online Shoppers Intention Prediction – MLOps Project

## 📌 Project Overview

The **Online Shoppers Intention Prediction** project is a Machine Learning application that predicts whether an online shopper is likely to make a purchase based on their browsing behavior and session information.

The project demonstrates an end-to-end MLOps workflow, including ETL pipelines, model training, API development, Docker containerization, CI/CD automation, and cloud deployment.

## 🎯 Project Objectives

- Predict whether an online visitor will purchase a product.
- Analyze customer browsing behavior and session activity.
- Build an automated ETL pipeline.
- Train and save a Machine Learning model.
- Deploy the trained model using FastAPI.
- Containerize the application using Docker.
- Automate testing and deployment using GitHub Actions.

## 🛠️ Tech Stack

| Category | Technologies |
|---|---|
| Programming Language | Python |
| Data Processing | Pandas, NumPy |
| Machine Learning | Scikit-learn |
| Database | MySQL, PostgreSQL |
| API Development | FastAPI |
| Frontend | HTML, CSS, JavaScript |
| Model Tracking | MLflow |
| Containerization | Docker |
| CI/CD | GitHub Actions |
| Deployment | Render |
| Monitoring | Evidently AI |
| Scheduling | APScheduler |

## 📊 Dataset

The project uses the **Online Shoppers Purchasing Intention Dataset**.

Important features include:

- Administrative pages and duration
- Informational pages and duration
- Product-related pages and duration
- Bounce rates and exit rates
- Page values and special day
- Month
- Operating systems and browsers
- Region and traffic type
- Visitor type
- Weekend

**Target Variable: Revenue**
- `1` – Purchase
- `0` – No Purchase

## ⚙️ Project Workflow

1. **Data Extraction:** Extract data from MySQL.
2. **Data Transformation:** Clean and preprocess the data.
3. **Data Loading:** Load transformed data into PostgreSQL.
4. **Model Training:** Train a Machine Learning model.
5. **Model Saving:** Save the model, scaler, and feature selector using Pickle.
6. **API Development:** Build prediction and health-check endpoints using FastAPI.
7. **Frontend Integration:** Connect the frontend with the prediction API.
8. **Dockerization:** Package the application into a Docker image.
9. **CI/CD Pipeline:** Automate testing and Docker image building using GitHub Actions.
10. **Deployment:** Deploy the application on Render.

## 🧠 Machine Learning Pipeline

The application accepts 17 input features describing a shopper's browsing session.

The prediction pipeline includes:

- Feature scaling
- Feature selection
- Model prediction
- Purchase probability calculation

The application returns:
- Predicted class (Purchase / No Purchase)
- Prediction probability
- Prediction message

## 🔌 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Opens the web application |
| GET | `/health` | Checks API health |
| POST | `/predict` | Predicts purchasing intention |
| GET | `/docs` | Interactive Swagger documentation |

### Example Prediction Response

```json
{
  "prediction": 1,
  "probability": 0.85,
  "message": "Will Purchase"
}
```

*Example response for illustration.*

## 🐳 Docker

Build the Docker image:

```bash
docker build -t shopper-ml .
```

Run the Docker container:

```bash
docker run -p 8000:8000 shopper-ml
```

Open the application at `http://localhost:8000`.

## 🔄 CI/CD Pipeline

GitHub Actions automates the CI/CD workflow:

- Triggering on pushes and pull requests to the main branch.
- Setting up the Python environment.
- Installing project dependencies.
- Setting up test databases.
- Running automated tests using Pytest.
- Building and pushing the Docker image to Docker Hub.

## ☁️ Deployment

The FastAPI application is deployed on Render.

## 📁 Project Structure

```text
OnlineShopper-Intent/
│
├── api/
│   ├── main.py
│   ├── static/
│   │   ├── style.css
│   │   └── script.js
│   └── templates/
│       └── index.html
│
├── etl/
│   ├── extract.py
│   ├── transform.py
│   └── load.py
│
├── ml/
│   ├── train.py
│   ├── predict.py
│   ├── model.pkl
│   ├── scaler.pkl
│   ├── selector.pkl
│   └── selected_features.pkl
│
├── monitoring/
│   └── drift_report.py
│
├── scheduler/
│   └── retrain_job.py
│
├── sql/
│   └── seed.sql
│
├── tests/
│   └── test_api.py
│
├── .github/
│   └── workflows/
│       └── ci_cd.yml
│
├── Dockerfile
├── requirements.txt
├── render.yaml
├── .env.example
└── README.md
```

## 💻 Local Setup and Installation

### 1. Clone the repository

```bash
git clone https://github.com/Yashvikakhatke/Onlineshoppr_intent.git
```

### 2. Navigate to the project directory

```bash
cd Onlineshoppr_intent
```

### 3. Create a virtual environment

```bash
python -m venv venv
```

Activate on Windows:

```bash
venv\Scripts\activate
```

### 4. Install dependencies

```bash
pip install -r requirements.txt
```

### 5. Configure environment variables

Create a `.env` file using `.env.example` as a reference.

Configure your local MySQL and PostgreSQL database connections. Never commit your actual `.env` file or credentials to GitHub.

### 6. Run the ETL pipeline

```bash
python etl/extract.py
python etl/transform.py
python etl/load.py
```

### 7. Train the model

```bash
python ml/train.py
```

### 8. Start the FastAPI application

```bash
python -m uvicorn api.main:app --reload
```

Open `http://127.0.0.1:8000` to access the application.

Swagger documentation: `http://127.0.0.1:8000/docs`

## 🔮 Future Improvements

- Improve model performance through hyperparameter tuning.
- Add detailed model performance monitoring.
- Implement automated model retraining.
- Improve frontend user experience.
- Add model performance and drift visualization.

## 👩‍💻 Author

**Yashvika Khatke**

B.Tech Computer Science Engineering

GitHub: https://github.com/Yashvikakhatke

---

⭐ If you find this project interesting, feel free to explore the repository!
