/**
 * ============================================================================
 * PORTFOLIO CLIENT-SIDE CONTROLLER
 * Author: Vilary Aldino Egrea, S.Kom.
 * Architecture: Clean Vanilla JavaScript (ES6+), Modular Design, Zero Dependencies
 * ============================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  // --- Project Data Store for Interactive Modal ---
  const projectDatabase = {
    gudang: {
      title: 'Sistem Manajemen Gudang (GudangKu)',
      category: 'Enterprise Solution & Logistics',
      tech: ['Laravel', 'Oracle 11g', 'OCI8 Active', 'Eloquent ORM', 'PL/SQL', 'Bootstrap', 'JavaScript'],
      image: 'assets/img/gudangku-preview.webp',
      summary: 'Aplikasi pencatatan inventaris dan distribusi logistik pergudangan skala enterprise menggunakan Laravel dan basis data Oracle 11g (OCI8). Dirancang dengan jaminan integritas transaksi tinggi dan kepatuhan ACID.',
      features: [
        'Otomasi Sequence Penomoran Transaksi: Penomoran unik otomatis berformat enterprise standar (format BK-YYYYMMDD-001 untuk Pengeluaran Barang / Surat Jalan dan format FB untuk Faktur Pembelian).',
        'Konektivitas Dedicated Oracle 11g (OCI8 Active): Integrasi koneksi langsung Laravel ke database Oracle 11g dengan schema relasional teruji dan performa query teroptimasi.',
        'Modul Pengeluaran Barang (Surat Jalan Distribusi): Alokasi logistik pengeluaran barang multi-item langsung dari katalog master item siap distribusi.',
        'Modul Faktur Pembelian (Barang Masuk): Pencatatan dan verifikasi faktur pengadaan barang dari rekanan supplier dengan auto-update saldo persediaan.',
        'Audit Mutasi & Kontrol Stok Fisik: Pemantauan pergerakan barang real-time melalui Kartu Mutasi Stok guna mencegah selisih persediaan fisik di gudang.'
      ],
      role: 'Fullstack Developer & Database Architect',
      status: 'Selesai & Teruji'
    },
    sks: {
      title: 'Sistem Manajemen Keuangan Siswa (SKS-Aisyiyah)',
      category: 'School Administration & Finance System',
      tech: ['CodeIgniter 4', 'PHP 8.x', 'MySQL', 'Bootstrap 5', 'Dashboard KPI', 'SweetAlert2', 'JavaScript'],
      image: 'assets/img/sks-preview.webp',
      summary: 'Aplikasi web tata kelola administrasi keuangan dan operasional sekolah terpadu di PG TK \'Aisyiyah VI Candi. Menghadirkan transparansi finansial, otomasi rekonsiliasi kas, pelaporan laba/rugi, serta monitoring real-time tunggakan siswa.',
      features: [
        'Dashboard Eksekutif & KPI Finansial Real-Time: Visualisasi metrik kunci mencakup jumlah siswa aktif, volume transaksi masuk, dan perhitungan otomatis total piutang/tunggakan belum lunas.',
        'Laporan Keuangan Sekolah (Laba / Rugi): Perhitungan matematis neraca arus kas (total pendapatan/uang masuk vs total pengeluaran belanja sekolah) dengan kalkulasi saldo bersih akurat.',
        'Otomasi Cetak Laporan Lengkap: Fitur cetak rekapitulasi finansial komprehensif seluruh pos anggaran (biaya pendaftaran siswa baru, SPP bulanan, dan kas) hanya dengan satu klik.',
        'Manajemen Pengeluaran & Slip Gaji Guru: Pencatatan beban belanja operasional sekolah serta modul penerbitan slip insentif dan gaji tenaga pendidik terintegrasi.',
        'Grafik Analisis Tren Keuangan: Visualisasi grafik interaktif tren arus kas masuk mingguan/tahunan dan perbandingan statistik pendapatan vs belanja operasional.'
      ],
      role: 'Fullstack Web Developer & Database Designer',
      status: 'Production / Deployed'
    },
    payroll: {
      title: 'Sistem Payroll HRD',
      category: 'Human Resource & Payroll Management',
      tech: ['Laravel', 'PHP 8.x', 'MySQL', 'Blade Engine', 'Vite', 'JavaScript', 'Excel Import Engine'],
      image: 'assets/img/payroll-preview.webp',
      summary: 'Sistem otomasi penggajian (payroll) dan manajemen kepegawaian perusahaan berbasis web untuk memproses data presensi, kompensasi kerja lembur, tunjangan kehadiran, dan pelaporan slip gaji secara presisi.',
      features: [
        'Manajemen master data karyawan, divisi perusahaan, kalender hari libur, dan jadwal multi-shift kerja yang dinamis.',
        'Modul presensi kehadiran komprehensif: input manual, pencatatan surat tugas dinas luar, serta import absensi log Excel.',
        'Otomasi Surat Perintah Lembur (SPL) dengan kalkulasi perhitungan kompensasi jam kerja lembur otomatis & manual.',
        'Perhitungan tunjangan kehadiran & uang makan otomatis yang terkalibrasi dengan kepatuhan jam kerja aktual.',
        'Cetak slip lembur & rekapitulasi gaji karyawan terintegrasi, siap pakai untuk kebutuhan audit HRD dan bagian akuntansi.'
      ],
      role: 'Fullstack Laravel Developer & System Analyst',
      status: 'Selesai & Teruji'
    },
    acwa: {
      title: 'Web Company Profile (ACWA International)',
      category: 'Corporate Website & CMS',
      tech: ['PHP', 'CodeIgniter', 'MySQL', 'JavaScript', 'HTML5', 'CSS3'],
      image: 'assets/img/acwa-preview.webp',
      summary: 'Pengembangan website profil perusahaan profesional yang responsif, berkinerja tinggi, dan teroptimasi SEO untuk ACWA International.',
      features: [
        'Arsitektur MVC yang rapi dan terstruktur berbasis framework CodeIgniter.',
        'Desain UI/UX modern, adaptif dan ringan di semua resolusi layar (Mobile, Tablet, Desktop).',
        'Modul Content Management System (CMS) untuk pembaruan profil layanan, portofolio klien, dan berita perusahaan secara dinamis.',
        'Optimasi kecepatan muat halaman melalui kompresi aset dan caching queries.',
        'Formulir kontak bisnis terintegrasi dengan validasi anti-spam.'
      ],
      role: 'Fullstack Web Developer',
      status: 'Production / Deployed'
    },
    sekolah: {
      title: 'Sistem Informasi Profil Sekolah',
      category: 'Education Portal & Database System',
      tech: ['PHP', 'MySQL', 'Fullstack Web', 'JavaScript', 'Tailwind/CSS', 'Database Design'],
      image: 'assets/img/sekolah-preview.webp',
      summary: 'Pengembangan basis data dan sistem informasi portal profil sekolah secara Fullstack guna memfasilitasi publikasi kegiatan akademik dan keterbukaan informasi publik.',
      features: [
        'Perancangan skema database relasional ternormalisasi (3NF) untuk data siswa, guru, dan mata pelajaran.',
        'Portal publikasi informasi akademik, ekstrakurikuler, dan agenda kegiatan sekolah interaktif.',
        'Role-Based Access Control (RBAC) untuk manajemen hak akses staf administrasi dan pengelola konten.',
        'Tampilan antarmuka yang ramah pengguna (user-friendly) untuk semua kalangan, termasuk wali murid.',
        'Dashboard statistik dan ringkasan data inventaris sarana sekolah.'
      ],
      role: 'Fullstack Developer & Database Designer',
      status: 'Selesai & Diimplementasikan'
    },
    usahabakti: {
      title: 'Maintenance & Troubleshooting PC Staff PT Usaha Bakti Perkasa',
      category: 'Magang Hub Batch 2 (2026) • Divisi IT & Hardware Support',
      tech: ['PC Maintenance', 'Hardware Troubleshooting', 'Power Supply (PSU)', 'Motherboard & Cabling', 'System Diagnostics', 'Workstation Support'],
      image: 'assets/img/magang-usahabakti-pc.webp',
      imageLabel: 'Dokumentasi Lapangan (Magang Hub Batch 2 • 2026)',
      roleHeading: 'PERAN & PROGRAM MAGANG:',
      featuresHeading: 'Tanggung Jawab & Penanganan Teknis:',
      techHeading: 'Kompetensi & Perangkat Terkait:',
      summary: 'Terlibat langsung dalam program Magang Hub Batch 2 Tahun 2026 di PT Usaha Bakti Perkasa dengan membantu Divisi IT menangani pemeliharaan (maintenance) serta perbaikan unit komputer desktop (PC) milik staf perusahaan yang mengalami kendala teknis (trouble).',
      features: [
        'Diagnosa Kerusakan Hardware: Melakukan pengecekan fisik komponen internal PC staf (Power Supply Unit / PSU, koneksi kabel daya motherboard, memori, dan sistem pendingin prosesor) untuk menemukan sumber gangguan.',
        'Penggantian Komponen & Perakitan Ulang: Mengganti Power Supply Unit (PSU) yang bermasalah, menata jalur kabel daya SATA dan ATX secara rapi, serta membersihkan debu di dalam casing CPU.',
        'Pengujian Stabilitas & Pemulihan Sistem: Melakukan uji coba POST, booting sistem operasi, dan pengecekan konektivitas perangkat kerja hingga PC staf siap digunakan kembali tanpa kendala.',
        'Kolaborasi Tim Divisi IT: Bekerja sama dengan tim IT internal PT Usaha Bakti Perkasa guna mempercepat penanganan troubleshooting workstation sehingga meminimalisir downtime operasional staf.'
      ],
      role: 'IT Support Intern (Magang Hub Batch 2)',
      status: 'PT Usaha Bakti Perkasa • Tahun 2026'
    },
    evotek: {
      title: 'Front End Developer — PT Evolusi Teknologi Indonesia',
      category: 'Magang Tahun 2024 • Sistem Informasi Rumah Sakit (SIMRS)',
      tech: ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'Bootstrap 5', 'SIMRS UI/UX', 'REST API Integration', 'Responsive Healthcare Web'],
      image: '',
      roleHeading: 'PERAN & MASA MAGANG:',
      featuresHeading: 'Tanggung Jawab Utama (Ranah Sistem Rumah Sakit Evotek):',
      techHeading: 'Teknologi & Stack Frontend:',
      summary: 'Menjalani program magang pada tahun 2024 sebagai Front End Developer di PT Evolusi Teknologi Indonesia (Evotek), perusahaan pengembang sistem informasi kesehatan yang berfokus pada Sistem Informasi Manajemen Rumah Sakit (SIMRS) untuk mendukung efisiensi pelayanan pasien, rekam medis elektronik, serta operasional unit rumah sakit.',
      features: [
        'Pengembangan Antarmuka Web SIMRS: Mengimplementasikan desain antarmuka modul rumah sakit ke dalam kode frontend yang bersih, cepat, dan responsif menggunakan HTML5, CSS3, Bootstrap, serta JavaScript.',
        'Modul Pelayanan Pasien & Rekam Medis: Membangun halaman registrasi pasien, sistem antrean rawat jalan/IGD, tampilan rekam medis elektronik (RME/EMR), farmasi, serta tabel rekapitulasi tagihan (billing) rumah sakit.',
        'Integrasi Data Frontend & Backend SIMRS: Bekerja sama dengan tim backend developer menghubungkan endpoint API layanan klinis/administratif dan menerapkan validasi input data pasien di sisi klien.',
        'Keandalan & Uji Lintas Perangkat: Memastikan antarmuka SIMRS mudah dibaca, minim kesalahan input, dan berjalan konsisten di perangkat komputer loket, tablet perawat, maupun layar mobile.'
      ],
      role: 'Front End Developer Intern',
      status: 'PT Evolusi Teknologi Indonesia (Evotek) • Tahun 2024'
    },
    telkom: {
      title: 'Teknisi Replacement ONT — Telkom HSA Sidoarjo',
      category: 'Freelance Tahun 2026 • Fiber Optik (FTTH) & IndiHome',
      tech: ['Replacement ONT', 'Fiber Optic (FTTH)', 'ZTE Dual Band ONT', 'WiFi 2.4G / 5G Diagnostics', 'Field Network Support', 'Telkom HSA Sidoarjo'],
      image: '',
      gallery: [
        'assets/img/telkom-ont-device.webp',
        'assets/img/telkom-ont-handover.webp'
      ],
      imageLabel: 'Dokumentasi Lapangan Penggantian & Serah Terima ONT',
      roleHeading: 'PERAN & STATUS PEKERJAAN:',
      featuresHeading: 'Lingkup Tugas Lapangan (Telkom HSA Sidoarjo):',
      techHeading: 'Perangkat & Keahlian Lapangan:',
      summary: 'Menjalani pekerjaan freelance pada tahun 2026 sebagai Teknisi Replacement ONT (Optical Network Terminal) di wilayah operasional Telkom HSA Sidoarjo. Bertanggung jawab mengganti perangkat modem/ONT fiber optik pelanggan IndiHome yang mengalami gangguan atau perlu peremajaan unit hingga layanan kembali normal.',
      features: [
        'Penggantian & Pemasangan Perangkat ONT: Melepas unit ONT lama yang bermasalah, memasang perangkat baru (seperti ZTE Dual Band IndiHome), dan merapikan jalur kabel patchcord fiber optik maupun adaptor daya.',
        'Pengecekan Indikator & Kualitas Sinyal Optik: Memvalidasi indikator Power, PON (tidak blinking/LOS), Internet, LAN, serta WiFi 2.4GHz dan 5GHz agar beroperasi optimal.',
        'Uji Koneksi Perangkat Pelanggan: Memastikan koneksi internet stabil pada perangkat pelanggan setelah proses aktivasi/penggantian ONT selesai.',
        'Serah Terima & Pelaporan Dokumentasi Lapangan: Melakukan serah terima perangkat bersama pelanggan serta dokumentasi foto lokasi berkoordinat sesuai SOP lapangan Telkom.'
      ],
      role: 'Freelance Teknisi Replacement ONT',
      status: 'Telkom HSA Sidoarjo • Tahun 2026'
    }
  };

  /* --------------------------------------------------------------------------
     1. Theme Switcher (Dark / Light Mode)
     -------------------------------------------------------------------------- */
  const themeToggleBtn = document.getElementById('theme-toggle-btn');
  const storedTheme = localStorage.getItem('portfolio_theme');
  const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

  // Initialize theme: priority storedTheme -> default light (Linear/Vercel clean mode)
  if (storedTheme) {
    document.documentElement.setAttribute('data-theme', storedTheme);
  } else {
    document.documentElement.setAttribute('data-theme', 'light');
  }

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
      const targetTheme = currentTheme === 'dark' ? 'light' : 'dark';
      
      document.documentElement.setAttribute('data-theme', targetTheme);
      localStorage.setItem('portfolio_theme', targetTheme);
      
      const themeMsg = window.PortfolioI18n
        ? window.PortfolioI18n.getMsg(targetTheme === 'dark' ? 'themeDark' : 'themeLight')
        : `Tema beralih ke mode ${targetTheme === 'dark' ? 'Gelap (Onyx)' : 'Terang (Clean Minimal)'}`;
      showToast(themeMsg);
    });
  }

  /* --------------------------------------------------------------------------
     2. Sticky Navbar & Reading Scroll Progress Bar
     -------------------------------------------------------------------------- */
  const navbar = document.getElementById('navbar');
  const scrollProgressBar = document.getElementById('scroll-progress-bar');
  const handleScroll = () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    if (scrollProgressBar) {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollable > 0 ? Math.min(Math.max(window.scrollY / scrollable, 0), 1) : 0;
      scrollProgressBar.style.transform = `scaleX(${progress})`;
    }
  };
  window.addEventListener('scroll', handleScroll, { passive: true });
  window.addEventListener('resize', handleScroll, { passive: true });
  handleScroll(); // Initial check

  /* --------------------------------------------------------------------------
     3. Mobile Navigation Drawer
     -------------------------------------------------------------------------- */
  const hamburgerBtn = document.getElementById('hamburger-btn');
  const mobileNav = document.getElementById('mobile-nav');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');

  const toggleMobileNav = () => {
    const isOpen = hamburgerBtn.classList.toggle('active');
    mobileNav.classList.toggle('open');
    document.body.style.overflow = isOpen ? 'hidden' : '';
    hamburgerBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  };

  const closeMobileNav = () => {
    hamburgerBtn.classList.remove('active');
    mobileNav.classList.remove('open');
    document.body.style.overflow = '';
    hamburgerBtn.setAttribute('aria-expanded', 'false');
  };

  if (hamburgerBtn && mobileNav) {
    hamburgerBtn.addEventListener('click', toggleMobileNav);
    mobileLinks.forEach(link => {
      link.addEventListener('click', closeMobileNav);
    });

    // Close on escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileNav.classList.contains('open')) {
        closeMobileNav();
      }
    });
  }

  /* --------------------------------------------------------------------------
     4. Active Link Spy (ScrollSpy via IntersectionObserver)
     -------------------------------------------------------------------------- */
  const sections = document.querySelectorAll('section[id]');
  const desktopNavLinks = document.querySelectorAll('.nav-link');

  const observerOptions = {
    root: null,
    rootMargin: '-20% 0px -70% 0px',
    threshold: 0
  };

  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        
        // Desktop links
        desktopNavLinks.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });

        // Mobile links
        mobileLinks.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  }, observerOptions);

  sections.forEach(sec => navObserver.observe(sec));

  /* --------------------------------------------------------------------------
     5. Hero Staggered Entrance, Scroll Reveal & Metric Count-Up
     -------------------------------------------------------------------------- */
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const heroContent = document.querySelector('.hero-content');
  const heroShowcase = document.querySelector('.hero-showcase-wrapper');

  if (prefersReducedMotion) {
    if (heroContent) heroContent.classList.add('active');
    if (heroShowcase) heroShowcase.classList.add('active');
  } else {
    requestAnimationFrame(() => {
      if (heroContent) heroContent.classList.add('active');
      if (heroShowcase) heroShowcase.classList.add('active');
    });
  }

  const animateMetricCounters = (container) => {
    if (!container || prefersReducedMotion) return;
    container.querySelectorAll('.metric-number[data-count]').forEach((el) => {
      const targetVal = parseFloat(el.getAttribute('data-count'));
      if (isNaN(targetVal)) return;
      const decimals = parseInt(el.getAttribute('data-decimals') || '0', 10);
      const suffix = el.getAttribute('data-suffix') || '';
      const duration = 1100;
      const startTime = performance.now();

      const step = (now) => {
        const elapsed = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - elapsed, 3); // Cubic ease-out
        const current = targetVal * eased;
        el.textContent = `${decimals > 0 ? current.toFixed(decimals) : Math.round(current)}${suffix}`;
        if (elapsed < 1) {
          requestAnimationFrame(step);
        } else {
          el.textContent = `${decimals > 0 ? targetVal.toFixed(decimals) : targetVal}${suffix}`;
        }
      };
      requestAnimationFrame(step);
    });
  };

  const revealElements = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        if (entry.target.classList.contains('about-metrics-grid')) {
          animateMetricCounters(entry.target);
        }
        observer.unobserve(entry.target); // Reveal only once for performance
      }
    });
  }, {
    rootMargin: '0px 0px -50px 0px',
    threshold: 0.12
  });

  revealElements.forEach(el => revealObserver.observe(el));

  /* --------------------------------------------------------------------------
     6. Typewriter Effect in Hero Section
     -------------------------------------------------------------------------- */
  const typewriterSpan = document.getElementById('typewriter-text');
  if (typewriterSpan) {
    const getRoles = () => (window.PortfolioI18n
      ? window.PortfolioI18n.getTypewriterRoles()
      : [
          'Frontend & Fullstack Developer',
          'IT Support & Technical Troubleshooting',
          'Junior Network Administrator (BNSP)'
        ]);
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 90;

    const typeRole = () => {
      const roles = getRoles();
      const currentRole = roles[roleIndex % roles.length];
      
      if (isDeleting) {
        typewriterSpan.textContent = currentRole.substring(0, Math.max(0, charIndex - 1));
        charIndex = Math.max(0, charIndex - 1);
        typingSpeed = 45;
      } else {
        typewriterSpan.textContent = currentRole.substring(0, charIndex + 1);
        charIndex = Math.min(currentRole.length, charIndex + 1);
        typingSpeed = 90;
      }

      if (!isDeleting && charIndex >= currentRole.length) {
        typingSpeed = 1800; // Pause at end of word
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        typingSpeed = 500; // Pause before typing new word
      }

      setTimeout(typeRole, typingSpeed);
    };

    window.addEventListener('portfolio:langchange', () => {
      const roles = getRoles();
      const currentRole = roles[roleIndex % roles.length];
      charIndex = currentRole.length;
      typewriterSpan.textContent = currentRole;
      isDeleting = true;
    });

    // Kick off typewriter
    setTimeout(typeRole, 600);
  }

  /* --------------------------------------------------------------------------
     7. Toast Notification Utility
     -------------------------------------------------------------------------- */
  const toastContainer = document.getElementById('toast-container');
  window.showToast = (message) => {
    if (!toastContainer) return;

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
        <polyline points="22 4 12 14.01 9 11.01"></polyline>
      </svg>
      <span>${escapeHtml(message)}</span>
    `;

    toastContainer.appendChild(toast);
    
    // Trigger animation
    requestAnimationFrame(() => {
      toast.classList.add('show');
    });

    // Auto remove
    setTimeout(() => {
      toast.classList.remove('show');
      toast.addEventListener('transitionend', () => {
        toast.remove();
      });
    }, 3200);
  };

  /* --------------------------------------------------------------------------
     8. Copy to Clipboard Functionality
     -------------------------------------------------------------------------- */
  const getCopyToast = (isSuccess, label) => {
    const tpl = window.PortfolioI18n
      ? window.PortfolioI18n.getMsg(isSuccess ? 'copySuccess' : 'copyError')
      : (isSuccess ? '{label} berhasil disalin ke clipboard!' : 'Gagal menyalin {label}');
    return tpl.replace('{label}', label);
  };

  const copyButtons = document.querySelectorAll('[data-copy]');
  copyButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const textToCopy = btn.getAttribute('data-copy');
      const label = btn.getAttribute('data-label') || 'Text';

      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(textToCopy).then(() => {
          showToast(getCopyToast(true, label));
        }).catch(() => {
          fallbackCopyText(textToCopy, label);
        });
      } else {
        fallbackCopyText(textToCopy, label);
      }
    });
  });

  const fallbackCopyText = (text, label) => {
    const textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.style.position = 'fixed';
    textArea.style.left = '-999999px';
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    try {
      document.execCommand('copy');
      showToast(getCopyToast(true, label));
    } catch (err) {
      showToast(getCopyToast(false, label));
    }
    document.body.removeChild(textArea);
  };

  /* --------------------------------------------------------------------------
     9. Interactive Contact Form (WhatsApp / Email Direct Dispatch)
     -------------------------------------------------------------------------- */
  const contactForm = document.getElementById('contact-form');
  const channelWhatsAppBtn = document.getElementById('channel-wa-btn');
  const channelEmailBtn = document.getElementById('channel-email-btn');
  let selectedChannel = 'whatsapp'; // default

  if (channelWhatsAppBtn && channelEmailBtn) {
    channelWhatsAppBtn.addEventListener('click', () => {
      selectedChannel = 'whatsapp';
      channelWhatsAppBtn.classList.add('active');
      channelEmailBtn.classList.remove('active');
    });

    channelEmailBtn.addEventListener('click', () => {
      selectedChannel = 'email';
      channelEmailBtn.classList.add('active');
      channelWhatsAppBtn.classList.remove('active');
    });
  }

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const name = document.getElementById('sender-name').value.trim();
      const contactInfo = document.getElementById('sender-contact').value.trim();
      const subject = document.getElementById('sender-subject').value.trim();
      const message = document.getElementById('sender-message').value.trim();

      if (!name || !contactInfo || !message) {
        const missingMsg = window.PortfolioI18n ? window.PortfolioI18n.getMsg('formMissing') : 'Mohon lengkapi nama, kontak, dan pesan Anda!';
        showToast(missingMsg);
        return;
      }

      if (selectedChannel === 'whatsapp') {
        const waNumber = '628570641128';
        const formattedMsg = `*Halo Vilary, Pesan Baru dari Portofolio*\n\n` +
          `👤 *Nama:* ${name}\n` +
          `📞 *Kontak/Email:* ${contactInfo}\n` +
          `📌 *Subjek:* ${subject || 'Kolaborasi / Diskusi Proyek'}\n\n` +
          `💬 *Pesan:*\n${message}`;

        const waUrl = `https://wa.me/${waNumber}?text=${encodeURIComponent(formattedMsg)}`;
        window.open(waUrl, '_blank', 'noopener,noreferrer');
        showToast(window.PortfolioI18n ? window.PortfolioI18n.getMsg('waOpening') : 'Membuka WhatsApp untuk mengirim pesan...');
        contactForm.reset();
      } else {
        const mailTo = 'vilaryaldino@gmail.com';
        const mailSubject = `[Portofolio Contact] ${subject || 'Pesan Baru dari ' + name}`;
        const mailBody = `Halo Vilary,\n\nNama: ${name}\nKontak/Pengirim: ${contactInfo}\n\nPesan:\n${message}`;
        
        const mailUrl = `mailto:${mailTo}?subject=${encodeURIComponent(mailSubject)}&body=${encodeURIComponent(mailBody)}`;
        window.location.href = mailUrl;
        showToast(window.PortfolioI18n ? window.PortfolioI18n.getMsg('emailOpening') : 'Membuka email client Anda...');
        contactForm.reset();
      }
    });
  }

  /* --------------------------------------------------------------------------
     10. Project Detail Modal
     -------------------------------------------------------------------------- */
  const modalOverlay = document.getElementById('project-modal');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const modalContentContainer = document.getElementById('modal-body-content');

  const openProjectModal = (key) => {
    const baseProject = projectDatabase[key];
    const project = window.PortfolioI18n ? window.PortfolioI18n.getProjectData(key, baseProject) : baseProject;
    if (!project || !modalOverlay || !modalContentContainer) return;

    const getMsg = (msgKey, fallback) => (window.PortfolioI18n ? window.PortfolioI18n.getMsg(msgKey) : fallback);

    modalContentContainer.innerHTML = `
      <div style="margin-bottom: 1.25rem;">
        <span class="section-badge" style="margin-bottom: 0.5rem;">${escapeHtml(project.category)}</span>
        <h3 style="font-size: 1.55rem; font-weight: 800; margin-bottom: 0.5rem; line-height: 1.25;">${escapeHtml(project.title)}</h3>
        <p style="font-size: 0.95rem; color: var(--text-secondary); line-height: 1.6;">${escapeHtml(project.summary)}</p>
      </div>

      ${(Array.isArray(project.gallery) && project.gallery.length > 0) ? `
        <div style="margin-bottom: 1.5rem; border-radius: var(--radius-md); overflow: hidden; border: 1px solid var(--border-color); background: var(--bg-secondary); box-shadow: var(--shadow-sm);">
          <div style="display: flex; align-items: center; justify-content: space-between; gap: 0.5rem; flex-wrap: wrap; padding: 0.6rem 1rem; background: var(--bg-secondary); border-bottom: 1px solid var(--border-color); font-size: 0.8rem; color: var(--text-muted); font-weight: 600;">
            <div style="display: flex; align-items: center; gap: 0.4rem;">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width: 14px; height: 14px; color: var(--accent-cyan);"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg>
              <span>${escapeHtml(project.imageLabel || getMsg('modalImgLabel', 'Dokumentasi Lapangan'))}</span>
            </div>
            <span style="font-size: 0.76rem; color: var(--accent-cyan);">${escapeHtml(getMsg('modalZoomTitle', 'Klik foto untuk memperbesar'))}</span>
          </div>
          <div class="modal-dual-gallery">
            ${project.gallery.map((imgSrc, idx) => `
              <a href="${escapeHtml(imgSrc)}" target="_blank" rel="noopener noreferrer" title="${escapeHtml(getMsg('modalZoomTitle', 'Klik untuk memperbesar'))}">
                <img src="${escapeHtml(imgSrc)}" alt="${escapeHtml(project.title)} (${idx + 1})">
              </a>
            `).join('')}
          </div>
        </div>
      ` : project.image ? `
        <div style="margin-bottom: 1.5rem; border-radius: var(--radius-md); overflow: hidden; border: 1px solid var(--border-color); background: var(--bg-secondary); box-shadow: var(--shadow-sm);">
          <div style="display: flex; align-items: center; justify-content: space-between; gap: 0.5rem; flex-wrap: wrap; padding: 0.6rem 1rem; background: var(--bg-secondary); border-bottom: 1px solid var(--border-color); font-size: 0.8rem; color: var(--text-muted); font-weight: 600;">
            <div style="display: flex; align-items: center; gap: 0.4rem;">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width: 14px; height: 14px; color: var(--accent-cyan);"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg>
              <span>${escapeHtml(project.imageLabel || getMsg('modalImgLabel', 'Tampilan Antarmuka Sistem (Antarmuka Live)'))}</span>
            </div>
            <a href="${escapeHtml(project.image)}" target="_blank" rel="noopener noreferrer" style="color: var(--accent-cyan); text-decoration: none; font-size: 0.78rem; display: inline-flex; align-items: center; gap: 0.25rem;" title="${escapeHtml(getMsg('modalFullRes', 'Resolusi Penuh'))}">
              <span>${escapeHtml(getMsg('modalFullRes', 'Resolusi Penuh'))}</span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width: 12px; height: 12px;"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
            </a>
          </div>
          <a href="${escapeHtml(project.image)}" target="_blank" rel="noopener noreferrer" style="display: block; cursor: zoom-in;" title="${escapeHtml(getMsg('modalZoomTitle', 'Klik untuk memperbesar'))}">
            <img src="${escapeHtml(project.image)}" alt="${escapeHtml(project.title)}" style="width: 100%; height: auto; display: block; max-height: 380px; object-fit: contain; background: #0f172a;">
          </a>
        </div>
      ` : ''}

      <div style="margin-bottom: 1.5rem; background: var(--bg-secondary); padding: 1rem 1.25rem; border-radius: var(--radius-md); border-left: 3px solid var(--accent-cyan);">
        <p style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 0.25rem; font-weight: 600;">${escapeHtml(project.roleHeading || getMsg('modalRoleHeading', 'PERAN & STATUS PROYEK:'))}</p>
        <p style="font-size: 0.95rem; font-weight: 600; color: var(--text-primary);">${escapeHtml(project.role)} &bull; <span style="color: var(--accent-emerald);">${escapeHtml(project.status)}</span></p>
      </div>

      <div style="margin-bottom: 1.5rem;">
        <h4 style="font-size: 1.05rem; font-weight: 700; margin-bottom: 0.75rem;">${escapeHtml(project.featuresHeading || getMsg('modalFeaturesHeading', 'Fitur Unggulan Sistem:'))}</h4>
        <ul style="list-style: none; display: flex; flex-direction: column; gap: 0.6rem;">
          ${project.features.map(f => `
            <li style="display: flex; align-items: flex-start; gap: 0.6rem; font-size: 0.9rem; color: var(--text-secondary); line-height: 1.5;">
              <svg style="width: 16px; height: 16px; color: var(--accent-cyan); flex-shrink: 0; margin-top: 3px;" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>
              <span>${escapeHtml(f)}</span>
            </li>
          `).join('')}
        </ul>
      </div>

      <div>
        <h4 style="font-size: 1.05rem; font-weight: 700; margin-bottom: 0.75rem;">${escapeHtml(project.techHeading || getMsg('modalTechHeading', 'Teknologi Terkait:'))}</h4>
        <div style="display: flex; flex-wrap: wrap; gap: 0.5rem;">
          ${project.tech.map(t => `<span class="project-tag" style="background: rgba(56, 189, 248, 0.1); border-color: rgba(56, 189, 248, 0.25); color: var(--accent-cyan);">${escapeHtml(t)}</span>`).join('')}
        </div>
      </div>
    `;

    modalOverlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  };

  const closeProjectModal = () => {
    if (!modalOverlay) return;
    modalOverlay.classList.remove('open');
    document.body.style.overflow = '';
  };

  // Event delegation for opening project modals
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-project-key]');
    if (btn) {
      const key = btn.getAttribute('data-project-key');
      openProjectModal(key);
    }
  });

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', closeProjectModal);
  }

  if (modalOverlay) {
    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) {
        closeProjectModal();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modalOverlay.classList.contains('open')) {
        closeProjectModal();
      }
    });
  }

  /* --------------------------------------------------------------------------
     11. Interactive 3D Tilt & Cursor Spotlight Glow
     -------------------------------------------------------------------------- */
  const supportsFinePointer = window.matchMedia('(pointer: fine)').matches;
  const tiltElements = document.querySelectorAll('[data-tilt]');

  if (supportsFinePointer && !prefersReducedMotion) {
    tiltElements.forEach(el => {
      let isHovered = false;

      el.addEventListener('mouseenter', () => {
        isHovered = true;
        el.style.transition = 'transform 0.12s ease-out, border-color 0.25s ease, box-shadow 0.25s ease';
      });

      el.addEventListener('mousemove', (e) => {
        if (!isHovered) return;
        const rect = el.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / centerY) * -4.5;
        const rotateY = ((x - centerX) / centerX) * 4.5;

        el.style.transform = `perspective(1100px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-3px)`;
      });

      el.addEventListener('mouseleave', () => {
        isHovered = false;
        el.style.transition = 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.25s ease, box-shadow 0.25s ease';
        el.style.transform = '';
      });
    });

    // Dynamic Cursor Radial Spotlight Glow on Cards
    const spotlightCards = document.querySelectorAll('.project-card, .timeline-card, .skill-category-card, .metric-card');
    spotlightCards.forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${(e.clientX - rect.left).toFixed(1)}px`);
        card.style.setProperty('--my', `${(e.clientY - rect.top).toFixed(1)}px`);
      }, { passive: true });
    });
  }

  /* --------------------------------------------------------------------------
     12. Back to Top Button
     -------------------------------------------------------------------------- */
  const backToTopBtn = document.getElementById('back-to-top-btn');
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  /* --------------------------------------------------------------------------
     13. Executive Timeline & Portfolio Shared Slider Controller
     -------------------------------------------------------------------------- */
  const createSliderController = ({
    viewportId,
    trackId,
    slideSelector,
    prevBtnId,
    nextBtnId,
    rangeTextId,
    pillsSelector,
    bottomSwitchBtnId,
    bottomBadgeId,
    bottomTitleId,
    bottomBtnTextId,
    bottomBtnIconId,
    controlsBarId,
    bottomNavId,
    sectionId,
    cardSelector,
    msgKey,
    fallbackPages,
    enableFilter
  }) => {
    const viewport = document.getElementById(viewportId);
    const track = document.getElementById(trackId);
    const slides = document.querySelectorAll(slideSelector);
    const prevBtn = document.getElementById(prevBtnId);
    const nextBtn = document.getElementById(nextBtnId);
    const rangeText = document.getElementById(rangeTextId);
    const pills = document.querySelectorAll(pillsSelector);
    const bottomSwitchBtn = document.getElementById(bottomSwitchBtnId);
    const bottomBadge = document.getElementById(bottomBadgeId);
    const bottomTitle = document.getElementById(bottomTitleId);
    const bottomBtnText = document.getElementById(bottomBtnTextId);
    const bottomBtnIcon = document.getElementById(bottomBtnIconId);
    const controlsBar = controlsBarId ? document.getElementById(controlsBarId) : null;
    const bottomNav = bottomNavId ? document.getElementById(bottomNavId) : null;

    if (!track || slides.length === 0) return;

    let currentSlide = 0;
    const totalSlides = slides.length;

    const getPages = () => {
      if (window.PortfolioI18n) {
        const localized = window.PortfolioI18n.getMsg(msgKey);
        if (Array.isArray(localized) && localized.length > 0) return localized;
      }
      return fallbackPages;
    };

    const updateSliderHeight = () => {
      if (track.classList.contains('is-filtered')) {
        if (viewport) viewport.style.height = 'auto';
        return;
      }
      const activeSlide = slides[currentSlide];
      if (activeSlide && viewport) {
        const h = activeSlide.offsetHeight;
        if (h > 0) viewport.style.height = `${h}px`;
      }
    };

    const renderMeta = () => {
      const pages = getPages();
      const meta = pages[currentSlide] || pages[0];
      if (rangeText) rangeText.textContent = meta.range;
      if (bottomBadge) bottomBadge.textContent = meta.badge;
      if (bottomTitle) bottomTitle.textContent = meta.title;
      if (bottomBtnText) bottomBtnText.textContent = meta.btnText;
      if (bottomBtnIcon) {
        bottomBtnIcon.style.transform = meta.nextIcon ? 'rotate(0deg)' : 'rotate(180deg)';
      }
    };

    const goToSlide = (index, shouldScroll = false) => {
      if (index < 0 || index >= totalSlides) return;
      currentSlide = index;
      track.style.transform = `translateX(-${currentSlide * 100}%)`;

      slides.forEach((slide, i) => {
        if (i === currentSlide) {
          slide.classList.add('is-active');
          slide.querySelectorAll(cardSelector).forEach(card => card.classList.add('active'));
        } else {
          slide.classList.remove('is-active');
        }
      });

      if (prevBtn) prevBtn.disabled = currentSlide === 0;
      if (nextBtn) nextBtn.disabled = currentSlide === totalSlides - 1;

      pills.forEach((pill, i) => {
        const isActive = i === currentSlide;
        pill.classList.toggle('active', isActive);
        pill.setAttribute('aria-selected', isActive ? 'true' : 'false');
      });

      renderMeta();
      requestAnimationFrame(updateSliderHeight);

      if (shouldScroll) {
        const targetSec = document.getElementById(sectionId);
        if (targetSec) {
          const offsetPosition = targetSec.getBoundingClientRect().top + window.pageYOffset - 90;
          window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
        }
      }
    };

    if (prevBtn) prevBtn.addEventListener('click', () => goToSlide(currentSlide - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => goToSlide(currentSlide + 1));

    pills.forEach((pill) => {
      pill.addEventListener('click', () => {
        const targetPage = parseInt(pill.getAttribute('data-page'), 10);
        if (!isNaN(targetPage)) goToSlide(targetPage);
      });
    });

    if (bottomSwitchBtn) {
      bottomSwitchBtn.addEventListener('click', () => {
        const pages = getPages();
        const meta = pages[currentSlide] || pages[0];
        goToSlide(meta.targetNext, true);
      });
    }

    // Touch Swipe
    let touchStartX = 0;
    viewport.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });
    viewport.addEventListener('touchend', (e) => {
      const swipeDistance = e.changedTouches[0].screenX - touchStartX;
      if (Math.abs(swipeDistance) > 45) {
        if (swipeDistance < 0 && currentSlide < totalSlides - 1) goToSlide(currentSlide + 1);
        else if (swipeDistance > 0 && currentSlide > 0) goToSlide(currentSlide - 1);
      }
    }, { passive: true });

    // Optional Category Filter Integration (#portfolio)
    if (enableFilter) {
      const filterTabs = document.querySelectorAll('.filter-tab');
      const allProjectCards = document.querySelectorAll('.project-card');

      if (filterTabs.length > 0) {
        filterTabs.forEach(tab => {
          tab.addEventListener('click', () => {
            const targetCategory = tab.getAttribute('data-filter');

            filterTabs.forEach(t => {
              t.classList.remove('active');
              t.setAttribute('aria-selected', 'false');
            });
            tab.classList.add('active');
            tab.setAttribute('aria-selected', 'true');

            if (targetCategory === 'all') {
              track.classList.remove('is-filtered');
              slides.forEach(slide => { slide.style.display = ''; });
              allProjectCards.forEach(card => { card.classList.remove('is-hidden'); });
              if (controlsBar) controlsBar.style.display = '';
              if (bottomNav) bottomNav.style.display = '';
              goToSlide(0);
            } else {
              track.classList.add('is-filtered');
              track.style.transform = 'none';
              if (viewport) viewport.style.height = 'auto';
              if (controlsBar) controlsBar.style.display = 'none';
              if (bottomNav) bottomNav.style.display = 'none';

              slides.forEach(slide => {
                const matching = slide.querySelectorAll(`.project-card[data-category="${targetCategory}"]`);
                slide.style.display = matching.length > 0 ? '' : 'none';
                slide.classList.toggle('is-active', matching.length > 0);
              });

              allProjectCards.forEach(card => {
                const match = card.getAttribute('data-category') === targetCategory;
                card.classList.toggle('is-hidden', !match);
                if (match) card.classList.add('active');
              });
            }
          });
        });
      }
    }

    // ResizeObserver keeps slider height accurate across all devices, image loads & language switches
    if (typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver(() => updateSliderHeight());
      slides.forEach(slide => ro.observe(slide));
    }

    window.addEventListener('resize', updateSliderHeight);
    window.addEventListener('load', updateSliderHeight);
    window.addEventListener('portfolio:langchange', () => {
      renderMeta();
      requestAnimationFrame(updateSliderHeight);
    });

    viewport.querySelectorAll('img').forEach(img => {
      if (img.complete) updateSliderHeight();
      else img.addEventListener('load', updateSliderHeight);
    });

    goToSlide(0);
  };

  createSliderController({
    viewportId: 'timeline-slider-viewport',
    trackId: 'timeline-slider-track',
    slideSelector: '.timeline-slide',
    prevBtnId: 'timeline-prev-btn',
    nextBtnId: 'timeline-next-btn',
    rangeTextId: 'timeline-range-text',
    pillsSelector: '#timeline-page-pills .timeline-pill',
    bottomSwitchBtnId: 'timeline-bottom-switch-btn',
    bottomBadgeId: 'timeline-bottom-badge',
    bottomTitleId: 'timeline-bottom-title',
    bottomBtnTextId: 'timeline-bottom-btn-text',
    bottomBtnIconId: 'timeline-bottom-btn-icon',
    sectionId: 'activities',
    cardSelector: '.timeline-step',
    msgKey: 'timelinePages',
    enableFilter: false,
    fallbackPages: [
      { range: 'Menampilkan 1 – 2 dari 6 Aktivitas', badge: 'Halaman 1 dari 3 (Milestone 1 – 2)', title: 'Ingin melihat pengabdian masyarakat (ABDIMAS) dan kepanduan?', btnText: 'Lihat Aktivitas Selanjutnya (3 – 4)', nextIcon: true, targetNext: 1 },
      { range: 'Menampilkan 3 – 4 dari 6 Aktivitas', badge: 'Halaman 2 dari 3 (Milestone 3 – 4)', title: 'Ingin melihat sosialisasi expo kampus dan IT support laboratorium?', btnText: 'Lihat Aktivitas Selanjutnya (5 – 6)', nextIcon: true, targetNext: 2 },
      { range: 'Menampilkan 5 – 6 dari 6 Aktivitas', badge: 'Halaman 3 dari 3 (Milestone 5 – 6)', title: 'Telah meninjau seluruh rekam jejak aktivitas kampus', btnText: 'Kembali ke Aktivitas Awal (1 – 2)', nextIcon: false, targetNext: 0 }
    ]
  });

  createSliderController({
    viewportId: 'portfolio-slider-viewport',
    trackId: 'portfolio-slider-track',
    slideSelector: '.portfolio-slide',
    prevBtnId: 'portfolio-prev-btn',
    nextBtnId: 'portfolio-next-btn',
    rangeTextId: 'portfolio-range-text',
    pillsSelector: '#portfolio-page-pills .timeline-pill',
    bottomSwitchBtnId: 'portfolio-bottom-switch-btn',
    bottomBadgeId: 'portfolio-bottom-badge',
    bottomTitleId: 'portfolio-bottom-title',
    bottomBtnTextId: 'portfolio-bottom-btn-text',
    bottomBtnIconId: 'portfolio-bottom-btn-icon',
    controlsBarId: 'portfolio-controls-bar',
    bottomNavId: 'portfolio-bottom-nav',
    sectionId: 'portfolio',
    cardSelector: '.project-card',
    msgKey: 'portfolioPages',
    enableFilter: true,
    fallbackPages: [
      { range: 'Menampilkan 1 – 2 dari 8 Pengalaman & Proyek', badge: 'Halaman 1 dari 4 (Item 1 – 2)', title: 'Ingin melihat Magang PT Evolusi Teknologi Indonesia dan Sistem GudangKu?', btnText: 'Lihat Selanjutnya (3 – 4)', nextIcon: true, targetNext: 1 },
      { range: 'Menampilkan 3 – 4 dari 8 Pengalaman & Proyek', badge: 'Halaman 2 dari 4 (Item 3 – 4)', title: 'Ingin melihat Sistem Keuangan Siswa dan Sistem Payroll HRD?', btnText: 'Lihat Selanjutnya (5 – 6)', nextIcon: true, targetNext: 2 },
      { range: 'Menampilkan 5 – 6 dari 8 Pengalaman & Proyek', badge: 'Halaman 3 dari 4 (Item 5 – 6)', title: 'Ingin melihat Web Company Profile dan Portal Akademik Sekolah?', btnText: 'Lihat Selanjutnya (7 – 8)', nextIcon: true, targetNext: 3 },
      { range: 'Menampilkan 7 – 8 dari 8 Pengalaman & Proyek', badge: 'Halaman 4 dari 4 (Item 7 – 8)', title: 'Telah meninjau seluruh pengalaman & portofolio proyek', btnText: 'Kembali ke Awal (1 – 2)', nextIcon: false, targetNext: 0 }
    ]
  });

  /* Helper function to prevent XSS in dynamic templates */
  function escapeHtml(str) {
    if (typeof str !== 'string') return '';
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }
});

