# Sistem Prediksi Kelembapan Tanah Berbasis Machine Learning

Aplikasi web untuk memprediksi kelembapan tanah berdasarkan suhu, intensitas cahaya, dan kelembapan udara menggunakan model Machine Learning.

## Deskripsi

Aplikasi ini merupakan implementasi dari sistem prediksi kelembapan tanah untuk irigasi tetes tanaman padi. Menggunakan dua algoritma Machine Learning:
- Random Forest
- K-Nearest Neighbor (KNN)

## Fitur

- Input data lingkungan (suhu, intensitas cahaya, kelembapan udara)
- Prediksi kelembapan tanah berdasarkan input
- Antarmuka pengguna yang responsif dan mudah digunakan

## Teknologi yang Digunakan

- React 19
- Vite
- JavaScript ES6+
- CSS3

## Cara Menjalankan Aplikasi

1. Pastikan Anda memiliki Node.js terinstall di sistem Anda
2. Install dependensi:
   ```bash
   npm install
   ```
3. Jalankan aplikasi dalam mode development:
   ```bash
   npm run dev
   ```
4. Buka browser dan akses `http://localhost:5173`

## Struktur Proyek

```
src/
├── App.jsx          # Komponen utama aplikasi
├── App.css          # Styling aplikasi
├── main.jsx         # Entry point aplikasi
├── models/          # Model Machine Learning (format .pkl)
│   ├── model_rf_tuned.pkl  # Model Random Forest
│   └── scaler.pkl          # Scaler untuk preprocessing
```

## Catatan Penting

Aplikasi saat ini menggunakan simulasi untuk tujuan demonstrasi. Untuk implementasi penuh dengan model Machine Learning yang sebenarnya, dibutuhkan integrasi backend untuk memuat dan menjalankan model Python (.pkl).

Untuk implementasi penuh, diperlukan:
1. Backend server (Python/Flask atau Node.js dengan Python bridge)
2. Library untuk memuat model pickle (scikit-learn, joblib)
3. API endpoint untuk menerima input dan mengembalikan prediksi

## Pengembangan Lebih Lanjut

Untuk mengintegrasikan model ML yang sebenarnya:
1. Buat backend API dengan Python Flask/FastAPI
2. Load model pickle di backend
3. Buat endpoint untuk prediksi
4. Modifikasi fungsi `handleSubmit` di App.jsx untuk memanggil API tersebut