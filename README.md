# 🎵 NEONWAVE — Reproductor Personal iOS

Reproductor de música futurista sin anuncios, hecho para iPhone (PWA / sideload).

---

## 📱 Instalar en iPhone (2 opciones)

### Opción A — PWA via Safari (más fácil)
1. Corre el servidor en tu computadora (ver abajo)
2. Abre Safari en tu iPhone y ve a `http://TU_IP:7700` (ej: `http://192.168.1.5:7700`)
3. Toca el botón de compartir → **"Agregar a pantalla de inicio"**
4. Listo — se instala como app nativa con ícono en el home screen

### Opción B — Sideload con AltStore/Sideloadly
- Exporta como app web con un wrapper (Capacitor o Cordova)
- Requiere más pasos, la opción PWA es más simple

---

## 🖥 Setup del Servidor Backend

### Requisitos
- Python 3.8+
- ffmpeg instalado en el sistema

### Instalación
```bash
# 1. Instala dependencias
pip install flask flask-cors yt-dlp

# 2. Instala ffmpeg
# Mac:
brew install ffmpeg
# Windows:
# Descarga de https://ffmpeg.org/download.html y agrega al PATH
# Linux:
apt install ffmpeg

# 3. Corre el servidor
python server.py
```

El servidor queda en: `http://localhost:7700`

---

## 🎵 Fuentes de descarga soportadas

| Fuente | Ejemplo |
|--------|---------|
| YouTube | `https://youtube.com/watch?v=xxxxx` |
| YouTube Music | `https://music.youtube.com/watch?v=xxxxx` |
| SoundCloud | `https://soundcloud.com/artista/cancion` |
| URL directa MP3 | `https://example.com/song.mp3` |
| Búsqueda | `nombre artista - canción` |

---

## 🔧 Funcionalidades

- ✅ Descarga desde YouTube, SoundCloud, URLs directas
- ✅ Reproducción offline (archivos guardados localmente)
- ✅ Sin anuncios
- ✅ Shuffle y repeat
- ✅ Control desde la pantalla de bloqueo (MediaSession API)
- ✅ Librería con búsqueda
- ✅ Arte del álbum automático
- ✅ UI futurista neón optimizada para iPhone

---

## 📁 Estructura

```
neonwave-player/
├── index.html      ← App frontend (PWA)
├── manifest.json   ← Configuración PWA
├── server.py       ← Backend de descarga
├── music/          ← Archivos descargados (se crea automático)
└── README.md
```

---

## ⚠️ Notas

- La app guarda la librería en el `localStorage` del navegador
- Para usar sin el servidor, solo puedes agregar URLs directas de MP3
- El servidor debe estar corriendo en la misma red WiFi que tu iPhone
- yt-dlp se actualiza frecuentemente; si algo falla: `pip install -U yt-dlp`
