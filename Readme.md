# MERGE SORT – PENGURUTAN PRODUK E-COMMERCE BERDASARKAN HARGA

## 1. Judul

**Analisis Perbandingan Algoritma Merge Sort Iteratif dan Rekursif dalam Pengurutan Produk E-Commerce Berdasarkan Harga Menggunakan Java**

Project ini bertujuan mengimplementasikan dan membandingkan dua pendekatan algoritma Merge Sort, yaitu Iteratif (Bottom-Up) dan Rekursif (Top-Down), berdasarkan kompleksitas algoritma serta hasil pengukuran running time.

---

## 2. Anggota Kelompok

| No. | NIM | Nama | Kontribusi |
|---  |---  |---   |---         |
| 1   |108082500005 | Muhammad Khaisa Attaullah | Implementasi Merge Sort Rekursif dan analisi kompleksitas |
| 2 | 108082500020 | Ukkasyah Aun Arsyad | Implementasi Merge Sort Iteratif |
| 3 | 108082500015 | Ray Wishnu Widiana | Pengujian running time dan pengolahan data |
| 4 | 108082530006 | Tazakka Abdan Syakura Putra Al Fath | Dokumentasi, grafik, dan penyusunan laporan |

*Sesuaikan jumlah anggota dan kontribusi berdasarkan pembagian kerja sebenarnya.*

---

## 3. Deskripsi Studi Kasus

### Latar Belakang

Dalam sebuah platform e-commerce, terdapat banyak produk dengan harga yang berbeda-beda. Pengguna biasanya membutuhkan fitur pengurutan produk berdasarkan harga, baik dari harga termurah ke termahal maupun sebaliknya, agar lebih mudah menemukan produk yang sesuai dengan kebutuhan dan anggaran.

Untuk mengatasi permasalahan tersebut, dibuat sebuah program menggunakan bahasa pemrograman Java yang menerapkan algoritma Merge Sort untuk mengurutkan produk berdasarkan harga.

### Tujuan

1. Mengimplementasikan algoritma Merge Sort menggunakan pendekatan iteratif dan rekursif.
2. Mengurutkan produk berdasarkan harga dari yang termurah hingga termahal.
3. Membandingkan hasil pengurutan dari kedua pendekatan.
4. Menganalisis kompleksitas waktu dan ruang masing-masing algoritma.
5. Mengukur dan membandingkan running time menggunakan beberapa ukuran input.

### Contoh Data Produk

| Nama Produk | Harga |
|---|---:|
| Laptop | Rp8.500.000 |
| Mouse | Rp150.000 |
| Keyboard | Rp350.000 |
| Monitor | Rp2.200.000 |
| Headset | Rp450.000 |
| Webcam | Rp275.000 |

Hasil pengurutan berdasarkan harga:

| Urutan | Nama Produk | Harga |
|---|---|---:|
| 1 | Mouse | Rp150.000 |
| 2 | Webcam | Rp275.000 |
| 3 | Keyboard | Rp350.000 |
| 4 | Headset | Rp450.000 |
| 5 | Monitor | Rp2.200.000 |
| 6 | Laptop | Rp8.500.000 |

---

## 4. Deskripsi Dua Algoritma

### A. Merge Sort Rekursif (Top-Down)

Merge Sort Rekursif merupakan pendekatan pengurutan yang menggunakan teknik Divide and Conquer dengan membagi array menjadi dua bagian secara berulang melalui pemanggilan fungsi rekursif.

**Cara kerja:**

1. Membagi array menjadi dua bagian.
2. Melakukan pemanggilan fungsi rekursif pada bagian kiri dan kanan.
3. Mengulangi proses pembagian hingga setiap bagian hanya memiliki satu elemen.
4. Menggabungkan kembali elemen berdasarkan urutan harga.
5. Menghasilkan array produk yang telah terurut.

**Persamaan rekurensi:**

T(n) = 2T(n/2) + O(n)

**Kompleksitas waktu:**

O(n log n)

### B. Merge Sort Iteratif (Bottom-Up)

Merge Sort Iteratif merupakan pendekatan pengurutan yang menggunakan perulangan untuk menggabungkan subarray secara bertahap tanpa pemanggilan fungsi rekursif.

**Cara kerja:**

1. Memulai proses dengan subarray berukuran satu elemen.
2. Menggabungkan dua subarray menjadi satu bagian terurut.
3. Meningkatkan ukuran subarray secara bertahap menjadi 2, 4, 8, dan seterusnya.
4. Mengulangi proses hingga seluruh array berhasil digabungkan.
5. Menghasilkan array produk yang telah terurut.

**Jumlah tahapan:**

k = ceil(log₂ n)

**Kompleksitas waktu:**

O(n log n)

### Perbandingan Algoritma

| Aspek | Rekursif | Iteratif |
|---|---|---|
| Pendekatan | Top-Down | Bottom-Up |
| Teknik | Divide and Conquer | Iterative Merging |
| Pembagian data | Rekursif | Perulangan |
| Pemanggilan fungsi | Ada | Tidak ada |
| Kompleksitas waktu | O(n log n) | O(n log n) |
| Memori tambahan | O(n) + stack O(log n) | O(n) |

Kedua algoritma menggunakan proses merge yang sama untuk memastikan pengurutan dilakukan berdasarkan harga produk secara ascending.

---

## 5. Cara Menjalankan Program

### Persyaratan

- Java Development Kit (JDK) versi 8 atau lebih baru.
- IDE seperti IntelliJ IDEA, NetBeans, atau Visual Studio Code.
- Terminal atau Command Prompt.

### Langkah Menjalankan

**1. Clone repository**

```bash
git clone https://github.com/USERNAME/MergeSort-ECommerce.git
```

**2. Masuk ke folder project**

```bash
cd MergeSort-ECommerce
```

**3. Compile program**

```bash
javac -d out src/Main.java
```

**4. Jalankan program**

```bash
java -cp out Main
```

### Proses Program

Program akan menjalankan beberapa proses:

1. Membuat data produk e-commerce.
2. Mengurutkan produk menggunakan Merge Sort Rekursif.
3. Mengurutkan produk menggunakan Merge Sort Iteratif.
4. Menampilkan hasil kedua algoritma.
5. Memvalidasi apakah hasil pengurutan keduanya sama.
6. Melakukan benchmark running time dengan lima ukuran input berbeda.

### Pengaturan Benchmark

| Parameter | Nilai |
|---|---:|
| Warm-up JVM | 3 kali |
| Pengulangan pengujian | 7 kali |
| Ukuran input 1 | 1.000 |
| Ukuran input 2 | 5.000 |
| Ukuran input 3 | 10.000 |
| Ukuran input 4 | 50.000 |
| Ukuran input 5 | 100.000 |
| Satuan waktu | Milidetik (ms) |

---

## 6. Screenshot Program

### A. Hasil Pengurutan Rekursif

Masukkan screenshot hasil pengurutan produk menggunakan algoritma Merge Sort Rekursif.

![Hasil Merge Sort Rekursif](docsGraphic/docs/hasil-rekursif.png)

### B. Hasil Pengurutan Iteratif

Masukkan screenshot hasil pengurutan produk menggunakan algoritma Merge Sort Iteratif.

![Hasil Merge Sort Iteratif](docsGraphic/docs/hasil-iteratif.png)

### C. Validasi Hasil

Masukkan screenshot yang menunjukkan hasil kedua algoritma sama dan berhasil mengurutkan produk.

![Validasi Algoritma](docsGraphic/docs/validasi.png)

---

## 7. Tabel dan Grafik Running Time

### Metode Pengujian

Pengujian dilakukan dengan menggunakan lima ukuran input berbeda. Setiap ukuran input diuji sebanyak tujuh kali setelah tiga kali proses warm-up JVM.

Pengukuran waktu menggunakan `System.nanoTime()` untuk memperoleh durasi eksekusi dalam nanodetik yang kemudian dikonversi menjadi milidetik.

Rumus rata-rata running time:

Average Time = Total Running Time / Jumlah Pengulangan

### Tabel Hasil Pengujian

| Jumlah Data (n) | Rekursif (ms) | Iteratif (ms) |
|---:|---:|---:|
| 1000 | 0.1400 | 0.0600 |
| 5000 | 0.5200 | 0.5400 |
| 10000 | 1.1600 | 1.1000 |
| 50000 | 6.7000 | 7.7400 |
| 100000 | 13.3200 | 17.4600 |
| 500000 | 176.9800 | 134.9600 |
| 1000000 | 444.6800 | 300.4200 |

*Keterangan: Nilai diisi berdasarkan hasil benchmark aktual.*

### Grafik Perbandingan Running Time

Masukkan grafik hasil pengukuran dari Excel atau Google Sheets.

![Grafik Running Time](docsGraphic/docs/grafik-running-time.png)

**Keterangan grafik:**
- Sumbu X menunjukkan jumlah data yang diurutkan (n).
- Sumbu Y menunjukkan waktu eksekusi dalam milidetik.
- Garis pertama menunjukkan Merge Sort Rekursif.
- Garis kedua menunjukkan Merge Sort Iteratif.

---

## 8. Tabel Kelas Kompleksitas

### A. Analisis Merge Sort Rekursif

Persamaan rekurensi:

T(n) = 2T(n/2) + O(n)

Menggunakan Master Theorem:

- a = 2
- b = 2
- f(n) = O(n)

Perhitungan:

n^(log₂ 2) = n

Karena f(n) = Θ(n), maka:

T(n) = Θ(n log n)

### B. Analisis Merge Sort Iteratif

Pada setiap tahap penggabungan, seluruh elemen diproses dengan kompleksitas O(n).

Jumlah tahapan penggabungan:

k = ceil(log₂ n)

Sehingga:

T(n) = O(n) × O(log n)

T(n) = Θ(n log n)

### C. Tabel Perbandingan Kelas Kompleksitas

| Algoritma | T(n) | Best Case | Average Case | Worst Case |
|---|---|---|---|---|
| Merge Sort Rekursif | 2T(n/2) + O(n) | O(n log n) | O(n log n) | O(n log n) |
| Merge Sort Iteratif | O(n) × O(log n) | O(n log n) | O(n log n) | O(n log n) |

### D. Kompleksitas Ruang

| Algoritma | Auxiliary Space | Keterangan |
|---|---|---|
| Rekursif | O(n) + O(log n) | Array sementara dan call stack |
| Iteratif | O(n) | Array sementara tanpa call stack rekursif |

---

## 9. Analisis Perbandingan Teori dan Hasil Percobaan

### Analisis Teori

Berdasarkan perhitungan kompleksitas, Merge Sort Rekursif dan Iteratif memiliki kompleksitas waktu yang sama, yaitu O(n log n).

Hal tersebut disebabkan kedua pendekatan melakukan penggabungan elemen dalam beberapa tahapan, dengan setiap tahapan membutuhkan waktu linear terhadap jumlah elemen.

Perbedaan utama terletak pada mekanisme implementasi. Pendekatan rekursif menggunakan pemanggilan fungsi untuk membagi data, sedangkan pendekatan iteratif menggunakan perulangan untuk mengatur proses penggabungan.

### Analisis Hasil Percobaan

Berdasarkan hasil benchmark, dilakukan pengamatan terhadap perubahan running time seiring bertambahnya jumlah data.

Analisis yang dilakukan meliputi:

1. Perubahan running time ketika ukuran input meningkat.
2. Perbandingan waktu eksekusi antara versi rekursif dan iteratif.
3. Pengaruh overhead pemanggilan fungsi rekursif terhadap performa.
4. Kesesuaian hasil eksperimen dengan kompleksitas teoritis O(n log n).

### Perbandingan Teori dan Eksperimen

Secara teoritis, kedua algoritma memiliki pertumbuhan kompleksitas waktu yang sama. Oleh karena itu, ketika jumlah input meningkat, keduanya diperkirakan menunjukkan pola pertumbuhan waktu yang relatif serupa.

Namun, hasil pengukuran running time dapat berbeda karena dipengaruhi oleh overhead pemanggilan fungsi, pengelolaan memori, optimasi JVM, serta kondisi perangkat saat pengujian.

### Kesimpulan Perbandingan

Berdasarkan teori, kedua algoritma memiliki kompleksitas waktu O(n log n), sehingga tidak terdapat perbedaan kelas kompleksitas di antara keduanya.

Versi yang lebih cepat ditentukan berdasarkan hasil pengukuran running time aktual. Pendekatan iteratif tidak membutuhkan call stack rekursif, sedangkan pendekatan rekursif memiliki struktur pembagian yang lebih langsung dan mudah dipahami.

*Catatan: Kesimpulan mengenai algoritma yang lebih cepat harus disesuaikan dengan data benchmark yang diperoleh, bukan berdasarkan asumsi.*

---

## 10. Referensi

1. Cormen, T. H., Leiserson, C. E., Rivest, R. L., & Stein, C. (2022). *Introduction to Algorithms* (4th ed.). MIT Press.

2. Sedgewick, R., & Wayne, K. (2011). *Algorithms* (4th ed.). Addison-Wesley Professional.

3. Oracle. *Java Documentation – Arrays and System.nanoTime()*. https://docs.oracle.com/en/java/

4. GeeksforGeeks. *Merge Sort Algorithm*. https://www.geeksforgeeks.org/dsa/merge-sort/

---

## Lisensi

Project ini dibuat untuk memenuhi tugas praktikum mata kuliah Struktur Data dan Algoritma. Seluruh implementasi dibuat menggunakan bahasa pemrograman Java sebagai media pembelajaran dan analisis algoritma.