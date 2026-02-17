from flask import Flask, render_template, request, jsonify
import joblib
import numpy as np

app = Flask(__name__)

model = joblib.load("bed_utilization_model.pkl")
scaler = joblib.load("scaler.pkl")

@app.route("/")
def home():
    return render_template("home.html")

@app.route("/index")
def index():
    return render_template("index.html")

@app.route("/predict", methods=["POST"])
def predict():
    try:
        data = request.get_json()

        total_beds = float(data["total_beds"])
        daily_adm = float(data["daily_admissions"])
        daily_dis = float(data["daily_discharges"])
        icu = float(data["icu_patients"])
        prev_util = float(data["prev_utilization"])
        weekend = float(data["weekend"])

        input_data = np.array([[total_beds, daily_adm, daily_dis,
                                icu, prev_util, weekend]])

        input_scaled = scaler.transform(input_data)

        prediction = model.predict(input_scaled)[0]

        return jsonify({
            "prediction": round(float(prediction), 2)
        })

    except Exception as e:
        return jsonify({"error": str(e)}), 500


if __name__ == "__main__":
    app.run(debug=True)
