# IGGS - Indonesian Gold Generation Scholarship

Landing page untuk program beasiswa Indonesian Gold Generation Scholarship yang dikelola oleh Telkom University.

## Fitur

### Landing Page
- **Hero Section** - Tampilan utama dengan call-to-action
- **Program Beasiswa** - Informasi beasiswa penuh dan parsial
- **Manfaat & Fasilitas** - Detail keuntungan program
- **Statistik** - Data penerima beasiswa dan kampus
- **Tentang IGGS** - Informasi program
- **Kontak** - Informasi kontak dan media sosial

### Dashboard Admin
- **Login System** - Autentikasi untuk admin
- **Dashboard Overview** - Statistik dan data terbaru
- **Manajemen Aplikasi** - Kelola pendaftaran beasiswa
- **Data Mahasiswa** - Informasi penerima beasiswa
- **Laporan** - Generate laporan program

## Teknologi

- **Laravel 12** - PHP Framework
- **Bootstrap 5** - CSS Framework
- **Font Awesome** - Icons
- **AOS** - Animation on Scroll
- **SQLite** - Database (development)

## Instalasi

1. Clone repository
```bash
git clone <repository-url>
cd iggs-landing-page
```

2. Install dependencies
```bash
composer install
npm install
```

3. Setup environment
```bash
cp .env.example .env
php artisan key:generate
```

4. Setup database
```bash
php artisan migrate
php artisan db:seed
```

5. Build assets
```bash
npm run build
```

6. Start server
```bash
php artisan serve
```

## Login Admin

- **Email**: admin@iggs.ac.id
- **Password**: password123

## Struktur Project

```
├── app/
│   ├── Http/Controllers/
│   │   ├── Auth/LoginController.php
│   │   ├── DashboardController.php
│   │   └── HomeController.php
│   └── Models/User.php
├── resources/views/
│   ├── layouts/app.blade.php
│   ├── auth/login.blade.php
│   ├── dashboard.blade.php
│   └── welcome.blade.php
├── public/css/custom.css
└── routes/web.php
```

## Customization

### Warna Theme
Edit variabel CSS di `resources/views/layouts/app.blade.php`:
```css
:root {
    --primary-color: #1e40af;
    --secondary-color: #3b82f6;
    --accent-color: #fbbf24;
    /* ... */
}
```

### Konten
- Edit konten di `resources/views/welcome.blade.php`
- Ubah informasi kontak di footer
- Sesuaikan statistik di dashboard

## Deployment

1. Setup production environment
2. Configure database
3. Run migrations and seeders
4. Build production assets
5. Configure web server

## License

MIT License