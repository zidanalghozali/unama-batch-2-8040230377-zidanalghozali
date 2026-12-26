
class Buku {
    #statusDipinjam = false;

    constructor(kode, judul) {
        this.kode = kode;
        this.judul = judul;
    }

    #validasiStatus(status) {
        return this.#statusDipinjam === status;
    }

    pinjam() {
        if (this.#validasiStatus(true)) {
            console.log(`Gagal: ${this.judul} sedang dipinjam.`);
            return;
        }

        this.#statusDipinjam = true;
        console.log(`Buku ${this.judul} berhasil dipinjam.`);
    }

    kembalikan() {
        if (!this.#validasiStatus(true)) {
            console.log(`Gagal: ${this.judul} belum dipinjam.`);
            return;
        }

        this.#statusDipinjam = false;
        console.log(`Buku ${this.judul} berhasil dikembalikan.`);
    }

    getDurasiPinjam() {
        return 7;
    }

    tampilkanRingkasan() {
        console.log(`${this.judul} - Durasi: ${this.getDurasiPinjam()} hari`);
    }

    static validasiKode(kode) {
        return /^BK-\d{3}$/.test(kode);
    }
}

class BukuFisik extends Buku {
    getDurasiPinjam() {
        return 7;
    }
}

class BukuDigital extends Buku {
    getDurasiPinjam() {
        return 3;
    }
}

console.log("=== SISTEM PERPUSTAKAAN ===");

const buku1 = new BukuFisik("BK-001", "Belajar JavaScript");
const buku2 = new BukuDigital("BK-002", "Dasar Pemrograman");

console.log("\nDaftar Buku:");
const daftarBuku = [buku1, buku2];
daftarBuku.forEach(buku => buku.tampilkanRingkasan());

console.log("\nValidasi Kode:");
console.log("BK-001:", Buku.validasiKode("BK-001"));
console.log("ABC:", Buku.validasiKode("ABC"));

console.log("\nPengujian Pengembalian:");
buku1.kembalikan();

console.log("\nPeminjaman:");
buku1.pinjam();
buku1.pinjam();

console.log("\nPengembalian:");
buku1.kembalikan();

console.log("\nPeminjaman Ulang:");
buku1.pinjam();

console.log("\nPrototype:");
const buku3 = new BukuFisik("BK-003", "Pemrograman Web");
console.log(
    "Method pinjam berbagi prototype:",
    Object.getPrototypeOf(buku1).pinjam ===
    Object.getPrototypeOf(buku3).pinjam
);
