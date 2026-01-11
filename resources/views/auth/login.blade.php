<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Login - ACAS</title>
    <script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="min-h-screen overflow-hidden">
    <!-- Background Image Full Screen -->
    <div class="fixed inset-0 w-full h-full">
        <img src="/images/login.png" alt="ACAS" class="w-full h-full object-cover">
    </div>

    <!-- Login Form Overlay (Positioned at Right Side) -->
    <div class="relative z-10 min-h-screen flex items-center justify-end pr-8 md:pr-16 lg:pr-20 pt-20">
        <div class="bg-teal-700 rounded-3xl shadow-2xl w-full max-w-md p-7">
            <h2 class="text-3xl font-bold text-white text-center mb-6 tracking-wider">LOGIN</h2>

            <!-- Alert Success -->
            <div id="alertSuccess" class="hidden bg-green-100 border border-green-400 text-green-700 px-4 py-2 rounded-full mb-4 text-xs"></div>

            <!-- Alert Error -->
            <div id="alertError" class="hidden bg-red-100 border border-red-400 text-red-700 px-4 py-2 rounded-full mb-4 text-xs"></div>

            <form id="loginForm" class="space-y-4">
                <div>
                    <input type="email" id="email" required
                        class="w-full px-6 py-3.5 rounded-full focus:outline-none focus:ring-2 focus:ring-teal-400 text-gray-700"
                        placeholder="Email">
                </div>

                <div>
                    <input type="password" id="password" required
                        class="w-full px-6 py-3.5 rounded-full focus:outline-none focus:ring-2 focus:ring-teal-400 text-gray-700"
                        placeholder="Password">
                </div>

                <button type="submit"
                    class="w-full bg-white text-teal-700 py-3.5 rounded-full hover:bg-gray-100 transition font-bold text-base shadow-md mt-5">
                    MASUK
                </button>
            </form>

            <p class="text-center mt-5 text-white text-sm">
                Belum punya akun?
                <a href="/register" class="font-semibold hover:underline">Daftar di sini</a>
            </p>
        </div>
    </div>

    <script>
        // ============================================
        // ROLE-BASED ACCESS CONTROL SYSTEM
        // ============================================

        // Konfigurasi akses halaman berdasarkan role
        const pageAccess = {
            '/dashboard': ['admin', 'kader'],
            '/balitas': ['admin', 'kader'],
            '/data-ibu': ['admin', 'kader'],
            '/data-ayah': ['admin', 'kader'],
            '/data-keluarga': ['admin', 'kader'],
            '/pengukuran': ['admin', 'kader'],
            '/status-gizi': ['admin', 'kader'],
            '/stunting': ['admin', 'kader'],
            '/riwayat': ['admin', 'kader'],
            '/rekap-data': ['admin'],      // 🔒 Hanya Admin
            '/petugas': ['admin'],         // 🔒 Hanya Admin
            '/data-posyandu': ['admin'],   // 🔒 Hanya Admin
            '/data-desa': ['admin']        // 🔒 Hanya Admin
        };

        // Simpan konfigurasi ke localStorage agar bisa diakses halaman lain
        localStorage.setItem('pageAccess', JSON.stringify(pageAccess));

        // Data dummy users
        const dummyUsers = [
            { email: 'kader@acas.com', password: 'password123', name: 'Ahmad Kader', role: 'kader' },
            { email: 'admin@acas.com', password: 'password123', name: 'Siti Admin', role: 'admin' },
            { email: 'budi@acas.com', password: 'password123', name: 'Budi Setiawan', role: 'kader' },
        ];

        // Inisialisasi localStorage dengan dummy users jika belum ada
        if (!localStorage.getItem('users')) {
            localStorage.setItem('users', JSON.stringify(dummyUsers));
            console.log('✅ Data dummy berhasil diinisialisasi');
        }

        // Handle form submit
        document.getElementById('loginForm').addEventListener('submit', function(e) {
            e.preventDefault();

            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;

            // Reset messages
            document.getElementById('alertError').classList.add('hidden');
            document.getElementById('alertSuccess').classList.add('hidden');

            // Get users from localStorage
            const users = JSON.parse(localStorage.getItem('users') || '[]');
            console.log('📋 Total users tersimpan:', users.length);

            // Find user
            const user = users.find(u => u.email === email && u.password === password);

            if (user) {
                // Save current user to localStorage
                localStorage.setItem('currentUser', JSON.stringify(user));
                console.log('✅ Login berhasil:', user);

                // Kapitalisasi role untuk tampilan
                const roleCapitalized = user.role.charAt(0).toUpperCase() + user.role.slice(1);

                // Show success message dengan format "Selamat Datang [Role], [Nama]"
                const alertSuccess = document.getElementById('alertSuccess');
                alertSuccess.textContent = `Selamat Datang ${roleCapitalized}, ${user.name}`;
                alertSuccess.classList.remove('hidden');

                // Untuk testing, tampilkan data user di console
                console.log('👤 User yang login:', {
                    nama: user.name,
                    email: user.email,
                    role: user.role
                });

                // Redirect ke /balitas setelah 1.5 detik
                setTimeout(() => {
                    window.location.href = '/balitas';
                }, 1500);

            } else {
                console.log('❌ Login gagal untuk email:', email);
                const alertError = document.getElementById('alertError');
                alertError.textContent = 'Email atau password salah!';
                alertError.classList.remove('hidden');
            }
        });

        // Log info saat halaman dimuat
        console.log('🚀 Halaman Login dimuat');
        console.log('📦 localStorage users:', localStorage.getItem('users'));
        console.log('👤 Current user:', localStorage.getItem('currentUser'));
    </script>
</body>
</html>
