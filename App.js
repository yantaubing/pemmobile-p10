import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

const WEATHER_CODES = {
  0: { label: 'Cerah', emoji: '☀️' },
  1: { label: 'Cerah Berawan', emoji: '🌤️' },
  2: { label: 'Berawan Sebagian', emoji: '⛅' },
  3: { label: 'Mendung', emoji: '☁️' },
  45: { label: 'Berkabut', emoji: '🌫️' },
  51: { label: 'Gerimis Ringan', emoji: '🌦️' },
  53: { label: 'Gerimis Sedang', emoji: '🌦️' },
  55: { label: 'Gerimis Lebat', emoji: '🌦️' },
  61: { label: 'Hujan Ringan', emoji: '🌧️' },
  63: { label: 'Hujan Sedang', emoji: '🌧️' },
  65: { label: 'Hujan Lebat', emoji: '🌧️' },
  80: { label: 'Hujan Lokal', emoji: '🌦️' },
  95: { label: 'Badai Petir', emoji: '⛈️' },
};

function getWeatherInfo(code) {
  return WEATHER_CODES[code] || { label: 'Tidak Diketahui', emoji: '❓' };
}

function getWindDirection(degree) {
  const directions = ['Utara', 'Timur Laut', 'Timur', 'Tenggara', 'Selatan', 'Barat Daya', 'Barat', 'Barat Laut'];
  const normalized = ((degree % 360) + 360) % 360;
  const index = Math.round(normalized / 45) % directions.length;
  return directions[index];
}

export default function App() {
  const [searchInput, setSearchInput] = useState('');
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [themeIndex, setThemeIndex] = useState(0);
  const [history, setHistory] = useState([]);

  const themes = [
    { background: '#0a2e0a', accent: '#00b894', subtitle: '#9fd8c5', button: '#00b894', buttonText: '#ffffff', card: 'rgba(255,255,255,0.12)' },
    { background: '#1f3b5b', accent: '#4fd1c5', subtitle: '#c7e4f9', button: '#4fd1c5', buttonText: '#0b1b2b', card: 'rgba(255,255,255,0.15)' },
    { background: '#3e1f5b', accent: '#ff8fab', subtitle: '#f7d7ff', button: '#ff8fab', buttonText: '#2f0f35', card: 'rgba(255,255,255,0.18)' },
  ];

  const currentTheme = themes[themeIndex];

  const handleChangeTheme = () => {
    setThemeIndex((prev) => (prev + 1) % themes.length);
  };

  const addToHistory = (city) => {
    const cleanedCity = city.trim();
    if (!cleanedCity) return;

    setHistory((prev) => {
      const filtered = prev.filter((item) => item.toLowerCase() !== cleanedCity.toLowerCase());
      return [cleanedCity, ...filtered].slice(0, 5);
    });
  };

  useEffect(() => {
    const city = searchInput.trim();

    if (!city) {
      setWeatherData(null);
      setError(null);
      setLoading(false);
      return;
    }

    const controller = new AbortController();

    const timeoutId = setTimeout(async () => {
      setLoading(true);
      setError(null);

      try {
        const geoUrl =
          `https://geocoding-api.open-meteo.com/v1/search` +
          `?name=${encodeURIComponent(city)}&count=1&language=id`;
        const geoRes = await fetch(geoUrl, { signal: controller.signal });
        if (!geoRes.ok) {
          throw new Error('Gagal mengambil data lokasi');
        }

        const geoJson = await geoRes.json();
        if (!geoJson.results || geoJson.results.length === 0) {
          throw new Error(`Kota "${city}" tidak ditemukan`);
        }

        const lokasi = geoJson.results[0];
        const cuacaUrl =
          `https://api.open-meteo.com/v1/forecast` +
          `?latitude=${lokasi.latitude}&longitude=${lokasi.longitude}` +
          `&current_weather=true&daily=temperature_2m_max,temperature_2m_min&timezone=auto`;
        const cuacaRes = await fetch(cuacaUrl, { signal: controller.signal });
        if (!cuacaRes.ok) {
          throw new Error('Gagal mengambil data cuaca');
        }

        const cuacaJson = await cuacaRes.json();
        const current = cuacaJson.current_weather || {};
        const daily = cuacaJson.daily || {};

        setWeatherData({
          kota: lokasi.name,
          negara: lokasi.country,
          suhu: current.temperature,
          angin: current.windspeed,
          arahAngin: getWindDirection(current.winddirection),
          kode: current.weathercode,
          isDay: current.is_day === 1,
          suhuMin: daily.temperature_2m_min?.[0],
          suhuMax: daily.temperature_2m_max?.[0],
        });
        addToHistory(lokasi.name);
      } catch (err) {
        if (err.name === 'AbortError') {
          return;
        }
        setError(err.message || 'Terjadi kesalahan saat mengambil data cuaca');
      } finally {
        setLoading(false);
      }
    }, 500);

    return () => {
      clearTimeout(timeoutId);
      controller.abort();
    };
  }, [searchInput]);

  return (
    <ScrollView style={[styles.container, { backgroundColor: currentTheme.background }]} contentContainerStyle={styles.content}>
      <Text style={[styles.title, { color: currentTheme.accent }]}>🌦️ WeatherFinder</Text>
      <Text style={[styles.subtitle, { color: currentTheme.subtitle }]}>Cari cuaca real-time di kota mana pun</Text>

      <TouchableOpacity style={[styles.button, { backgroundColor: currentTheme.button }]} onPress={handleChangeTheme}>
        <Text style={[styles.buttonText, { color: currentTheme.buttonText }]}>Ganti Warna Dashboard</Text>
      </TouchableOpacity>

      <TextInput
        style={[styles.input, { borderColor: currentTheme.accent }]}
        placeholder="Ketik nama kota (cth: Jakarta)"
        placeholderTextColor="#999"
        value={searchInput}
        onChangeText={setSearchInput}
        autoCorrect={false}
      />

      {history.length > 0 ? (
        <View style={styles.historyWrap}>
          <Text style={styles.historyTitle}>Riwayat pencarian</Text>
          <View style={styles.chipRow}>
            {history.map((item) => (
              <TouchableOpacity key={item} style={styles.chip} onPress={() => setSearchInput(item)}>
                <Text style={styles.chipText}>{item}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      ) : null}

      {loading ? <ActivityIndicator size="large" color={currentTheme.accent} style={styles.loader} /> : null}

      {error ? <Text style={styles.error}>{error}</Text> : null}

      {!searchInput.trim() && !loading && !error ? (
        <Text style={styles.hint}>Ketik nama kota untuk melihat cuaca terbaru.</Text>
      ) : null}

      {weatherData ? (
        <View style={[styles.card, { backgroundColor: currentTheme.card }]}> 
          <Text style={styles.city}>{weatherData.kota}, {weatherData.negara}</Text>
          <Text style={[styles.temp, { color: currentTheme.accent }]}>{weatherData.suhu}°C</Text>
          <Text style={styles.desc}>
            {getWeatherInfo(weatherData.kode).emoji} {getWeatherInfo(weatherData.kode).label}
          </Text>
          <Text style={styles.meta}>Status: {weatherData.isDay ? 'Siang ☀️' : 'Malam 🌙'}</Text>
          <Text style={styles.meta}>Angin: {weatherData.angin} km/h • {weatherData.arahAngin}</Text>
          <Text style={styles.meta}>Suhu harian: {weatherData.suhuMin}°C / {weatherData.suhuMax}°C</Text>
        </View>
      ) : null}

      <View style={styles.imageSection}>
        <Text style={styles.imageTitle}>Dua Foto Pendukung</Text>
        <View style={styles.imageRow}>
          <Image
            source={require('./assets/icon.png')}
            style={styles.image}
          />
          <Image
            source={require('./assets/adaptive-icon.png')}
            style={styles.image}
          />
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0a2e0a' },
  content: { padding: 24, paddingTop: 60, paddingBottom: 40 },
  title: { fontSize: 30, fontWeight: '700', color: '#00b894', textAlign: 'center' },
  subtitle: { fontSize: 13, color: '#9fd8c5', textAlign: 'center', marginTop: 4, marginBottom: 12 },
  button: { alignSelf: 'center', paddingVertical: 10, paddingHorizontal: 16, borderRadius: 999, marginBottom: 16 },
  buttonText: { fontSize: 14, fontWeight: '700' },
  input: { borderWidth: 2, borderRadius: 10, padding: 14, fontSize: 16, backgroundColor: '#fff', color: '#000', marginTop: 8 },
  historyWrap: { marginTop: 12 },
  historyTitle: { color: '#dff7ef', fontSize: 13, marginBottom: 6 },
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: { backgroundColor: 'rgba(255,255,255,0.16)', borderRadius: 999, paddingVertical: 8, paddingHorizontal: 12, marginBottom: 8 },
  chipText: { color: '#fff', fontSize: 13 },
  loader: { marginTop: 20 },
  error: { marginTop: 16, color: '#ff7675', textAlign: 'center' },
  hint: { marginTop: 16, color: '#dff7ef', textAlign: 'center' },
  card: { marginTop: 20, backgroundColor: 'rgba(255,255,255,0.12)', borderRadius: 14, padding: 16 },
  city: { fontSize: 20, fontWeight: '700', color: '#fff' },
  temp: { fontSize: 28, fontWeight: '700', color: '#00b894', marginTop: 6 },
  desc: { fontSize: 14, color: '#dff7ef', marginTop: 4 },
  meta: { fontSize: 13, color: '#dff7ef', marginTop: 4 },
  imageSection: { marginTop: 20 },
  imageTitle: { color: '#fff', fontSize: 16, fontWeight: '700', marginBottom: 10 },
  imageRow: { flexDirection: 'row', justifyContent: 'space-between', gap: 10 },
  image: { width: '48%', height: 120, borderRadius: 12 },
});
