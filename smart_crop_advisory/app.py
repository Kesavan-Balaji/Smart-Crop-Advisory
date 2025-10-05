from flask import Flask, render_template, request, jsonify
import pickle
import numpy as np

app = Flask(__name__)

WEATHER_API_KEY = "b2266053c196de1f4bab5471ef3f4a86" 
# Load trained model
model = pickle.load(open('model/crop_model.pkl', 'rb'))

# ------------------- Routes -------------------

@app.route('/',endpoint='index')
def home():
    return render_template('index.html')


@app.route('/login')
def login():
    return render_template('login.html')

@app.route('/dashboard')
def dashboard():
    return render_template('dashboard.html')

@app.route('/profile')
def profile():
    return render_template('profile.html')

@app.route('/weather')
def weather():
    return render_template('weather.html')

@app.route('/predict', methods=['POST'])
def predict():
    try:
        data = request.get_json()
        features = np.array([[data['N'], data['P'], data['K'],
                              data['temperature'], data['humidity'],
                              data['ph'], data['rainfall']]])
        prediction = model.predict(features)[0]
        return jsonify({'crop': prediction})
    except Exception as e:
        return jsonify({'error': str(e)})

@app.route("/get_weather", methods=["POST"])
def get_weather():
    try:
        data = request.get_json()
        city = data["city"]
        url = f"http://api.openweathermap.org/data/2.5/weather?q={city}&appid={WEATHER_API_KEY}&units=metric"
        response = request.get(url)
        weather_data = response.json()

        if weather_data.get("cod") != 200:
            return jsonify({"error": "City not found. Please check spelling."}), 404

        return jsonify({
            "city": weather_data["name"],
            "temperature": weather_data["main"]["temp"],
            "humidity": weather_data["main"]["humidity"],
            "description": weather_data["weather"][0]["description"].title(),
            "icon": weather_data["weather"][0]["icon"]
        })

    except Exception as e:
        return jsonify({"error": str(e)}), 500

# ------------------- Main -------------------

if __name__ == "__main__":
    app.run(debug=True)
