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
1. Kosong: layar awal dengan petunjuk mengetik kota
2. Loading: spinner saat request sedang diproses
3. Sukses: kartu cuaca lengkap dengan data kota dan cuaca
4. Error: pesan error saat kota tidak ditemukan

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
Berikut contoh cara menampilkan gambar di React Native Expo.

### 1. Gambar lokal dari folder assets
```javascript
import { Image, View, StyleSheet } from 'react-native';

export default function Example() {
  return (
    <View style={styles.container}>
      <Image
        source={require('<img width="738" height="1600" alt="WhatsApp Image 2026-07-11 at 17 46 12" src="https://github.com/user-attachments/assets/473e3bc8-bd14-4979-b970-1c96bbdeaa2f" />
'/>
')}
        style={styles.image}
      />
    </View>
    <View style={styles.container}>
      <Image
        source={require('<img width="738" height="1600" alt="WhatsApp Image 2026-07-11 at 17 46 12 (1)" src="https://github.com/user-attachments/assets/3d05235b-2038-446b-aaaf-24abc049849e" />
')}
        style={styles.image}
      />
    </View>

  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    width: 150,
    height: 150,
    borderRadius: 12,
  },
});
```


"# pemmobile-p10" 
