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

            @if(session('success'))
                <div class="bg-green-100 border border-green-400 text-green-700 px-4 py-2 rounded-full mb-4 text-xs">
                    {{ session('success') }}
                </div>
            @endif

            @if(session('error'))
                <div class="bg-red-100 border border-red-400 text-red-700 px-4 py-2 rounded-full mb-4 text-xs">
                    {{ session('error') }}
                </div>
            @endif

            <form action="{{ route('login') }}" method="POST" class="space-y-4">
                @csrf

                <div>
                    <input type="email" name="email" value="{{ old('email') }}" required
                        class="w-full px-6 py-3.5 rounded-full focus:outline-none focus:ring-2 focus:ring-teal-400 text-gray-700"
                        placeholder="Email">
                    @error('email')
                        <p class="text-red-300 text-xs mt-1 px-4">{{ $message }}</p>
                    @enderror
                </div>

                <div>
                    <input type="password" name="password" required
                        class="w-full px-6 py-3.5 rounded-full focus:outline-none focus:ring-2 focus:ring-teal-400 text-gray-700"
                        placeholder="Password">
                    @error('password')
                        <p class="text-red-300 text-xs mt-1 px-4">{{ $message }}</p>
                    @enderror
                </div>

                <button type="submit"
                    class="w-full bg-white text-teal-700 py-3.5 rounded-full hover:bg-gray-100 transition font-bold text-base shadow-md mt-5">
                    MASUK
                </button>
            </form>

            <p class="text-center mt-5 text-white text-sm">
                Belum punya akun?
                <a href="{{ route('register') }}" class="font-semibold hover:underline">Daftar di sini</a>
            </p>
        </div>
    </div>
</body>
</html>
