<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use App\Models\User;

class DashboardController extends Controller
{
    /**
     * Show the application dashboard.
     */
    public function index()
    {
        $user = Auth::user();

        // Data statistik untuk dashboard berdasarkan role
        if ($user->role === 'admin') {
            // Statistik untuk Admin (Full Access)
            $stats = [
                'total_users' => User::count(),
                'total_kader' => User::where('role', 'kader')->count(),
                'total_admin' => User::where('role', 'admin')->count(),
                'active_sessions' => User::whereNotNull('last_login_at')->count(),
            ];
        } else {
            // Statistik untuk Kader (Limited Access)
            $stats = [
                'total_users' => 0, // Kader tidak perlu tahu total user
                'my_reports' => 0, // Jumlah laporan yang dibuat kader
                'pending_tasks' => 0, // Task yang belum selesai
                'completed_tasks' => 0, // Task yang sudah selesai
            ];
        }

        return view('dashboard', compact('user', 'stats'));
    }
}
