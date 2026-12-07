<!DOCTYPE html>
<html lang="id">

<head>
    <meta charset="UTF-8">
    <title>Laporan Skrining - {{ $screening->patient->name }}</title>
    <style>
        @page {
            margin: 30px 40px;
        }

        body {
            font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;
            font-size: 11px;
            color: #333;
            line-height: 1.4;
        }

        .header {
            text-align: center;
            border-bottom: 2px solid #2563eb;
            padding-bottom: 8px;
            margin-bottom: 15px;
        }

        .header h1 {
            margin: 0;
            color: #1e3a8a;
            font-size: 20px;
            text-transform: uppercase;
            letter-spacing: 1px;
        }

        .header p {
            margin: 4px 0 0 0;
            color: #64748b;
            font-size: 11px;
        }

        .section-title {
            background-color: #f1f5f9;
            padding: 6px 8px;
            font-weight: bold;
            border-left: 4px solid #2563eb;
            margin-top: 15px;
            margin-bottom: 8px;
            font-size: 12px;
        }

        table {
            width: 100%;
            border-collapse: collapse;
            margin-bottom: 10px;
        }

        th,
        td {
            padding: 6px 5px;
            text-align: left;
            vertical-align: middle;
        }

        .info-table th {
            width: 25%;
            color: #64748b;
            font-weight: normal;
        }

        .info-table td {
            width: 25%;
            font-weight: bold;
        }

        .full-table th {
            width: 30%;
        }

        .full-table td {
            width: 70%;
        }

        .images-container {
            width: 100%;
            text-align: center;
            margin-top: 40px;
        }

        .image-box {
            display: inline-block;
            width: 48%;
            text-align: center;
        }

        .image-box img {
            max-width: 100%;
            height: 160px;
            object-fit: contain;
            border: 1px solid #cbd5e1;
            border-radius: 4px;
            padding: 4px;
            background-color: #f8fafc;
        }

        .badge-container {
            display: inline-block;
            vertical-align: middle;
            margin-left: 4px;
        }

        .badge {
            display: inline-block;
            padding: 4px 8px 3px 8px;
            /* Tweak padding agar teks secara visual ada di tengah kotak */
            border-radius: 3px;
            font-weight: bold;
            font-size: 10px;
            color: white;
            text-transform: uppercase;
            line-height: 1.2;
            vertical-align: middle;
        }

        .badge-pending {
            background-color: #f59e0b;
        }

        .badge-approved {
            background-color: #10b981;
        }

        .badge-corrected {
            background-color: #f59e0b;
        }

        .badge-rejected {
            background-color: #ef4444;
        }

        .signature-container {
            width: 100%;
            margin-top: 25px;
        }

        .signature-box {
            float: right;
            width: 220px;
            text-align: center;
        }

        .signature-line {
            border-bottom: 1px solid #333;
            margin-top: 50px;
            margin-bottom: 5px;
        }

        .footer {
            position: fixed;
            bottom: 30px;
            width: 100%;
            text-align: center;
            font-size: 9px;
            color: #94a3b8;
            border-top: 1px solid #e2e8f0;
            padding-top: 8px;
        }
    </style>
</head>

<body>

    <div class="header">
        <h1>RetinaScan AI - Klinik Mata Utama</h1>
        <p>Laporan Hasil Skrining Citra Fundus Berbasis Artificial Intelligence</p>
        <p>Tanggal Cetak: {{ \Carbon\Carbon::now('Asia/Makassar')->translatedFormat('d F Y H:i') }} WITA</p>
    </div>

    <div class="section-title">1. Informasi Pasien & Dokter</div>
    <table class="info-table">
        <tr>
            <th>Nama Pasien</th>
            <td>: {{ $screening->patient->name }}</td>
            <th>Dokter Pemeriksa</th>
            <td>: {{ $screening->doctor->name }}</td>
        </tr>
        <tr>
            <th>NIK Pasien</th>
            <td>: {{ $screening->patient->nik }}</td>
            <th>Tanggal Skrining</th>
            <td>: {{ $screening->created_at->translatedFormat('d F Y') }}</td>
        </tr>
        <tr>
            <th>Jenis Kelamin</th>
            <td>: {{ $screening->patient->gender == 'L' ? 'Laki-laki' : 'Perempuan' }}</td>
            <th>ID Skrining</th>
            <td>: #RS-{{ str_pad($screening->id, 5, '0', STR_PAD_LEFT) }}</td>
        </tr>
    </table>

    <div class="section-title">2. Hasil Analisis AI (MobileNetV2 + Grad-CAM)</div>
    <table class="info-table full-table">
        <tr>
            <th>Prediksi Sistem AI</th>
            <td style="font-size: 13px; color: #1e3a8a; text-transform: uppercase; font-weight: bold;">:
                {{ str_replace('_', ' ', $screening->ai_prediction) }}
            </td>
        </tr>
        <tr>
            <th>Tingkat Kepercayaan (Confidence)</th>
            <td>: {{ number_format((float) $screening->confidence_score, 2) }}%</td>
        </tr>
    </table>

    <div class="images-container">
        <div class="image-box">
            <p style="font-weight: bold; margin-bottom: 4px; font-size: 11px;">Citra Asli</p>
            <img src="{{ $originalImageBase64 }}" alt="Original Image">
        </div>
        <div class="image-box">
            <p style="font-weight: bold; margin-bottom: 4px; font-size: 11px;">Heatmap Grad-CAM</p>
            <img src="{{ $screening->gradcam_image_base64 }}" alt="Grad-CAM Image">
        </div>
    </div>

    <div class="section-title">3. Validasi & Keputusan Klinis Dokter</div>
    <table class="info-table full-table">
        <tr>
            <th>Status Validasi AI</th>
            <td style="vertical-align: middle;">
                <span style="vertical-align: middle;">:</span>
                <div class="badge-container">
                    @if ($screening->doctor_validation == 'pending')
                        <span class="badge badge-pending">Menunggu Validasi</span>
                    @elseif($screening->doctor_validation == 'approved')
                        <span class="badge badge-approved">Sesuai dengan Prediksi AI</span>
                    @elseif($screening->doctor_validation == 'corrected')
                        <span class="badge badge-corrected">Dikoreksi Dokter</span>
                    @else
                        <span class="badge badge-rejected">Gambar Tidak Valid</span>
                    @endif
                </div>
            </td>
        </tr>
        @if ($screening->doctor_validation == 'corrected')
            <tr>
                <th>Diagnosa Sebenarnya</th>
                <td style="color: #ea580c; text-transform: uppercase; font-weight: bold;">:
                    {{ str_replace('_', ' ', $screening->corrected_label) }}</td>
            </tr>
        @endif
        <tr>
            <th>Catatan Tambahan / Resep</th>
            <td style="font-weight: normal; font-style: italic;">:
                {{ $screening->doctor_notes ?: 'Tidak ada catatan khusus yang ditambahkan.' }}</td>
        </tr>
    </table>

    <div class="signature-container">
        <div class="signature-box">
            <p style="margin: 0;">Mataram, {{ \Carbon\Carbon::now()->translatedFormat('d F Y') }}</p>
            <p style="margin: 0;">Dokter Penanggung Jawab,</p>
            <div class="signature-line"></div>
            <p style="font-weight: bold; margin: 0; text-transform: uppercase;">{{ $screening->doctor->name }}</p>
            <p style="font-size: 10px; margin: 0; color: #64748b;">SIP: 123.456.789 / 2025</p>
        </div>
    </div>

    <div class="footer">
        Dokumen rekam medis ini dicetak melalui <strong>Sistem RetinaScan AI</strong>. <br>
        <span style="font-style: italic;">Prediksi AI bersifat pendukung keputusan (Clinical Decision Support) dan bukan
            merupakan vonis medis final tanpa validasi tenaga kesehatan profesional.</span>
    </div>

</body>

</html>
