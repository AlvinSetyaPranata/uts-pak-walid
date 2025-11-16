# Panduan Integrasi Model Machine Learning

Dokumen ini menjelaskan cara mengintegrasikan model Machine Learning yang sebenarnya ke dalam aplikasi web.

## Arsitektur yang Direkomendasikan

```
Frontend (React) <--HTTP--> Backend (Python/Flask) <--File--> Model (.pkl)
```

## Langkah-langkah Integrasi

### 1. Membuat Backend API

Buat file `app.py`:

```python
from flask import Flask, request, jsonify
import joblib
import numpy as np

app = Flask(__name__)

# Load model dan scaler
model = joblib.load('src/models/model_rf_tuned.pkl')
scaler = joblib.load('src/models/scaler.pkl')

@app.route('/predict', methods=['POST'])
def predict():
    try:
        # Ambil data dari request
        data = request.json
        temperature = float(data['temperature'])
        light_intensity = float(data['lightIntensity'])
        air_humidity = float(data['airHumidity'])
        
        # Preprocess data
        features = np.array([[temperature, light_intensity, air_humidity]])
        features_scaled = scaler.transform(features)
        
        # Prediksi
        prediction = model.predict(features_scaled)[0]
        
        return jsonify({
            'success': True,
            'prediction': float(prediction)
        })
        
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 400

if __name__ == '__main__':
    app.run(debug=True, port=5000)
```

### 2. Memodifikasi Frontend

Ubah fungsi `handleSubmit` di `App.jsx`:

```javascript
const handleSubmit = async (e) => {
  e.preventDefault();
  setLoading(true);
  
  try {
    const response = await fetch('http://localhost:5000/predict', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        temperature: parseFloat(temperature),
        lightIntensity: parseFloat(lightIntensity),
        airHumidity: parseFloat(airHumidity)
      })
    });
    
    const result = await response.json();
    
    if (result.success) {
      setPrediction(result.prediction.toFixed(2));
    } else {
      console.error('Prediction error:', result.error);
      // Handle error case
    }
  } catch (error) {
    console.error('Network error:', error);
    // Handle network error
  } finally {
    setLoading(false);
  }
};
```

### 3. Dependensi yang Dibutuhkan

Install dependensi Python yang diperlukan:

```bash
pip install flask scikit-learn joblib numpy
```

### 4. Menjalankan Sistem

1. Jalankan backend:
   ```bash
   python app.py
   ```

2. Jalankan frontend (di terminal terpisah):
   ```bash
   npm run dev
   ```

## Catatan Penting

1. Pastikan path file model sudah benar
2. Lakukan preprocessing data yang sesuai dengan saat training
3. Tangani error dengan baik untuk pengalaman pengguna yang lebih baik
4. Pertimbangkan keamanan API untuk produksi
5. Gunakan environment variables untuk konfigurasi

## Troubleshooting

Jika terjadi masalah:
1. Periksa apakah file model ada dan dapat diakses
2. Verifikasi format data input sesuai dengan yang digunakan saat training
3. Pastikan versi scikit-learn kompatibel dengan model yang disimpan