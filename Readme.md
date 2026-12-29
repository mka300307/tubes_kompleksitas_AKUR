# ANALISIS PERBANDINGAN ALGORITMA INSERTION SORT DAN MERGE SORT DALAM PENGURUTAN PENJUALAN VIDEO GAME BERDASARKAN GLOBAL SALES

## 1. Deskripsi Proyek

Proyek ini dibuat untuk menganalisis dan membandingkan performa dua algoritma pengurutan, yaitu *Insertion Sort* dan *Merge Sort*, dalam mengurutkan data penjualan video game berdasarkan nilai Global_Sales.

Data yang digunakan berasal dari dataset *Video Game Sales* dari Kaggle. Aplikasi dikembangkan menggunakan HTML, CSS, dan JavaScript dengan menerapkan konsep *Strategy Pattern*, sehingga pengguna dapat memilih algoritma pengurutan yang ingin digunakan.

Pengujian dilakukan dengan beberapa ukuran data dan kondisi input untuk mengetahui perbedaan waktu eksekusi serta jumlah perbandingan dari masing-masing algoritma.

## 2. Identitas Kelompok

| No. | Nama Anggota |
|---|---|
| 1 | Muhammad Khaisar Attaullah |
| 2 | Ukkasyah Aun Arsyad |
| 3 | Ray Wishnu Widiana |
| 4 | Tazakka Abdan Syakura Putra Al Fath |

## 3. Studi Kasus

### Latar Belakang

Dalam industri video game, data penjualan dapat digunakan untuk mengetahui game dengan performa penjualan tertinggi. Data tersebut dapat membantu pengembang, penerbit, maupun analis dalam memahami tren pasar dan menentukan strategi bisnis.

Salah satu cara untuk menganalisis data tersebut adalah dengan mengurutkan video game berdasarkan jumlah penjualan global (Global_Sales).

Pada proyek ini, dibuat aplikasi sederhana untuk mengurutkan data penjualan video game menggunakan dua algoritma, yaitu Insertion Sort dan Merge Sort. Pengguna dapat memilih algoritma yang akan digunakan dan melihat hasil pengurutan serta performanya.

### Tujuan

1. Mengimplementasikan algoritma Insertion Sort secara iteratif.
2. Mengimplementasikan algoritma Merge Sort secara rekursif.
3. Menerapkan Strategy Pattern agar algoritma dapat ditukar tanpa mengubah kode utama aplikasi.
4. Mengukur waktu eksekusi dan jumlah perbandingan algoritma.
5. Membandingkan performa algoritma pada berbagai ukuran dan kondisi data.
6. Menentukan kondisi ketika Insertion Sort lebih menguntungkan dibandingkan Merge Sort.

## 4. Dataset

Dataset yang digunakan adalah *Video Game Sales*, yang diperoleh dari Kaggle.

- Sumber: https://www.kaggle.com/datasets/gregorut/videogamesales
- Format: CSV
- Nama file: vgsales.csv

### Atribut Dataset

| Atribut | Keterangan |
|---|---|
| Name | Nama video game |
| Platform | Platform tempat game dirilis |
| Year | Tahun perilisan game |
| Genre | Genre atau jenis permainan |
| Publisher | Perusahaan penerbit game |
| Global_Sales | Total penjualan global dalam jutaan unit |
| NA_Sales | Penjualan di Amerika Utara |
| EU_Sales | Penjualan di Eropa |
| JP_Sales | Penjualan di Jepang |
| Other_Sales | Penjualan di wilayah lainnya |

Atribut utama yang digunakan dalam proses pengurutan adalah Global_Sales. Pengurutan dilakukan secara *descending*, sehingga video game dengan nilai penjualan global tertinggi berada di urutan pertama.

## 5. Algoritma yang Digunakan

### 5.1 Insertion Sort (Iteratif)

Insertion Sort merupakan algoritma pengurutan yang bekerja dengan mengambil satu elemen dan menempatkannya pada posisi yang tepat di antara elemen-elemen sebelumnya.

Pada proyek ini, Insertion Sort diimplementasikan menggunakan perulangan atau iterasi, bukan rekursi.

*Cara kerja:*

1. Mengambil elemen mulai dari indeks kedua.
2. Membandingkan elemen tersebut dengan elemen sebelumnya.
3. Menggeser elemen yang memiliki nilai Global_Sales lebih kecil ke posisi berikutnya.
4. Menempatkan elemen pada posisi yang sesuai.
5. Mengulangi proses hingga seluruh data terurut secara descending.

*Kompleksitas waktu:*

| Kondisi | Kompleksitas |
|---|---|
| Best Case | O(n) |
| Average Case | O(n²) |
| Worst Case | O(n²) |

Kompleksitas ruang: O(1).

Insertion Sort memiliki keunggulan ketika data berukuran kecil atau hampir terurut karena jumlah pergeseran elemen yang diperlukan relatif sedikit.

### 5.2 Merge Sort (Rekursif)

Merge Sort merupakan algoritma pengurutan yang menggunakan pendekatan Divide and Conquer. Algoritma ini membagi data menjadi beberapa bagian kecil, mengurutkan setiap bagian, kemudian menggabungkannya kembali.

Pada proyek ini, Merge Sort diimplementasikan menggunakan fungsi rekursif.

*Cara kerja:*

1. Membagi kumpulan data menjadi dua bagian.
2. Membagi kembali setiap bagian hingga hanya tersisa satu elemen.
3. Mengurutkan dan menggabungkan dua bagian data.
4. Melanjutkan proses penggabungan hingga seluruh data terurut secara descending.

*Kompleksitas waktu:*

| Kondisi | Kompleksitas |
|---|---|
| Best Case | O(n log n) |
| Average Case | O(n log n) |
| Worst Case | O(n log n) |

Kompleksitas ruang: O(n).

Merge Sort lebih stabil dalam hal kompleksitas waktu untuk data berukuran besar karena performanya tidak berubah secara drastis berdasarkan kondisi awal data.

## 6. Penerapan Strategy Pattern

Strategy Pattern merupakan salah satu design pattern yang memungkinkan beberapa algoritma memiliki kontrak atau interface yang sama, sehingga implementasinya dapat ditukar tanpa harus mengubah kode utama yang menggunakannya.

Dalam proyek ini, Strategy Pattern digunakan untuk memisahkan implementasi Insertion Sort dan Merge Sort.

### Struktur Implementasi

| Komponen | Tanggung Jawab |
|---|---|
| SortStrategy | Kontrak umum untuk algoritma pengurutan |
| InsertionSort | Implementasi algoritma Insertion Sort |
| MergeSort | Implementasi algoritma Merge Sort |
| SortContext | Mengatur algoritma yang sedang digunakan |
| index.html | Menampilkan antarmuka aplikasi |
| benchmark.js | Mengatur pengujian performa algoritma |

### Alur Strategy Pattern

1. Pengguna memilih algoritma melalui antarmuka aplikasi.
2. Aplikasi menerima pilihan algoritma.
3. SortContext menggunakan strategi yang dipilih.
4. Algoritma melakukan pengurutan berdasarkan Global_Sales.
5. Hasil pengurutan ditampilkan pada aplikasi.

Dengan pendekatan ini, penambahan algoritma baru dapat dilakukan tanpa mengubah keseluruhan kode utama aplikasi.

## 7. Teknologi yang Digunakan

| Teknologi | Kegunaan |
|---|---|
| HTML | Membuat struktur antarmuka aplikasi |
| CSS | Mengatur tampilan aplikasi |
| JavaScript | Mengimplementasikan algoritma dan logika aplikasi |
| Chart.js | Menampilkan grafik perbandingan performa |
| CSV | Menyimpan dataset video game |
| VS Code | Editor untuk pengembangan aplikasi |

## 8. Struktur Folder Proyek

Struktur folder yang disarankan:

text
VideoGameSorting/
│
├── index.html
├── style.css
│
├── js/
│   ├── algoritma.js
│   ├── strategy.js
│   └── benchmark.js
│
├── dataset/
│   └── vgsales.csv
│
├── assets/
│
└── README.md


Keterangan:

- index.html: halaman utama aplikasi.
- style.css: pengaturan tampilan aplikasi.
- algoritma.js: implementasi Insertion Sort dan Merge Sort.
- strategy.js: penerapan Strategy Pattern.
- benchmark.js: pengujian dan pengukuran performa algoritma.
- vgsales.csv: dataset video game dari Kaggle.
- README.md: dokumentasi proyek.

Catatan: sesuaikan struktur ini dengan nama dan lokasi file yang benar-benar digunakan dalam proyek.

## 9. Cara Menjalankan Aplikasi

### Persyaratan

- Browser seperti Google Chrome atau Microsoft Edge.
- Visual Studio Code.
- Dataset vgsales.csv.

### Langkah Menjalankan

1. Download dataset Video Game Sales dari Kaggle.
2. Ekstrak dataset dan letakkan file vgsales.csv ke dalam folder dataset.
3. Buka folder proyek menggunakan Visual Studio Code.
4. Jalankan file index.html menggunakan Live Server.
5. Pilih algoritma pengurutan yang ingin digunakan.
6. Jalankan proses pengurutan.
7. Amati hasil pengurutan dan informasi performa algoritma.

## 10. Pengujian dan Benchmark

Pengujian dilakukan untuk mengetahui performa Insertion Sort dan Merge Sort berdasarkan ukuran serta kondisi awal data.

### 10.1 Ukuran Data

Pengujian menggunakan minimal enam ukuran data:

| No. | Jumlah Data (n) |
|---|---:|
| 1 | 100 |
| 2 | 200 |
| 3 | 400 |
| 4 | 600 |
| 5 | 800 |
| 6 | 1000 |

Data pengujian diambil dari dataset asli. Apabila jumlah data tidak mencukupi, data dapat diduplikasi untuk memenuhi ukuran pengujian.

### 10.2 Skenario Pengujian

Terdapat tiga skenario pengujian:

*A. Nearly Sorted (Hampir Terurut)*

Data awal sudah diurutkan secara descending berdasarkan Global_Sales. Setelah itu, beberapa data baru ditambahkan atau disisipkan sehingga urutannya sedikit berubah.

Skenario ini menggambarkan kondisi ketika sistem menerima data penjualan baru dan perlu melakukan pengurutan kembali.

*B. Random (Acak)*

Data disusun dalam urutan acak sebelum dilakukan pengurutan.

Skenario ini digunakan untuk mengamati performa rata-rata algoritma pada data yang tidak memiliki pola urutan tertentu.

*C. Reverse Sorted (Terbalik)*

Data disusun secara ascending berdasarkan Global_Sales, kemudian diurutkan kembali secara descending.

Skenario ini digunakan untuk menguji kondisi terburuk Insertion Sort karena sebagian besar elemen perlu dipindahkan.

### 10.3 Parameter Pengujian

Parameter yang diamati:

- Jumlah data yang diurutkan.
- Waktu eksekusi dalam milidetik.
- Jumlah perbandingan elemen.
- Kondisi awal data.
- Algoritma yang digunakan.

Agar hasil lebih konsisten, setiap algoritma diuji menggunakan salinan data awal yang sama. Pengujian sebaiknya dilakukan beberapa kali dan menggunakan nilai rata-rata waktu eksekusi.

### 10.4 Tabel Hasil Pengujian

Isi tabel berikut berdasarkan hasil pengujian aplikasi yang sebenarnya.

*Skenario Nearly Sorted*

| Jumlah Data | Insertion Sort (ms) | Merge Sort (ms) |
|---:|---:|---:|
| 100 | 0.0000 | 0.0800 |
| 200 | 0.0000 | 0.0600 |
| 400 | 0.0000 | 0.0800 |
| 600 | 0.0600 | 0.1000 |
| 800 | 0.0200 | 0.1200 |
| 1000 | 0.0200 | 0.2000 |

*Skenario Random*

| Jumlah Data | Insertion Sort (ms) | Merge Sort (ms) |
|---:|---:|---:|
| 100 | 0.0200 | 0.0200 |
| 200 | 0.2600 | 0.0400 |
| 400 | 0.6800 | 0.0800 |
| 600 | 1.3000 | 0.1200 |
| 800 | 2.1000 | 0.2000 |
| 1000 | 3.2800 | 0.2200 |

*Skenario Reverse Sorted*

| Jumlah Data | Insertion Sort (ms) | Merge Sort (ms) |
|---:|---:|---:|
| 100 | 0.1000 | 0.0000 |
| 200 | 0.3400 | 0.0600 |
| 400 | 1.0600 | 0.0600 |
| 600 | 2.4200 | 0.0800 |
| 800 | 4.5400 | 0.1600 |
| 1000 | 6.6600 | 0.1800 |

## 11. Grafik Perbandingan Running Time

Grafik digunakan untuk memperlihatkan hubungan antara ukuran data dan waktu eksekusi kedua algoritma.

Grafik dibuat berdasarkan tiga skenario pengujian:

1. Grafik Nearly Sorted.
2. Grafik Random.
3. Grafik Reverse Sorted.

Sumbu X menunjukkan jumlah data, sedangkan sumbu Y menunjukkan waktu eksekusi dalam milidetik.

*Hasil Grafik Nearly Sorted*

![Grafik Nearly Sorted](docsGraphic/docs/NearlySort.PNG)

*Hasil Grafik Random*

![Grafik Random](docsGraphic/docs/Random.PNG)

*Hasil Grafik Reverse Sorted*

![Grafik Reverse Sorted](docsGraphic/docs/ReverseSort.PNG)

Ganti gambar di atas dengan grafik hasil pengujian aplikasi.

## 12. Analisis Kompleksitas Algoritma

| Aspek | Insertion Sort | Merge Sort |
|---|---|---|
| Metode | Iteratif | Rekursif |
| Best Case | O(n) | O(n log n) |
| Average Case | O(n²) | O(n log n) |
| Worst Case | O(n²) | O(n log n) |
| Kompleksitas Ruang | O(1) | O(n) |
| Cocok untuk | Data kecil dan hampir terurut | Data besar dan pengurutan dari awal |

### Analisis

Insertion Sort memiliki keunggulan pada data yang sudah hampir terurut karena hanya membutuhkan sedikit pergeseran elemen. Namun, ketika data berukuran besar dan memiliki urutan yang acak atau terbalik, jumlah perbandingan dan pergeseran dapat meningkat secara signifikan.

Sebaliknya, Merge Sort memiliki kompleksitas waktu O(n log n) pada berbagai kondisi data. Hal tersebut membuat Merge Sort lebih sesuai untuk pengurutan data berukuran besar dari awal.

## 13. Mini Architecture Decision Record (ADR)

### ADR-001: Pemilihan Algoritma Pengurutan Berdasarkan Kondisi Data

*Status:* Diterima

*Konteks*

Aplikasi membutuhkan mekanisme pengurutan data penjualan video game berdasarkan Global_Sales. Data dapat bertambah seiring waktu, sehingga proses pengurutan dapat dilakukan terhadap data baru maupun seluruh data yang tersedia.

*Keputusan*

Menggunakan dua algoritma, yaitu Insertion Sort dan Merge Sort, dengan penerapan Strategy Pattern agar pengguna dapat memilih algoritma sesuai kebutuhan.

*Alasan Pemilihan*

Insertion Sort lebih menguntungkan ketika:

- Jumlah data relatif kecil.
- Data sudah hampir terurut.
- Sistem hanya menerima sedikit data baru.
- Pengurutan ulang dilakukan pada data yang mengalami perubahan kecil.

Merge Sort lebih menguntungkan ketika:

- Jumlah data relatif besar.
- Data memiliki urutan acak.
- Seluruh data perlu diurutkan kembali dari awal.
- Dibutuhkan kompleksitas waktu yang lebih konsisten.

*Konsekuensi*

Penggunaan dua algoritma membuat aplikasi lebih fleksibel. Namun, aplikasi perlu menyediakan mekanisme pemilihan strategi dan pengujian performa untuk menentukan algoritma yang lebih sesuai berdasarkan kondisi data.

## 14. Kesimpulan

Berdasarkan implementasi dan pengujian yang dilakukan, proyek ini bertujuan membandingkan algoritma Insertion Sort dan Merge Sort dalam mengurutkan data penjualan video game berdasarkan Global_Sales.

Insertion Sort memiliki keunggulan pada data berukuran kecil atau hampir terurut, sedangkan Merge Sort lebih sesuai untuk pengurutan data berukuran besar karena memiliki kompleksitas waktu O(n log n).

Penerapan Strategy Pattern memungkinkan kedua algoritma digunakan secara bergantian tanpa mengubah kode utama aplikasi. Dengan demikian, pemilihan algoritma dapat disesuaikan dengan kondisi data dan kebutuhan pengurutan.

## 15. Referensi

1. Kaggle. (n.d.). Video Game Sales. https://www.kaggle.com/datasets/gregorut/videogamesales
2. Cormen, T. H., Leiserson, C. E., Rivest, R. L., & Stein, C. (2009). Introduction to Algorithms (3rd ed.). MIT Press.
3. Sedgewick, R., & Wayne, K. (2011). Algorithms (4th ed.). Addison-Wesley.
4. Refactoring Guru. (n.d.). Strategy Design Pattern. https://refactoring.guru/design-patterns/strategy
5. MDN Web Docs. (n.d.). JavaScript. https://developer.mozilla.org/en-US/docs/Web/JavaScript

## 16. Lisensi

Proyek ini dibuat untuk memenuhi tugas mata kuliah yang berkaitan dengan analisis algoritma dan penerapan design pattern.

Dataset yang digunakan berasal dari Kaggle dan mengikuti ketentuan penggunaan yang berlaku pada sumber dataset tersebut.
