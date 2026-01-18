@extends('layouts.app')

@section('content')
<!-- Navigation -->
<nav class="navbar navbar-expand-lg fixed-top">
    <div class="container">
        <a class="navbar-brand" href="#home">
            <i class="fas fa-graduation-cap me-2"></i>MNC University
        </a>
        
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
            <span class="navbar-toggler-icon"></span>
        </button>
        
        <div class="collapse navbar-collapse" id="navbarNav">
            <ul class="navbar-nav ms-auto">
                <li class="nav-item">
                    <a class="nav-link" href="#home">Home</a>
                </li>
                <li class="nav-item">
                    <a class="nav-link" href="#about">About Us</a>
                </li>
                <li class="nav-item">
                    <a class="nav-link" href="#Services">Services</a>
                </li>
                <li class="nav-item">
                    <a class="nav-link" href="#contact">contact</a>
                </li>
                <li class="nav-item ms-3">
                    <a href="#apply" class="btn btn-primary">Daftar Sekarang</a>
                </li>
            </ul>
        </div>
    </div>
</nav>

<!-- Hero Section -->
<section id="home" class="hero-section">
    <div class="container">
        <div class="row align-items-center">
            <div class="col-lg-6">
                <div class="hero-content" data-aos="fade-right">
                    <h1 class="hero-title">MNCU FUTURE LEADERS SCHOLARSHIP </h1>
                    <p class="hero-subtitle">
                        Beasiswa kuliah up to 100% hingga lulus di Mnc University.
                    </p>
                    <div class="d-flex flex-wrap gap-3">
                        <a href="#apply" class="btn btn-primary btn-lg">
                            <i class="fas fa-rocket me-2"></i>Daftar Beasiswa
                        </a>
                        <a href="#program" class="btn btn-outline-primary btn-lg">
                            <i class="fas fa-info-circle me-2"></i>Pelajari Lebih Lanjut
                        </a>
                    </div>
                </div>
            </div>
            <div class="col-lg-6">
                <div class="text-center" data-aos="fade-left">
                    <div class="hero-image">
                        <i class="fas fa-university" style="font-size: 15rem; color: var(--primary-color); opacity: 0.1;"></i>
                    </div>
                </div>
            </div>
        </div>
    </div>
</section>

<!-- Countdown Section -->
<section class="countdown-section py-5" style="background: linear-gradient(135deg, var(--accent-color), #f59e0b);">
    <div class="container">
        <div class="row">
            <div class="col-12 text-center mb-4" data-aos="fade-up">
                <h2 class="text-white fw-bold mb-2">
                    <i class="fas fa-clock me-2"></i>Pendaftaran Berakhir Dalam
                </h2>
                <p class="text-white opacity-75 mb-0">Jangan lewatkan kesempatan emas ini!</p>
            </div>
        </div>
        
        <div class="row justify-content-center">
            <div class="col-lg-8">
                <div class="countdown-timer" data-aos="fade-up" data-aos-delay="200">
                    <div class="row g-3">
                        <div class="col-6 col-md-3">
                            <div class="countdown-item">
                                <div class="countdown-number" id="days">0</div>
                                <div class="countdown-label">Hari</div>
                            </div>
                        </div>
                        <div class="col-6 col-md-3">
                            <div class="countdown-item">
                                <div class="countdown-number" id="hours">0</div>
                                <div class="countdown-label">Jam</div>
                            </div>
                        </div>
                        <div class="col-6 col-md-3">
                            <div class="countdown-item">
                                <div class="countdown-number" id="minutes">0</div>
                                <div class="countdown-label">Menit</div>
                            </div>
                        </div>
                        <div class="col-6 col-md-3">
                            <div class="countdown-item">
                                <div class="countdown-number" id="seconds">0</div>
                                <div class="countdown-label">Detik</div>
                            </div>
                        </div>
                    </div>
                </div>
                
                <div class="text-center mt-4" data-aos="fade-up" data-aos-delay="400">
                    <p class="text-white mb-3">
                        <i class="fas fa-calendar-alt me-2"></i>
                        Batas Akhir: <strong>4 Mei 2026, 23:59 WIB</strong>
                    </p>
                    <a href="#apply" class="btn btn-white btn-lg pulse-animation">
                        <i class="fas fa-paper-plane me-2"></i>Daftar Sekarang Juga!
                    </a>
                </div>
            </div>
        </div>
    </div>
</section>

<!-- Program Section -->
<section id="Services" class="py-5">
    <div class="container">
        <div class="row">
            <div class="col-12">
                <h2 class="section-title" data-aos="fade-up">Program Beasiswa</h2>
                <p class="section-subtitle" data-aos="fade-up" data-aos-delay="100">
                    Pilih program beasiswa yang sesuai dengan kebutuhan dan kemampuan Anda
                </p>
            </div>
        </div>
        
        <div class="row g-4">
            <div class="col-lg-6" data-aos="fade-up" data-aos-delay="200">
                <div class="feature-card">
                    <div class="feature-icon">
                        <i class="fas fa-star"></i>
                    </div>
                    <h3 class="feature-title">Beasiswa Penuh</h3>
                    <p class="feature-description">
                        Penerima memperoleh pembebasan biaya pendidikan sebesar 100% hingga lulus di Telkom University, 
                        belum termasuk biaya asrama, biaya asuransi, dan biaya hidup.
                    </p>
                    <ul class="list-unstyled mt-3">
                        <li><i class="fas fa-check text-success me-2"></i>Bebas biaya kuliah 100%</li>
                        <li><i class="fas fa-check text-success me-2"></i>Berlaku hingga lulus</li>
                        <li><i class="fas fa-check text-success me-2"></i>Semua program studi</li>
                    </ul>
                </div>
            </div>
            
            <div class="col-lg-6" data-aos="fade-up" data-aos-delay="300">
                <div class="feature-card">
                    <div class="feature-icon">
                        <i class="fas fa-medal"></i>
                    </div>
                    <h3 class="feature-title">Beasiswa Parsial</h3>
                    <p class="feature-description">
                        Penerima memperoleh potongan biaya awal SDP2 dan atau UP3 untuk kuliah di Telkom University 
                        sesuai ketentuan yang berlaku.
                    </p>
                    <ul class="list-unstyled mt-3">
                        <li><i class="fas fa-check text-success me-2"></i>Potongan biaya SDP2</li>
                        <li><i class="fas fa-check text-success me-2"></i>Potongan biaya UP3</li>
                        <li><i class="fas fa-check text-success me-2"></i>Sesuai ketentuan berlaku</li>
                    </ul>
                </div>
            </div>
        </div>
    </div>
</section>

<!-- Benefits Section -->
<section id="benefits" class="py-5" style="background: var(--light-bg);">
    <div class="container">
        <div class="row">
            <div class="col-12">
                <h2 class="section-title" data-aos="fade-up">Manfaat & Fasilitas</h2>
                <p class="section-subtitle" data-aos="fade-up" data-aos-delay="100">
                    Dapatkan lebih dari sekedar beasiswa pendidikan
                </p>
            </div>
        </div>
        
        <div class="row g-4">
            <div class="col-lg-4 col-md-6" data-aos="fade-up" data-aos-delay="200">
                <div class="feature-card text-center">
                    <div class="feature-icon mx-auto">
                        <i class="fas fa-map-marker-alt"></i>
                    </div>
                    <h3 class="feature-title">Pilihan Kampus</h3>
                    <p class="feature-description">
                        Penerima beasiswa melanjutkan studi di Telkom University yang berlokasi di Kampus Bandung, 
                        Jakarta, Surabaya, atau Purwokerto sesuai program studi yang dipilih.
                    </p>
                </div>
            </div>
            
            <div class="col-lg-4 col-md-6" data-aos="fade-up" data-aos-delay="300">
                <div class="feature-card text-center">
                    <div class="feature-icon mx-auto">
                        <i class="fas fa-users"></i>
                    </div>
                    <h3 class="feature-title">Pengembangan Diri</h3>
                    <p class="feature-description">
                        Penerima beasiswa mendapatkan fasilitas kegiatan kerelawanan, pengabdian masyarakat, 
                        serta merealisasikan proyek sosial bersama GEMFI (Komunitas Awardee Beasiswa IGGS).
                    </p>
                </div>
            </div>
            
            <div class="col-lg-4 col-md-6" data-aos="fade-up" data-aos-delay="400">
                <div class="feature-card text-center">
                    <div class="feature-icon mx-auto">
                        <i class="fas fa-user-tie"></i>
                    </div>
                    <h3 class="feature-title">Program Mentoring</h3>
                    <p class="feature-description">
                        Penerima beasiswa memperoleh pendampingan melalui program 1on1 mentoring 
                        bersama mentor eksklusif untuk pengembangan karir dan akademik.
                    </p>
                </div>
            </div>
        </div>
    </div>
</section>

<!-- Stats Section -->
<section class="stats-section">
    <div class="container">
        <div class="row">
            <div class="col-lg-3 col-md-6" data-aos="fade-up" data-aos-delay="100">
                <div class="stat-item">
                    <div class="stat-number">1000+</div>
                    <div class="stat-label">Penerima Beasiswa</div>
                </div>
            </div>
            <div class="col-lg-3 col-md-6" data-aos="fade-up" data-aos-delay="200">
                <div class="stat-item">
                    <div class="stat-number">4</div>
                    <div class="stat-label">Kampus Pilihan</div>
                </div>
            </div>
            <div class="col-lg-3 col-md-6" data-aos="fade-up" data-aos-delay="300">
                <div class="stat-item">
                    <div class="stat-number">50+</div>
                    <div class="stat-label">Program Studi</div>
                </div>
            </div>
            <div class="col-lg-3 col-md-6" data-aos="fade-up" data-aos-delay="400">
                <div class="stat-item">
                    <div class="stat-number">95%</div>
                    <div class="stat-label">Tingkat Kelulusan</div>
                </div>
            </div>
        </div>
    </div>
</section>

<!-- About Section -->
<section id="about" class="py-5">
    <div class="container">
        <div class="row align-items-center">
            <div class="col-lg-6" data-aos="fade-right">
                <h2 class="section-title text-start">Tentang MNC University</h2>
                <p class="text-muted mb-4">
                   MNC University (MNCU), perguruan tinggi terbaik milik MNC Group, yang mengusung konsep “The Real Media & Entertainment Campus”. MNCU memanjakan mahasiswa dengan berbagai fasilitas premium hingga akses hiburan tak terbatas dari MNC, Grup Perusahaan Media terbesar se-Asia Tenggara.

Pembelajaran di MNCU mengusung integrasi dengan industri langsung, terhubung dengan 83 perusahaan milik MNC Group dalam 4 kelompok usaha: Media & Entertainment, Financial Services, Tourism & Hospitality, serta Energy Investment.
Hal ini diimplementasikan lewat kurikulum berbasis kebutuhan industri, 40% dosen praktisi dari dunia kerja, program magang sejak tahun ke-3, serta akses kerja langsung setelah lulus.

Dengan pendekatan ini, lulusan MNC University lebih siap dan lebih cepat terserap di dunia kerja.
                </p>
                <p class="text-muted mb-4">
                    Kuliah dibuat dinamis melalui pengalaman praktis dan pengenalan industri sejak dini, memberi mahasiswa banyak insight dari dunia kerja nyata.

Minat dan bakat juga dikembangkan dengan fasilitas hiburan dan komunitas: ruang entertainment, student lounge cozy, area olahraga lengkap (billiard, gym, tenis meja, futsal, basket, badminton), kafe luas, co-working space, Galeri Investasi BEI, hingga Pojok Pajak.

Mahasiswa juga mendapatkan privilege akses hiburan dari MNC Group seperti nonton live Indonesian Idol, Masterchef Indonesia, syuting sinetron, ikut kuis populer, hingga konser di Lido Music & Arts Centre (LMAC).

                </p>
                <div class="row g-3">
                    <div class="col-6">
                        <div class="d-flex align-items-center">
                            <i class="fas fa-check-circle text-success me-3 fs-4"></i>
                            <span>Terakreditasi A</span>
                        </div>
                    </div>
                    <div class="col-6">
                        <div class="d-flex align-items-center">
                            <i class="fas fa-check-circle text-success me-3 fs-4"></i>
                            <span>Fasilitas Modern</span>
                        </div>
                    </div>
                    <div class="col-6">
                        <div class="d-flex align-items-center">
                            <i class="fas fa-check-circle text-success me-3 fs-4"></i>
                            <span>Dosen Berkualitas</span>
                        </div>
                    </div>
                    <div class="col-6">
                        <div class="d-flex align-items-center">
                            <i class="fas fa-check-circle text-success me-3 fs-4"></i>
                            <span>Jaringan Alumni</span>
                        </div>
                    </div>
                </div>
            </div>
            <div class="col-lg-6" data-aos="fade-left">
                <div class="text-center">
                    <i class="fas fa-graduation-cap" style="font-size: 12rem; color: var(--primary-color); opacity: 0.1;"></i>
                </div>
            </div>
        </div>
    </div>
</section>

<!-- CTA Section -->
<section id="apply" class="cta-section">
    <div class="container">
        <div class="row">
            <div class="col-12" data-aos="fade-up">
                <h2 class="cta-title">Siap Menjadi Bagian Generasi Emas?</h2>
                <p class="cta-subtitle">
                    Jangan lewatkan kesempatan emas ini. Daftar sekarang dan wujudkan impian pendidikan tinggi Anda!
                </p>
                <a href="#" class="btn btn-white btn-lg">
                    <i class="fas fa-paper-plane me-2"></i>Daftar Beasiswa Sekarang
                </a>
            </div>
        </div>
    </div>
</section>

<!-- Footer -->
<footer id="contact" class="footer">
    <div class="container">
        <div class="row">
            <div class="col-lg-4 mb-4">
                <h3 class="footer-title">
                    <i class="fas fa-graduation-cap me-2"></i>MNC University
                </h3>
                <p class="text-muted">
                    Indonesian Gold Generation Scholarship - Mewujudkan generasi emas Indonesia 
                    melalui pendidikan berkualitas tinggi.
                </p>
                <div class="social-links mt-4">
                    <a href="#"><i class="fab fa-facebook"></i></a>
                    <a href="#"><i class="fab fa-twitter"></i></a>
                    <a href="#"><i class="fab fa-instagram"></i></a>
                    <a href="#"><i class="fab fa-linkedin"></i></a>
                </div>
            </div>
            
            <div class="col-lg-2 col-md-6 mb-4">
                <h5 class="footer-title">Program</h5>
                <a href="#" class="footer-link">Beasiswa Penuh</a>
                <a href="#" class="footer-link">Beasiswa Parsial</a>
                <a href="#" class="footer-link">Syarat & Ketentuan</a>
                <a href="#" class="footer-link">Timeline</a>
            </div>
            
            <div class="col-lg-2 col-md-6 mb-4">
                <h5 class="footer-title">Kampus</h5>
                <a href="#" class="footer-link">Bandung</a>
                <a href="#" class="footer-link">Jakarta</a>
                <a href="#" class="footer-link">Surabaya</a>
                <a href="#" class="footer-link">Purwokerto</a>
            </div>
            
            <div class="col-lg-4 mb-4">
                <h5 class="footer-title">Kontak</h5>
                <div class="d-flex align-items-center mb-2">
                    <i class="fas fa-envelope me-3"></i>
                    <span>info@iggs.ac.id</span>
                </div>
                <div class="d-flex align-items-center mb-2">
                    <i class="fas fa-phone me-3"></i>
                    <span>+62 21 1234 5678</span>
                </div>
                <div class="d-flex align-items-start">
                    <i class="fas fa-map-marker-alt me-3 mt-1"></i>
                    <span>Jl. Telekomunikasi No. 1, Terusan Buah Batu, Bandung 40257</span>
                </div>
            </div>
        </div>
        
        <hr class="my-4" style="border-color: rgba(255,255,255,0.1);">
        
        <div class="row">
            <div class="col-12 text-center">
                <p class="mb-0 text-muted">
                    &copy; 2024 Indonesian Gold Generation Scholarship. All rights reserved.
                </p>
            </div>
        </div>
    </div>
</footer>
@endsection