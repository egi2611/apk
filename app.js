// app.js - File Logika Global untuk Seluruh Aplikasi

// ===================================================================================
// DATA TRANSLATIONS - Pusat data untuk semua teks yang bisa diterjemahkan
// ===================================================================================
const translations = {
    // --- BAHASA INDONESIA ---
    id: {
        // Navigasi Bawah & Ikon
        navHome: "Beranda",
        navCourses: "Kuliah",
        navGrades: "Nilai",
        navAnnouncements: "Info",
        navProfile: "Profil",
        
        // Halaman Home
        homeGreeting: "Hi, Egi! 👋",
        homeScheduleTitle: "Jadwal Kuliah Hari Ini",
        upcomingAssignments: "Tugas Mendatang",
        currentGPA: "IPK Saat Ini",

        // Halaman Mata Kuliah & Detail
        coursesTitle: "Mata Kuliah",
        syllabus: "Silabus",
        courseMaterials: "Materi Kuliah",
        download: "Unduh",
        
        // Halaman Nilai
        gradesTitle: "Transkrip Nilai",
        semester: "Semester",
        gpa: "IP",
        course: "Mata Kuliah",
        credits: "SKS",
        grade: "Nilai",

        // Halaman Pengumuman
        announcementsTitle: "Pengumuman",
        
        // Halaman Profil
        profileTitle: "Profil Pengguna",
        profileLogoutBtn: "Logout",
        
        // Halaman Pengaturan
        settingsTitle: "Pengaturan Aplikasi",
        generalSection: "UMUM",
        darkModeLabel: "Mode Gelap",
        langSection: "BAHASA",
        langIndonesian: "Indonesia",
        langEnglish: "English",
        othersSection: "LAIN-LAIN",
        rateAppLabel: "⭐ Beri Rating Aplikasi",
        helpCenterLabel: "❓ Pusat Bantuan",
        aboutAppLabel: "ℹ️ Tentang Aplikasi",
        backLink: "&larr; Kembali",
        
        // Halaman Lainnya (Rating, Bantuan, Tentang)
        rateTitle: "Beri Rating Aplikasi",
        rateText: "Silakan berikan rating Anda untuk aplikasi kami.",
        helpTitle: "Pusat Bantuan",
        helpText: "Jika Anda membutuhkan bantuan, silakan hubungi tim support.",
        aboutTitle: "Tentang Aplikasi",
        aboutText: "Aplikasi Portal Mahasiswa v1.0. Dibuat untuk memudahkan kegiatan akademik."
    },
    // --- BAHASA INGGRIS (ENGLISH) ---
    en: {
        // Bottom Navigation & Icons
        navHome: "Home",
        navCourses: "Courses",
        navGrades: "Grades",
        navAnnouncements: "Info",
        navProfile: "Profile",

        // Home Page
        homeGreeting: "Hi, Egi! 👋",
        homeScheduleTitle: "Today's Class Schedule",
        upcomingAssignments: "Upcoming Assignments",
        currentGPA: "Current GPA",
        
        // Courses & Detail Page
        coursesTitle: "Courses",
        syllabus: "Syllabus",
        courseMaterials: "Course Materials",
        download: "Download",

        // Grades Page
        gradesTitle: "Grade Transcript",
        semester: "Semester",
        gpa: "GPA",
        course: "Course",
        credits: "Credits",
        grade: "Grade",

        // Announcements Page
        announcementsTitle: "Announcements",
        
        // Profile Page
        profileTitle: "User Profile",
        profileLogoutBtn: "Logout",
        
        // Settings Page
        settingsTitle: "Application Settings",
        generalSection: "GENERAL",
        darkModeLabel: "Dark Mode",
        langSection: "LANGUAGE",
        langIndonesian: "Indonesia",
        langEnglish: "English",
        othersSection: "OTHERS",
        rateAppLabel: "⭐ Rate The App",
        helpCenterLabel: "❓ Help Center",
        aboutAppLabel: "ℹ️ About The App",
        backLink: "&larr; Back",
        
        // Other Pages (Rating, Help, About)
        rateTitle: "Rate The Application",
        rateText: "Please provide your rating for our application.",
        helpTitle: "Help Center",
        helpText: "If you need help, please contact our support team.",
        aboutTitle: "About The App",
        aboutText: "Student Portal App v1.0. Created to simplify academic activities."
    }
};

// ===================================================================================
// FUNGSI GLOBAL - Fungsi yang bisa dipanggil dari halaman manapun
// ===================================================================================

/**
 * Menerapkan bahasa yang dipilih ke semua elemen yang memiliki atribut 'data-translate-key'.
 * @param {string} lang - Kode bahasa ('id' atau 'en').
 */
const setLanguage = (lang) => {
    document.querySelectorAll('[data-translate-key]').forEach(element => {
        const key = element.getAttribute('data-translate-key');
        if (translations[lang] && translations[lang][key]) {
            element.innerHTML = translations[lang][key];
        }
    });
    // Mengatur atribut 'lang' di tag <html> untuk aksesibilitas
    document.documentElement.lang = lang;
};

/**
 * Menambahkan atau menghapus class 'dark-mode' dari body untuk mengaktifkan/menonaktifkan tema gelap.
 * @param {boolean} isDark - True jika mode gelap aktif, false jika tidak.
 */
const setDarkMode = (isDark) => {
    if (isDark) {
        document.body.classList.add('dark-mode');
    } else {
        document.body.classList.remove('dark-mode');
    }
};

/**
 * Menampilkan notifikasi sementara (toast) di bagian bawah layar.
 * @param {string} message - Pesan yang akan ditampilkan.
 */
function showToast(message) {
    const toast = document.getElementById('toast-notification');
    if (toast) {
        toast.textContent = message;
        toast.classList.add('show');
        // Sembunyikan notifikasi setelah 3 detik
        setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    }
}


// ===================================================================================
// INISIALISASI - Kode yang berjalan setiap kali sebuah halaman dimuat
// ===================================================================================
document.addEventListener('DOMContentLoaded', () => {
    // 1. Ambil pengaturan yang tersimpan dari browser (localStorage)
    const savedDarkMode = localStorage.getItem('darkMode') === 'true';
    const savedLanguage = localStorage.getItem('language') || 'id'; // Default ke 'id' jika tidak ada

    // 2. Terapkan pengaturan yang tersimpan ke halaman yang sedang dibuka
    setDarkMode(savedDarkMode);
    setLanguage(savedLanguage);
    
    // 3. (Simulasi) Tampilkan lencana notifikasi di ikon pengumuman
    const announcementIcon = document.querySelector('a[href="pengumuman.html"]');
    if (announcementIcon) {
        announcementIcon.classList.add('has-badge');
    }
});
