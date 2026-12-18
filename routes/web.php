<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

$projectsData = [
    'sirimby' => [
        'title' => 'Sirimby - Fresh Milk',
        'subtitle' => 'Business & System Process / Odoo ERP Implementation',
        'category' => 'Proyek Implementasi ERP',
        'image' => 'images/sirimby.jpg',
        'imageWidth' => 1024,
        'imageHeight' => 465,
        'overview' => 'Memetakan alur proses bisnis dan operasional harian peternakan susu sapi perah lokal Sirimby di Desa Glempang, serta merancang digitalisasi rantai pasok berbasis Odoo ERP agar pencatatan produksi, stok, dan distribusi terintegrasi dalam satu sistem.',
        'challenge' => 'Sebelumnya, Sirimby mengelola pencatatan produksi harian, stok gudang, dan penjualan secara terpisah menggunakan buku manual dan spreadsheet. Hal ini mengakibatkan ketidaksesuaian stok, keterlambatan rekapitulasi data keuangan, serta inefisiensi seiring meningkatnya skala distribusi.',
        'solution' => 'Saya menyusun struktur alur data dan mengonfigurasi modul operasional Odoo ERP sesuai alur bisnis Sirimby—meliputi pelacakan batch produksi harian, penilaian inventaris otomatis, hingga integrasi Point of Sale (POS) untuk transaksi ritel.',
        'impact' => 'Menyederhanakan operasional harian dan memangkas pekerjaan rekapitulasi manual hingga 40%. Manajemen kini memiliki visibilitas stok secara real-time dan akurasi pemenuhan pesanan meningkat hingga 95%.',
        'tech' => ['Odoo ERP', 'PostgreSQL', 'Python', 'Supply Chain', 'Point of Sale (POS)'],
        'url' => 'https://sirimby.org/',
        'architectureHighlights' => [
            [
                'label' => 'Kondisi Awal (As-Is)',
                'detail' => 'Pencatatan produksi harian, stok gudang, dan transaksi penjualan terpisah di buku manual dan spreadsheet.',
            ],
            [
                'label' => 'Konfigurasi Modul (To-Be)',
                'detail' => 'Integrasi pelacakan batch produksi, penilaian inventaris otomatis, rantai pasok, dan Point of Sale (POS) di Odoo ERP.',
            ],
            [
                'label' => 'Konsolidasi Data',
                'detail' => 'Alur data tunggal di PostgreSQL menyatukan pencatatan produksi hingga laporan keuangan distribusi.',
            ],
        ],
    ],
    'gumbreg' => [
        'title' => 'GumbregQuickBook',
        'subtitle' => 'System Architecture & End-to-End Implementation (AI Chatbot)',
        'category' => 'Proyek Sistem End-to-End',
        'image' => 'images/gumbreg.png',
        'imageWidth' => 1024,
        'imageHeight' => 464,
        'overview' => 'Merancang alur reservasi lapangan tenis, logika validasi pencegahan bentrok jadwal, serta arsitektur sistem dan basis data relasional (MySQL) menggunakan Laravel, dilengkapi asisten percakapan berbasis Google Gemini AI untuk menangani kebutuhan informasi dan pemesanan secara otomatis.',
        'challenge' => 'Klub olahraga lokal sebelumnya mengelola pemesanan lapangan secara manual melalui pesan instan dan buku catatan fisik. Hal ini sering menimbulkan konflik jadwal ganda, keterlambatan konfirmasi, serta tingginya beban admin dalam melayani pertanyaan umum berulang kali.',
        'solution' => 'Saya merancang alur sistem dari tahap analisis kebutuhan dan skema basis data hingga deployment menggunakan Laravel & MySQL, logika validasi jadwal anti-double-booking, manajemen akses (RBAC), serta integrasi Google Gemini AI Chatbot untuk layanan tanya-jawab otomatis.',
        'impact' => 'Menghilangkan konflik jadwal hingga 0%, memangkas beban tanya-jawab admin hingga 60% berkat Google Gemini AI Chatbot, dan meningkatkan efisiensi alur reservasi secara menyeluruh.',
        'tech' => ['Laravel', 'MySQL', 'Google Gemini AI', 'System Workflow', 'Tailwind CSS'],
        'url' => 'https://gumbreg.my.id/',
        'architectureHighlights' => [
            [
                'label' => 'Validasi Jadwal Relasional',
                'detail' => 'Pengecekan ketersediaan slot di MySQL untuk mencegah bentrok jadwal ganda (anti-double-booking) hingga 0%.',
            ],
            [
                'label' => 'Arsitektur & Akses Sistem',
                'detail' => 'Alur reservasi end-to-end berbasis Laravel dengan pemisahan hak akses pengguna & admin (RBAC).',
            ],
            [
                'label' => 'Otomasi Asisten AI',
                'detail' => 'Integrasi Google Gemini AI Chatbot untuk menjawab pertanyaan berulang dan membantu pemesanan otomatis.',
            ],
        ],
    ],
];

$resolveCvUrl = static function (): ?string {
    $cvDir = public_path('cv');
    if (!is_dir($cvDir)) {
        return null;
    }
    $files = glob($cvDir . DIRECTORY_SEPARATOR . '*.pdf');
    if (!$files) {
        return null;
    }
    return '/cv/' . rawurlencode(basename($files[0]));
};

Route::get('/', function () use ($projectsData, $resolveCvUrl) {
    return Inertia::render('Portfolio', [
        'projects' => $projectsData,
        'cvUrl' => $resolveCvUrl(),
    ]);
});

Route::get('/project/{slug}', function ($slug) use ($projectsData) {
    if (!array_key_exists($slug, $projectsData)) {
        return Inertia::render('CaseStudy', [
            'project' => null,
            'nextProject' => null,
        ])->toResponse(request())->setStatusCode(404);
    }

    $keys = array_keys($projectsData);
    $currentIndex = array_search($slug, $keys, true);
    $nextSlug = $keys[($currentIndex + 1) % count($keys)];
    $nextProject = $nextSlug !== $slug
        ? [
            'slug' => $nextSlug,
            'title' => $projectsData[$nextSlug]['title'],
            'category' => $projectsData[$nextSlug]['category'],
        ]
        : null;

    return Inertia::render('CaseStudy', [
        'project' => $projectsData[$slug],
        'nextProject' => $nextProject,
    ]);
});

Route::get('/cv/{filename}', function ($filename) {
    $safeFilename = basename($filename);
    $path = public_path('cv' . DIRECTORY_SEPARATOR . $safeFilename);
    if (!is_file($path)) {
        abort(404);
    }
    return response()->file($path, [
        'Content-Type' => 'application/pdf',
        'Content-Disposition' => 'inline; filename="' . $safeFilename . '"',
    ]);
});
