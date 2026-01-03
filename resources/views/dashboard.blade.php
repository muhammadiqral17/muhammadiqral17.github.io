<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Dashboard - ACAS</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
</head>
<body class="bg-gray-100 min-h-screen">
    <!-- Navigation -->
    <nav class="bg-white shadow-md">
        <div class="container mx-auto px-4 py-4 flex justify-between items-center">
            <h1 class="text-2xl font-bold text-gray-800">
                <i class="fas fa-chart-line text-blue-600"></i> ACAS Dashboard
            </h1>
            <div class="flex items-center gap-4">
                <span class="text-gray-600">
                    {{ Auth::user()->name }}
                    <span class="px-2 py-1 rounded text-xs font-semibold
                        @if(Auth::user()->role === 'admin') bg-red-100 text-red-800
                        @else bg-green-100 text-green-800
                        @endif">
                        {{ ucfirst(Auth::user()->role) }}
                    </span>
                </span>
                <form action="{{ route('logout') }}" method="POST">
                    @csrf
                    <button type="submit" class="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600">
                        <i class="fas fa-sign-out-alt"></i> Logout
                    </button>
                </form>
            </div>
        </div>
    </nav>

    <!-- Main Content -->
    <div class="container mx-auto px-4 py-8">
        <!-- Welcome Section -->
        <div class="bg-white rounded-lg shadow-md p-6 mb-6">
            <h2 class="text-3xl font-bold text-gray-800 mb-2">
                Welcome back, {{ Auth::user()->name }}! 👋
            </h2>
            <p class="text-gray-600">
                @if(Auth::user()->role === 'admin')
                    You have full access to all system features.
                @else
                    Here's your daily activity overview.
                @endif
            </p>
        </div>

        <!-- Statistics Cards - Admin View -->
        @if(Auth::user()->role === 'admin')
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
            <!-- Card 1 - Total Users -->
            <div class="bg-white rounded-lg shadow-md p-6 border-l-4 border-blue-500">
                <div class="flex items-center justify-between">
                    <div>
                        <p class="text-gray-500 text-sm font-semibold">Total Users</p>
                        <h3 class="text-3xl font-bold text-gray-800">{{ $stats['total_users'] }}</h3>
                    </div>
                    <div class="bg-blue-100 rounded-full p-3">
                        <i class="fas fa-users text-blue-600 text-2xl"></i>
                    </div>
                </div>
            </div>

            <!-- Card 2 - Total Kader -->
            <div class="bg-white rounded-lg shadow-md p-6 border-l-4 border-green-500">
                <div class="flex items-center justify-between">
                    <div>
                        <p class="text-gray-500 text-sm font-semibold">Total Kader</p>
                        <h3 class="text-3xl font-bold text-gray-800">{{ $stats['total_kader'] }}</h3>
                    </div>
                    <div class="bg-green-100 rounded-full p-3">
                        <i class="fas fa-user-nurse text-green-600 text-2xl"></i>
                    </div>
                </div>
            </div>

            <!-- Card 3 - Total Admin -->
            <div class="bg-white rounded-lg shadow-md p-6 border-l-4 border-purple-500">
                <div class="flex items-center justify-between">
                    <div>
                        <p class="text-gray-500 text-sm font-semibold">Total Admin</p>
                        <h3 class="text-3xl font-bold text-gray-800">{{ $stats['total_admin'] }}</h3>
                    </div>
                    <div class="bg-purple-100 rounded-full p-3">
                        <i class="fas fa-user-shield text-purple-600 text-2xl"></i>
                    </div>
                </div>
            </div>

            <!-- Card 4 - Active Sessions -->
            <div class="bg-white rounded-lg shadow-md p-6 border-l-4 border-yellow-500">
                <div class="flex items-center justify-between">
                    <div>
                        <p class="text-gray-500 text-sm font-semibold">Active Sessions</p>
                        <h3 class="text-3xl font-bold text-gray-800">{{ $stats['active_sessions'] }}</h3>
                    </div>
                    <div class="bg-yellow-100 rounded-full p-3">
                        <i class="fas fa-circle text-yellow-600 text-2xl"></i>
                    </div>
                </div>
            </div>
        </div>
        @endif

        <!-- Statistics Cards - Kader View -->
        @if(Auth::user()->role === 'kader')
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
            <!-- Card 1 - My Reports -->
            <div class="bg-white rounded-lg shadow-md p-6 border-l-4 border-blue-500">
                <div class="flex items-center justify-between">
                    <div>
                        <p class="text-gray-500 text-sm font-semibold">My Reports</p>
                        <h3 class="text-3xl font-bold text-gray-800">{{ $stats['my_reports'] }}</h3>
                    </div>
                    <div class="bg-blue-100 rounded-full p-3">
                        <i class="fas fa-file-alt text-blue-600 text-2xl"></i>
                    </div>
                </div>
            </div>

            <!-- Card 2 - Pending Tasks -->
            <div class="bg-white rounded-lg shadow-md p-6 border-l-4 border-yellow-500">
                <div class="flex items-center justify-between">
                    <div>
                        <p class="text-gray-500 text-sm font-semibold">Pending Tasks</p>
                        <h3 class="text-3xl font-bold text-gray-800">{{ $stats['pending_tasks'] }}</h3>
                    </div>
                    <div class="bg-yellow-100 rounded-full p-3">
                        <i class="fas fa-clock text-yellow-600 text-2xl"></i>
                    </div>
                </div>
            </div>

            <!-- Card 3 - Completed -->
            <div class="bg-white rounded-lg shadow-md p-6 border-l-4 border-green-500">
                <div class="flex items-center justify-between">
                    <div>
                        <p class="text-gray-500 text-sm font-semibold">Completed</p>
                        <h3 class="text-3xl font-bold text-gray-800">{{ $stats['completed_tasks'] }}</h3>
                    </div>
                    <div class="bg-green-100 rounded-full p-3">
                        <i class="fas fa-check-circle text-green-600 text-2xl"></i>
                    </div>
                </div>
            </div>
        </div>
        @endif

        <!-- Quick Actions & Recent Activity -->
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <!-- Quick Actions -->
            <div class="bg-white rounded-lg shadow-md p-6">
                <h3 class="text-xl font-bold text-gray-800 mb-4">
                    <i class="fas fa-bolt text-yellow-500"></i> Quick Actions
                </h3>
                <div class="space-y-3">
                    @if(Auth::user()->role === 'admin')
                        <a href="{{ route('balitas.index') }}" class="block p-4 bg-blue-50 hover:bg-blue-100 rounded-lg transition">
                            <i class="fas fa-baby text-blue-600"></i> Manage Balita
                        </a>
                        <a href="#" class="block p-4 bg-green-50 hover:bg-green-100 rounded-lg transition">
                            <i class="fas fa-users text-green-600"></i> Manage Users
                        </a>
                        <a href="{{ route('status_gizis.index') }}" class="block p-4 bg-purple-50 hover:bg-purple-100 rounded-lg transition">
                            <i class="fas fa-chart-line text-purple-600"></i> View Reports
                        </a>
                    @else
                        <a href="{{ route('balitas.create') }}" class="block p-4 bg-blue-50 hover:bg-blue-100 rounded-lg transition">
                            <i class="fas fa-plus-circle text-blue-600"></i> Add New Balita
                        </a>
                        <a href="{{ route('status_gizis.create') }}" class="block p-4 bg-green-50 hover:bg-green-100 rounded-lg transition">
                            <i class="fas fa-clipboard-check text-green-600"></i> Record Status Gizi
                        </a>
                        <a href="{{ route('riwayat_kesehatans.create') }}" class="block p-4 bg-purple-50 hover:bg-purple-100 rounded-lg transition">
                            <i class="fas fa-notes-medical text-purple-600"></i> Add Health Record
                        </a>
                    @endif
                </div>
            </div>

            <!-- Recent Activity -->
            <div class="bg-white rounded-lg shadow-md p-6">
                <h3 class="text-xl font-bold text-gray-800 mb-4">
                    <i class="fas fa-history text-gray-600"></i> Recent Activity
                </h3>
                <div class="space-y-4">
                    <div class="flex items-start gap-3 pb-3 border-b">
                        <div class="bg-blue-100 rounded-full p-2">
                            <i class="fas fa-user text-blue-600"></i>
                        </div>
                        <div>
                            <p class="text-gray-800 font-semibold">{{ Auth::user()->name }} logged in</p>
                            <p class="text-gray-500 text-sm">Just now</p>
                        </div>
                    </div>
                    <div class="flex items-start gap-3 pb-3 border-b">
                        <div class="bg-green-100 rounded-full p-2">
                            <i class="fas fa-check text-green-600"></i>
                        </div>
                        <div>
                            <p class="text-gray-800 font-semibold">Task completed</p>
                            <p class="text-gray-500 text-sm">2 hours ago</p>
                        </div>
                    </div>
                    <div class="flex items-start gap-3">
                        <div class="bg-purple-100 rounded-full p-2">
                            <i class="fas fa-file text-purple-600"></i>
                        </div>
                        <div>
                            <p class="text-gray-800 font-semibold">Report generated</p>
                            <p class="text-gray-500 text-sm">5 hours ago</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <!-- Footer -->
    <footer class="bg-white mt-12 py-6 shadow-md">
        <div class="container mx-auto px-4 text-center text-gray-600">
            <p>&copy; 2024 ACAS. All rights reserved.</p>
        </div>
    </footer>
</body>
</html>
