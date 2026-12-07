<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class CheckRole
{
    /**
     * Handle an incoming request.
     *
     * @param  Closure(Request): (Response)  $next
     */
    public function handle(Request $request, Closure $next, ...$roles): Response
    {
        // 1. Cek apakah user sudah login
        if (!$request->user()) {
            return redirect()->route('login');
        }

        // 2. Cek apakah role user saat ini ada di dalam daftar $roles yang diizinkan
        if (!in_array($request->user()->role, $roles)) {
            // Jika role tidak cocok, lempar kembali ke dashboard dengan pesan error
            return redirect()->route('dashboard')->with('error', 'Akses Ditolak: Anda tidak memiliki izin untuk membuka halaman ini.');
        }

        return $next($request);
    }
}
