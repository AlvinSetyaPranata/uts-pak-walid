import { useState } from 'react'
import './App.css'

function App() {
  const [temperature, setTemperature] = useState('')
  const [lightIntensity, setLightIntensity] = useState('')
  const [airHumidity, setAirHumidity] = useState('')
  const [prediction, setPrediction] = useState(null)
  const [inputData, setInputData] = useState(null)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    
    // Store input data for display
    const currentInputData = {
      temperature,
      lightIntensity,
      airHumidity
    }
    setInputData(currentInputData)
    
    // Simulate API call to ML model
    // In a real implementation, this would call a backend service
    // that loads the pickle model and makes predictions
    setTimeout(() => {
      // Simple simulation formula for demonstration
      // In reality, this would be replaced with actual model prediction
      const simulatedMoisture = (
        (parseFloat(temperature) * 0.3) + 
        (parseFloat(lightIntensity) * 0.2) + 
        (parseFloat(airHumidity) * 0.5)
      ).toFixed(2)
      
      setPrediction(simulatedMoisture)
      setLoading(false)
    }, 1000)
  }

  return (
    <div className="app-container">
      <h1 className="title">
        Sistem Prediksi Kelembapan Tanah
      </h1>
      <p className="subtitle">
        Berbasis Machine Learning: Random Forest dan K-Nearest Neighbor
      </p>
      
      <div className="form-container">
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label className="input-label">
              Suhu (°C):
            </label>
            <input
              type="number"
              step="0.1"
              value={temperature}
              onChange={(e) => setTemperature(e.target.value)}
              required
              className="input-field"
            />
          </div>
          
          <div className="input-group">
            <label className="input-label">
              Intensitas Cahaya:
            </label>
            <input
              type="number"
              step="0.1"
              value={lightIntensity}
              onChange={(e) => setLightIntensity(e.target.value)}
              required
              className="input-field"
            />
          </div>
          
          <div className="input-group">
            <label className="input-label">
              Kelembapan Udara (%):
            </label>
            <input
              type="number"
              step="0.1"
              min="0"
              max="100"
              value={airHumidity}
              onChange={(e) => setAirHumidity(e.target.value)}
              required
              className="input-field"
            />
          </div>
          
          <button 
            type="submit" 
            disabled={loading}
            className="submit-button"
          >
            {loading ? 'Memproses...' : 'Prediksi Kelembapan Tanah'}
          </button>
        </form>
      </div>
      
      {/* Dedicated section for displaying soil moisture prediction */}
      {prediction !== null && (
        <div className="prediction-section">
          <h2 className="section-title">Hasil Prediksi Kelembapan Tanah</h2>
          
          <div className="prediction-display">
            <div className="moisture-value">
              {prediction}%
            </div>
            <div className="moisture-label">
              Kelembapan Tanah Diprediksi
            </div>
          </div>
          
          <div className="input-summary">
            <h3>Data Input yang Digunakan:</h3>
            <div className="input-values">
              <div className="input-item">
                <span className="input-label-summary">Suhu:</span>
                <span className="input-value">{inputData?.temperature}°C</span>
              </div>
              <div className="input-item">
                <span className="input-label-summary">Intensitas Cahaya:</span>
                <span className="input-value">{inputData?.lightIntensity}</span>
              </div>
              <div className="input-item">
                <span className="input-label-summary">Kelembapan Udara:</span>
                <span className="input-value">{inputData?.airHumidity}%</span>
              </div>
            </div>
          </div>
          
          <div className="interpretation-box">
            <h3>Rekomendasi:</h3>
            <p className="interpretation-text">
              {prediction < 30 ? 'Kelembapan tanah rendah. Pertimbangkan irigasi tambahan.' : 
               prediction < 60 ? 'Kelembapan tanah sedang. Kondisi optimal untuk tanaman padi.' : 
               'Kelembapan tanah tinggi. Pastikan drainase berfungsi dengan baik.'}
            </p>
          </div>
        </div>
      )}
      
      <div className="note-container">
        <strong>Catatan:</strong> Aplikasi ini menggunakan simulasi untuk tujuan demonstrasi. 
        Dalam implementasi nyata, data input akan diproses menggunakan model Machine Learning 
        yang telah dilatih (Random Forest atau K-Nearest Neighbor) untuk memberikan prediksi yang akurat.
      </div>
    </div>
  )
}

export default App