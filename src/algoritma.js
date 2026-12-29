
"use strict";

// ======================================================
// VIDEO GAME SALES SORTING
// Insertion Sort (Iteratif)
// Merge Sort (Rekursif)
// ======================================================

// ======================================================
// 1. COMPARATOR
// Mengurutkan Global Sales terbesar ke terkecil
// ======================================================

function compareGlobalSales(a, b) {
    return Number(b.Global_Sales) - Number(a.Global_Sales);
}


// ======================================================
// 2. INSERTION SORT (ITERATIF)
// Kompleksitas:
// Best Case    : O(n)
// Average Case : O(n²)
// Worst Case   : O(n²)
// Space        : O(1) auxiliary (di luar salinan input)
// ======================================================

function insertionSort(data, compare) {
    const arr = [...data];
    let comparisons = 0;

    for (let i = 1; i < arr.length; i++) {
        const key = arr[i];
        let j = i - 1;

        while (j >= 0) {
            comparisons++;

            if (compare(arr[j], key) > 0) {
                arr[j + 1] = arr[j];
                j--;
            } else {
                break;
            }
        }

        arr[j + 1] = key;
    }

    return {
        data: arr,
        comparisons: comparisons
    };
}


// ======================================================
// 3. MERGE SORT (REKURSIF)
// Kompleksitas:
// Best Case    : O(n log n)
// Average Case : O(n log n)
// Worst Case   : O(n log n)
// Space        : O(n)
// ======================================================

function mergeSort(data, compare) {
    const arr = [...data];
    let comparisons = 0;

    function merge(left, right) {
        const result = [];

        let i = 0;
        let j = 0;

        while (i < left.length && j < right.length) {
            comparisons++;

            if (compare(left[i], right[j]) <= 0) {
                result.push(left[i]);
                i++;
            } else {
                result.push(right[j]);
                j++;
            }
        }

        while (i < left.length) {
            result.push(left[i]);
            i++;
        }

        while (j < right.length) {
            result.push(right[j]);
            j++;
        }

        return result;
    }

    function divide(arr) {
        // Base case
        if (arr.length <= 1) {
            return arr;
        }

        const mid = Math.floor(arr.length / 2);

        // Rekursi bagian kiri
        const left = divide(arr.slice(0, mid));

        // Rekursi bagian kanan
        const right = divide(arr.slice(mid));

        // Gabungkan kedua bagian
        return merge(left, right);
    }

    return {
        data: divide(arr),
        comparisons: comparisons
    };
}


// ======================================================
// 4. STRATEGY PATTERN
// Kedua algoritma memiliki kontrak yang sama:
// sort(data, compare)
// ======================================================

const SortStrategies = {

    insertion: {
        name: "Insertion Sort",
        complexity: "O(n²)",
        sort: insertionSort
    },

    merge: {
        name: "Merge Sort",
        complexity: "O(n log n)",
        sort: mergeSort
    }

};


// ======================================================
// 5. VALIDASI HASIL PENGURUTAN
// ======================================================

function validateSorted(data, compare) {
    for (let i = 1; i < data.length; i++) {
        if (compare(data[i - 1], data[i]) > 0) {
            return false;
        }
    }

    return true;
}


// ======================================================
// 6. FISHER-YATES SHUFFLE
// Mengacak data tanpa menggunakan sort bawaan
// ======================================================

function shuffleData(data) {
    const arr = [...data];

    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));

        [arr[i], arr[j]] = [arr[j], arr[i]];
    }

    return arr;
}


// ======================================================
// 7. MEMBALIK DATA
// ======================================================

function reverseData(data) {
    const result = [];

    for (let i = data.length - 1; i >= 0; i--) {
        result.push(data[i]);
    }

    return result;
}


// ======================================================
// 8. MEMBUAT DATA HAMPIR TERURUT
// Data dimulai dari kondisi terurut menurun,
// kemudian sejumlah kecil elemen ditukar.
// ======================================================

function createNearlySorted(data) {
    const result = [...data];

    const totalSwaps = Math.max(
        1,
        Math.floor(result.length * 0.01)
    );

    for (let i = 0; i < totalSwaps; i++) {
        const index = Math.floor(
            Math.random() * (result.length - 1)
        );

        [
            result[index],
            result[index + 1]
        ] = [
            result[index + 1],
            result[index]
        ];
    }

    return result;
}


// ======================================================
// 9. MEMBUAT TIGA SKENARIO PENGUJIAN
// ======================================================

function createScenarios(data) {

    // Data terurut descending sebagai dasar
    const sorted = mergeSort(
        data,
        compareGlobalSales
    ).data;

    return {
        nearlySorted: createNearlySorted(sorted),

        random: shuffleData(data),

        reversed: reverseData(sorted)
    };
}


// ======================================================
// 10. MEMBUAT DATA SAMPEL DARI DATASET KAGGLE
// ======================================================

function createSample(dataset, n) {

    if (dataset.length < n) {
        throw new Error(
            `Dataset hanya memiliki ${dataset.length} data.`
        );
    }

    // Pengacakan agar sampel tidak hanya mengambil
    // baris pertama dari dataset.
    const shuffled = shuffleData(dataset);

    return shuffled.slice(0, n);
}


// ======================================================
// 11. MENGUKUR RUNNING TIME
// Persiapan data dilakukan di luar fungsi ini.
// ======================================================

function measureSort(strategy, data) {

    const start = performance.now();

    const result = strategy.sort(
        data,
        compareGlobalSales
    );

    const end = performance.now();

    return {
        time: end - start,
        comparisons: result.comparisons,
        data: result.data
    };
}


// ======================================================
// 12. KONFIGURASI BENCHMARK
// ======================================================

const UKURAN_N = [
    100,
    200,
    400,
    600,
    800,
    1000
];

const ULANG = 5;


// ======================================================
// 13. EXPORT KE WINDOW
// Agar dapat diakses oleh index.html
// ======================================================

window.VideoGameSorting = {

    insertionSort,
    mergeSort,

    SortStrategies,

    compareGlobalSales,

    validateSorted,

    shuffleData,
    reverseData,

    createNearlySorted,
    createScenarios,
    createSample,

    measureSort,

    UKURAN_N,
    ULANG

};
