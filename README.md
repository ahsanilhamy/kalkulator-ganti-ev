# Kalkulator ganti mobil ke EV (nolbensin.ev.id)

Kalkulator biaya 5 tahun: mobil lama (BBM) vs mobil listrik atau PHEV. Satu file HTML statis, semua hitungan di browser, tidak ada data yang dikirim ke server.

## Deploy ke Cloudflare Pages
Workers & Pages > Create > Pages > Connect to Git > pilih repo ini.
Framework preset: None. Build command: kosong. Build output directory: `/`.

## Edit kotak rekomendasi
Di `index.html` cari `AFFILIATES`, isi `url` (harus https://) lalu set `SHOW_PLACEHOLDER=false`.
