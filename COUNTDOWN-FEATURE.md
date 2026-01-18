# ⏰ Countdown Timer Feature - IGGS

## 🎯 Overview
Fitur countdown timer realtime yang menghitung mundur sampai **4 Mei 2026, 23:59 WIB** untuk batas akhir pendaftaran beasiswa IGGS.

## ✨ Fitur Countdown

### 📊 Display Realtime
- **Hari** - Jumlah hari tersisa
- **Jam** - Jam dalam hari saat ini
- **Menit** - Menit dalam jam saat ini  
- **Detik** - Detik dalam menit saat ini

### 🎨 Visual Effects
- **Glassmorphism Design** - Background blur dengan transparansi
- **Hover Animation** - Efek hover pada setiap counter box
- **Number Animation** - Animasi scale saat angka berubah
- **Pulse Button** - Tombol CTA dengan efek pulse
- **Floating Particles** - Partikel mengambang di background

### ⚠️ Smart Alerts
- **30 Hari Tersisa** - Warning state (kuning)
- **7 Hari Tersisa** - Urgent state (merah) dengan pulse animation
- **3 Hari Tersisa** - Pop-up notification urgent
- **Waktu Habis** - Pesan pendaftaran ditutup

## 🛠️ Technical Implementation

### JavaScript Features
```javascript
// Target date: 4 Mei 2026, 23:59 WIB
const targetDate = new Date('2026-05-04T23:59:59+07:00').getTime();

// Update setiap detik
setInterval(updateCountdown, 1000);

// Smart state management
- Normal: > 30 hari
- Warning: 8-30 hari  
- Urgent: 1-7 hari
- Expired: 0 hari
```

### CSS Animations
- `pulse` - Untuk tombol CTA
- `urgentPulse` - Untuk state urgent
- `slideInRight` - Untuk notifikasi
- `scale` - Untuk perubahan angka

### Responsive Design
- **Desktop** - 4 kolom horizontal
- **Tablet** - 2x2 grid
- **Mobile** - 2x2 grid dengan ukuran lebih kecil

## 📱 Mobile Optimization
- Font size responsif
- Padding yang disesuaikan
- Touch-friendly button size
- Optimized spacing

## 🎯 User Experience
1. **Visual Hierarchy** - Countdown menonjol dengan background gradient
2. **Urgency Building** - Warna berubah seiring waktu mendekat
3. **Clear CTA** - Tombol daftar yang prominent
4. **Information Display** - Tanggal deadline yang jelas

## 🔧 Customization

### Mengubah Target Date
```javascript
// Edit di public/js/app.js
const targetDate = new Date('YYYY-MM-DDTHH:mm:ss+07:00').getTime();
```

### Mengubah Threshold Alert
```javascript
if (daysLeft <= 7) {        // Urgent: 7 hari
if (daysLeft <= 30) {       // Warning: 30 hari  
if (daysLeft <= 3) {        // Notification: 3 hari
```

### Mengubah Warna Theme
```css
/* Warning state */
background: rgba(245, 158, 11, 0.2);

/* Urgent state */  
background: rgba(239, 68, 68, 0.2);
```

## 📊 Performance
- **Update Interval**: 1 detik untuk akurasi
- **State Check**: 1 menit untuk efisiensi
- **Lightweight**: Vanilla JS tanpa dependencies
- **Memory Efficient**: Auto cleanup notifications

## 🚀 Live Demo
Akses: http://127.0.0.1:8000
- Scroll ke section countdown setelah hero
- Lihat angka berubah setiap detik
- Test responsive di berbagai device

---

**⏰ Countdown Timer siap dan berjalan realtime sampai 4 Mei 2026!**