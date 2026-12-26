
function buatSesi(nama, kuotaAwal) {
    let kuota = kuotaAwal;

    return {
        nama,

        pesan(jumlah) {
            if (!Number.isInteger(jumlah) || jumlah <= 0) {
                console.log("Pemesanan ditolak. Jumlah tidak valid.");
                return;
            }

            if (jumlah > kuota) {
                console.log(`Pemesanan ditolak. Sisa kuota ${kuota} tiket.`);
                return;
            }

            kuota -= jumlah;
            console.log(`Berhasil memesan ${jumlah} tiket. Sisa kuota: ${kuota}.`);
        },

        lihatSisa() {
            return kuota;
        },

        tampilkanNama() {
            console.log(`Nama sesi: ${this.nama}`);
        }
    };
}

function declarationDemo() {
    console.log("Function declaration berhasil dipanggil sebelum deklarasi.");
}

const validasiJumlah = function(jumlah) {
    return Number.isInteger(jumlah) && jumlah > 0;
};

const ringkasan = (nama, jumlah, harga) =>
    `Peserta: ${nama} | Jumlah: ${jumlah} tiket | Total: Rp${(jumlah * harga).toLocaleString("id-ID")}`;

console.log("=== PENGUJIAN FUNCTION DECLARATION ===");
declarationDemo();

console.log("\n=== PENGUJIAN HOISTING ===");
try {
    declarationDemoEkspresi();
} catch (error) {
    console.log("Function Expression sebelum deklarasi: " + error.name);
}

const declarationDemoEkspresi = function() {
    console.log("Function Expression berhasil dipanggil.");
};

declarationDemoEkspresi();

console.log("\n=== PEMESANAN TIKET ===");
const sesiA = buatSesi("Sesi A", 5);
const sesiB = buatSesi("Sesi B", 3);

sesiA.pesan(2);
sesiB.pesan(1);
sesiA.pesan(4);
sesiA.pesan(0);
sesiA.pesan(1.5);

console.log("\n=== SISA KUOTA ===");
console.log(`Sesi A: ${sesiA.lihatSisa()} tiket.`);
console.log(`Sesi B: ${sesiB.lihatSisa()} tiket.`);

console.log("\n=== PENGUJIAN THIS ===");
sesiA.tampilkanNama();
sesiB.tampilkanNama();

console.log("\n=== RINGKASAN PEMESANAN ===");
if (validasiJumlah(2)) {
    console.log(ringkasan("Zidan Alghozali", 2, 150000));
}
