<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Register - ACAS</title>
    <script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="min-h-screen overflow-hidden">
    <!-- Background Image Full Screen -->
    <div class="fixed inset-0 w-full h-full">
        <img src="/images/register.png" alt="ACAS" class="w-full h-full object-cover">
    </div>

    <!-- Register Form Overlay (Positioned at Right Side) -->
    <div class="relative z-10 min-h-screen flex items-center justify-end pr-8 md:pr-16 lg:pr-20 pt-40">
        <div class="bg-teal-700 rounded-3xl shadow-2xl w-full max-w-md p-7">
            <h2 class="text-3xl font-bold text-white text-center mb-6 tracking-wider">REGISTER</h2>

            <!-- Alert Error -->
            <div id="alertError" class="hidden bg-red-100 border border-red-400 text-red-700 px-4 py-2 rounded-full mb-4 text-xs"></div>

            <!-- Alert Success -->
            <div id="alertSuccess" class="hidden bg-green-100 border border-green-400 text-green-700 px-4 py-2 rounded-full mb-4 text-xs"></div>

            <form id="registerForm" class="space-y-4">
                <div>
                    <input type="text" id="name" required
                        class="w-full px-6 py-3.5 rounded-full focus:outline-none focus:ring-2 focus:ring-teal-400 text-gray-700"
                        placeholder="Nama Lengkap">
                    <p id="nameError" class="text-red-300 text-xs mt-1 px-4 hidden"></p>
                </div>

                <div>
                    <input type="email" id="email" required
                        class="w-full px-6 py-3.5 rounded-full focus:outline-none focus:ring-2 focus:ring-teal-400 text-gray-700"
                        placeholder="Email">
                    <p id="emailError" class="text-red-300 text-xs mt-1 px-4 hidden"></p>
                </div>

                <div>
                    <input type="password" id="password" required
                        class="w-full px-6 py-3.5 rounded-full focus:outline-none focus:ring-2 focus:ring-teal-400 text-gray-700"
                        placeholder="Password">
                    <p id="passwordError" class="text-red-300 text-xs mt-1 px-4 hidden"></p>
                </div>

                <div>
                    <input type="password" id="password_confirmation" required
                        class="w-full px-6 py-3.5 rounded-full focus:outline-none focus:ring-2 focus:ring-teal-400 text-gray-700"
                        placeholder="Konfirmasi Password">
                    <p id="confirmError" class="text-red-300 text-xs mt-1 px-4 hidden"></p>
                </div>

                <div>
                    <select id="role" required
                        class="w-full px-6 py-3.5 rounded-full focus:outline-none focus:ring-2 focus:ring-teal-400 text-gray-700">
                        <option value="">Pilih Role</option>
                        <option value="kader">Kader</option>
                        <option value="admin">Admin</option>
                    </select>
                    <p id="roleError" class="text-red-300 text-xs mt-1 px-4 hidden"></p>
                </div>

                <button type="submit"
                    class="w-full bg-white text-teal-700 py-3.5 rounded-full hover:bg-gray-100 transition font-bold text-base shadow-md mt-5">
                    DAFTAR
                </button>
            </form>

            <p class="text-center mt-5 text-white text-sm">
                Sudah punya akun?
                <a href="/login" class="font-semibold hover:underline">Login di sini</a>
            </p>
        </div>
    </div>

    <script>
        document.getElementById('registerForm').addEventListener('submit', function(e) {
            e.preventDefault();

            // Reset errors
            document.querySelectorAll('[id$="Error"]').forEach(el => el.classList.add('hidden'));
            document.getElementById('alertError').classList.add('hidden');
            document.getElementById('alertSuccess').classList.add('hidden');

            // Get form values
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const password = document.getElementById('password').value;
            const passwordConfirm = document.getElementById('password_confirmation').value;
            const role = document.getElementById('role').value;

            console.log('📝 Data form:', { name, email, role });

            // Validation
            let hasError = false;

            if (name.length < 3) {
                showError('nameError', 'Nama minimal 3 karakter');
                hasError = true;
            }

            if (!isValidEmail(email)) {
                showError('emailError', 'Format email tidak valid');
                hasError = true;
            }

            if (password.length < 8) {
                showError('passwordError', 'Password minimal 8 karakter');
                hasError = true;
            }

            if (password !== passwordConfirm) {
                showError('confirmError', 'Konfirmasi password tidak cocok');
                hasError = true;
            }

            if (!role) {
                showError('roleError', 'Role wajib dipilih');
                hasError = true;
            }

            if (hasError) {
                console.log('❌ Validasi gagal');
                return;
            }

            // Get existing users
            const users = JSON.parse(localStorage.getItem('users') || '[]');
            console.log('📋 Total users sebelum register:', users.length);

            // Check if email already exists
            if (users.some(u => u.email === email)) {
                showError('emailError', 'Email sudah terdaftar');
                console.log('❌ Email sudah terdaftar:', email);
                return;
            }

            // Add new user
            const newUser = { name, email, password, role };
            users.push(newUser);
            localStorage.setItem('users', JSON.stringify(users));
            console.log('✅ User baru berhasil ditambahkan:', newUser);
            console.log('📋 Total users setelah register:', users.length);

            // Show success message
            const alertSuccess = document.getElementById('alertSuccess');
            alertSuccess.textContent = 'Registrasi berhasil! Silakan login dengan akun Anda.';
            alertSuccess.classList.remove('hidden');

            // Reset form
            document.getElementById('registerForm').reset();

            // Tampilkan semua users di console
            console.log('👥 Semua users terdaftar:', users);

            // Redirect ke halaman login setelah 2 detik
            setTimeout(() => {
                window.location.href = '/login';
            }, 2000);
        });

        function showError(id, message) {
            const error = document.getElementById(id);
            error.textContent = message;
            error.classList.remove('hidden');
        }

        function isValidEmail(email) {
            return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
        }

        // Log info saat halaman dimuat
        console.log('🚀 Halaman Register dimuat');
        console.log('📦 localStorage users:', localStorage.getItem('users'));
    </script>
</body>
</html>
