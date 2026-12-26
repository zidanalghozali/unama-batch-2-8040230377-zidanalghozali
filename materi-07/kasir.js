
const katalog = [
    { nama: "Roti", harga: 20000, tersedia: true },
    { nama: "Susu", harga: 15000, tersedia: true },
    { nama: "Air Mineral", harga: 5000, tersedia: true },
    { nama: "Biskuit", harga: 12000, tersedia: true },
    { nama: "Kopi", harga: 8000, tersedia: false }
];

const keranjangAwal = [
    { nama: "Roti", harga: 20000, jumlah: "2" },
    { nama: "Susu", harga: 15000, jumlah: "1" }
];

function validasiJumlah(input) {
    return input !== "" &&
        Number.isInteger(Number(input)) &&
        Number(input) > 0;
}

function rupiah(nilai) {
    return "Rp" + nilai.toLocaleString("id-ID");
}

function prosesTransaksi(member, hapusSusu = false) {
    const keranjang = keranjangAwal.map(item => ({ ...item }));

    if (hapusSusu) {
        const index = keranjang.findIndex(item => item.nama === "Susu");
        if (index !== -1) {
            keranjang.splice(index, 1);
        }
    }

    const rincian = keranjang.map(item => {
        const jumlah = Number(item.jumlah);

        if (!validasiJumlah(item.jumlah)) {
            throw new Error("Jumlah tidak valid.");
        }

        return {
            nama: item.nama,
            jumlah,
            subtotal: item.harga * jumlah
        };
    });

    const subtotal = rincian.reduce(
        (total, item) => total + item.subtotal, 0
    );

    const diskon = member && subtotal >= 50000
        ? subtotal * 0.1 : 0;

    console.log("\nSTRUK KANTIN");

    for (const item of rincian) {
        console.log(
            `${item.nama} x${item.jumlah}      ${rupiah(item.subtotal)}`
        );
    }

    console.log("Subtotal     " + rupiah(subtotal));
    console.log("Diskon       " + rupiah(diskon));
    console.log("Total        " + rupiah(subtotal - diskon));
}

function pengujianValidasi() {
    console.log("\n=== PENGUJIAN VALIDASI ===");

    const daftarInput = ["", "abc", "0", "-1", "1.5", "2"];

    daftarInput.forEach(input => {
        console.log(
            `Input "${input}": ${validasiJumlah(input) ? "Diterima" : "Ditolak"}`
        );
    });
}

function tambahProduk(keranjang, produk, jumlah) {
    if (!validasiJumlah(jumlah)) {
        console.log("Jumlah produk tidak valid.");
        return;
    }

    keranjang.push({
        ...produk,
        jumlah: String(jumlah)
    });
}

console.log("=== DAFTAR PRODUK TERSEDIA ===");

katalog.filter(item => item.tersedia).forEach(item => {
    console.log(`${item.nama}: ${rupiah(item.harga)}`);
});

console.log("\n=== UJI ANGGOTA ===");
prosesTransaksi(true);

console.log("\n=== UJI NONANGGOTA ===");
prosesTransaksi(false);

console.log("\n=== UJI HAPUS SUSU ===");
prosesTransaksi(false, true);

console.log("\n=== UJI TAMBAH PRODUK ===");
const keranjangUji = keranjangAwal.map(item => ({ ...item }));
tambahProduk(keranjangUji, katalog[2], "2");
console.log("Jumlah item setelah push:", keranjangUji.length);

pengujianValidasi();
