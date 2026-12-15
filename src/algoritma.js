
// =====================================================================
// MERGE SORT - PENGURUTAN PRODUK E-COMMERCE BERDASARKAN HARGA
// Dua versi: ITERATIF (Bottom-Up) dan REKURSIF (Top-Down)
// Pengurutan: Harga termurah ke termahal (Ascending)
// =====================================================================


// =====================================================================
// FUNGSI MERGE
// Menggabungkan dua bagian array yang sudah terurut
// =====================================================================

function merge(data, temp, kiri, tengah, kanan) {
  let i = kiri;
  let j = tengah + 1;
  let k = kiri;

  // Membandingkan harga produk
  while (i <= tengah && j <= kanan) {
    if (data[i].harga <= data[j].harga) {
      temp[k++] = data[i++];
    } else {
      temp[k++] = data[j++];
    }
  }

  // Menyalin sisa bagian kiri
  while (i <= tengah) {
    temp[k++] = data[i++];
  }

  // Menyalin sisa bagian kanan
  while (j <= kanan) {
    temp[k++] = data[j++];
  }

  // Mengembalikan hasil penggabungan ke array utama
  for (let x = kiri; x <= kanan; x++) {
    data[x] = temp[x];
  }
}


// =====================================================================
// VERSI ITERATIF (BOTTOM-UP)
// Mengurutkan array dari subarray kecil menuju ukuran yang lebih besar
// =====================================================================


// Ukas
// function versiIteratif(data) {
//   const n = data.length;
//   const temp = new Array(n);

//   // Ukuran subarray dimulai dari 1 dan terus digandakan
//   for (let lebar = 1; lebar < n; lebar *= 2) {

//     for (let kiri = 0; kiri < n - lebar; kiri += 2 * lebar) {
//       const tengah = kiri + lebar - 1;
//       const kanan = Math.min(kiri + 2 * lebar - 1, n - 1);

//       // Menggabungkan dua subarray
//       merge(data, temp, kiri, tengah, kanan);
//     }

//     // Mencegah overflow pada ukuran lebar
//     if (lebar > Math.floor(n / 2)) break;
//   }

//   return data;
// }


// =====================================================================
// VERSI REKURSIF (TOP-DOWN)
// Membagi array menjadi dua bagian hingga mencapai satu elemen
// =====================================================================

function versiRekursif(data) {
  const temp = new Array(data.length);

  function bagiDanUrutkan(kiri, kanan) {

    // Base case: satu atau tidak ada elemen
    if (kiri >= kanan) return;

    const tengah = Math.floor((kiri + kanan) / 2);

    // Membagi dan mengurutkan bagian kiri
    bagiDanUrutkan(kiri, tengah);

    // Membagi dan mengurutkan bagian kanan
    bagiDanUrutkan(tengah + 1, kanan);

    // Menggabungkan kedua bagian yang sudah terurut
    merge(data, temp, kiri, tengah, kanan);
  }

  bagiDanUrutkan(0, data.length - 1);

  return data;
}


// =====================================================================
// MEMBUAT DATA PRODUK E-COMMERCE
// Setiap produk memiliki nama dan harga
// =====================================================================

//Ray
// function buatData(n) {
//   const data = new Array(n);

//   for (let i = 0; i < n; i++) {
//     data[i] = {
//       nama: "Produk-" + (i + 1),
//       harga: Math.floor(Math.random() * 990000) + 10000
//     };
//   }

//   return data;
// }


// // =====================================================================
// // UKURAN MASUKAN YANG DIUJI
// // Jumlah produk yang akan diurutkan pada setiap percobaan
// // =====================================================================

// const UKURAN_N = [
//   1000,
//   5000,
//   10000,
//   50000,
//   100000,
//   500000,
//   1000000
// ];


// // Jumlah pengulangan setiap pengukuran
// const ULANG = 5;
