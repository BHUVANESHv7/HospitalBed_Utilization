# Hospital Bed Utilization Analysis & Prediction

A Machine Learning project designed to analyze and predict hospital bed utilization percentages based on various factors like daily admissions, discharges, ICU patient count, and seasonal trends. The project includes a Jupyter Notebook for model training and a Flask web application for real-time predictions.

## 🚀 Features
- **Data Analysis**: Comprehensive exploratory data analysis (EDA) of hospital metrics.
- **Machine Learning**: Predictive model trained to estimate bed utilization.
- **Web Interface**: User-friendly Flask application to input data and get instant predictions.
- **Pre-trained Model**: Ready-to-use `.pkl` files for both the model and the data scaler.

## 🛠️ Technology Stack
- **Backend**: Python (Flask)
- **Frontend**: HTML5, Vanilla CSS, JavaScript
- **Machine Learning**: Scikit-learn, joblib, NumPy, Pandas
- **Environment**: Jupyter Notebook (for experimentation and training)

## 📁 Project Structure
```text
ML PROJECT/
├── app.py                # Flask application entry point
├── das_random.ipynb      # Model training & analysis notebook
├── Hospital.csv          # Primary dataset
├── Hospital_Bed_.csv     # Secondary/Reference dataset
├── bed_utilization_model.pkl # Trained predictive model
├── scaler.pkl            # Trained data scaler
├── static/               # Frontend assets
│   ├── css/              # Stylesheets
│   └── script.js         # Client-side logic
└── templates/            # HTML templates
    ├── home.html         # Project landing page
    └── index.html        # Prediction interface
```

## 📊 Dataset Description
The dataset (`Hospital.csv`) contains the following key features:
- **Total_Beds**: Total capacity of the hospital.
- **Daily_Admissions**: Number of patients admitted per day.
- **Daily_Discharges**: Number of patients discharged per day.
- **Emergency_Admissions**: Number of emergency cases.
- **ICU_Patients**: Number of patients admitted to the ICU.
- **Previous_Day_Utilization**: Bed utilization rate from the previous day.
- **Weekend_Flag**: Indicates if the data point is from a weekend.
- **Holiday_Flag**: Indicates if the day was a public holiday.
- **Season**: Current season (Winter, Monsoon, Summer, Spring).
- **Bed_Utilization_Percentage**: The target variable for prediction.

## ⚙️ Installation & Setup

1. **Clone the repository**:
   ```powershell
   git clone <repository-url>
   cd "ML PROJECT"
   ```

2. **Install dependencies**:
   Ensure you have Python installed, then run:
   ```powershell
   pip install flask joblib numpy pandas scikit-learn
   ```

## 🖥️ Usage

### Running the Web App
Execute the following command in your terminal:
```powershell
python app.py
```
Open your browser and navigate to `http://127.0.0.1:5000`.

### Model Training
To retrain the model or view the analysis, open the `das_random.ipynb` notebook in VS Code or Jupyter:
1. Open the file in your preferred notebook environment.
2. Select the appropriate Python kernel.
3. Run all cells to process data and generate new model files.

## 🧪 Verification
The model uses a `scaler.pkl` to normalize input data before passing it to the `bed_utilization_model.pkl`. The web application handles this automatically.

---
Developed as part of a Hospital Bed Utilization Prediction study.
