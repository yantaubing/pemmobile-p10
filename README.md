# WeatherFinder

Aplikasi cuaca mobile sederhana yang mengambil data dari Open-Meteo secara gratis tanpa API key. Aplikasi ini menampilkan cuaca real-time berdasarkan nama kota dengan fitur tambahan seperti arah angin, status siang/malam, suhu harian, dan riwayat pencarian.

## Fitur yang diimplementasikan
- TextInput terkontrol untuk pencarian kota
- Debounce 500ms agar request hanya dikirim setelah pengguna berhenti mengetik
- useEffect dengan dependency array berdasarkan input pencarian
- Fetch 2 langkah: Geocoding → Forecast
- AbortController untuk membatalkan request lama
- Mapping weathercode WMO ke label dan emoji
- Tampilkan nama kota, negara, suhu, kondisi, angin, arah angin, status siang/malam, serta suhu min/max harian
- Riwayat pencarian 5 kota terakhir
- Tombol untuk mengubah warna dashboard

## Level pengembangan yang dipilih
- Arah & kecepatan angin
- Suhu min/max harian
- Riwayat pencarian

## Screenshot (uji di Expo Go)
Berikut adalah dua screenshot tampilan aplikasi:

<div style="display: flex; gap: 10px;">
  <img src="https://github.com/user-attachments/assets/473e3bc8-bd14-4979-b970-1c96bbdeaa2f" width="300" alt="WeatherFinder Tampilan Kosong" />
  <img src="https://github.com/user-attachments/assets/3d05235b-2038-446b-aaaf-24abc049849e" width="300" alt="WeatherFinder Hasil Cari Medan" />
</div>

## Cara menjalankan
1. Masuk ke folder proyek
2. Jalankan `npm install`
3. Jalankan `npx expo start`
4. Buka Expo Go di HP dan scan QR code

## Tech stack
- React Native
- Expo
- Open-Meteo API

## Expo Snack
Link Expo Snack dapat ditambahkan setelah proyek di-publish ke Expo Snack.

## Contoh kode memasukkan gambar
Berikut contoh cara menampilkan gambar di React Native Expo. Kesalahan pada kode sebelumnya adalah memasukkan tag HTML `<img ...>` ke dalam fungsi `require()`.

### 1. Gambar lokal dari folder assets
Gunakan `require()` untuk path lokal.

```javascript
import { Image, View, StyleSheet } from 'react-native';

export default function Example() {
  return (
    <View style="{styles.container}">
      {/* Gambar 1 (Kosong) */}
      <Image source="{require('./assets/yunku.png')}" style="{styles.image}"/>
      {/* Gambar 2 (Hasil) */}
      <Image source="{require('./assets/terrjes.png')}" style="{styles.image}"/>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 20, // Tambahkan jarak
    padding: 20,
  },
  image: {
    width: 150,
    height: 150,
    borderRadius: 12,
  },
});
