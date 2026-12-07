<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">

<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">

    <!-- TAMBAHKAN BARIS INI: CSRF Token untuk Axios -->
    <meta name="csrf-token" content="{{ csrf_token() }}">

    <meta name="description"
        content="RetinaScan AI - Platform Deteksi Dini Penyakit Mata Berbasis Artificial Intelligence">

    <title inertia>{{ config('app.name', 'RetinaScan AI') }}</title>

    <link rel="icon" type="image/png" href="{{ asset('assets/logo.png') }}">
    <link rel="apple-touch-icon" href="{{ asset('assets/logo.png') }}">

    <meta property="og:image" content="{{ asset('assets/logo.png') }}">
    <meta property="og:title" content="RetinaScan AI">
    <meta property="og:description" content="Platform Deteksi Dini Penyakit Mata Berbasis Artificial Intelligence">

    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link
        href="https://fonts.googleapis.com/css2?family=Google+Sans:ital,opsz,wght@0,17..18,400..700;1,17..18,400..700&display=swap"
        rel="stylesheet">

    @routes
    @viteReactRefresh
    @vite(['resources/js/app.tsx', "resources/js/Pages/{$page['component']}.tsx"])
    @inertiaHead
</head>

<body class="font-sans antialiased">
    @inertia
</body>

</html>
