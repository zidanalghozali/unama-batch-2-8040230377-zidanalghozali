
const daftarPengguna = [
    { id: 1, nama: "Zidan Alghozali", email: "zidan@email.com" },
    { id: 2, nama: "Andi Saputra", email: "andi@email.com" },
    { id: 3, nama: "Budi Santoso", email: "budi@email.com" }
];

// Callback
function ambilDataCallback(callback) {
    setTimeout(() => {
        callback(null, daftarPengguna);
    }, 1000);
}

// Promise
function ambilDataPromise() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (daftarPengguna.length > 0) {
                resolve(daftarPengguna);
            } else {
                reject(new Error("Data pengguna tidak ditemukan."));
            }
        }, 1000);
    });
}

// Simulasi fetch
function fetchPengguna() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (daftarPengguna.length > 0) {
                resolve({
                    ok: true,
                    json: async () => daftarPengguna
                });
            } else {
                reject(new Error("Gagal mengambil data."));
            }
        }, 1000);
    });
}

// Async/Await
async function tampilkanPengguna() {
    try {
        const response = await fetchPengguna();

        if (!response.ok) {
            throw new Error("Respons tidak berhasil.");
        }

        const data = await response.json();

        console.log("\n=== DATA PENGGUNA (ASYNC/AWAIT) ===");
        data.forEach(user => {
            console.log(`${user.id}. ${user.nama} - ${user.email}`);
        });
    } catch (error) {
        console.log("Error:", error.message);
    }
}

async function main() {
    console.log("=== PENGUJIAN CALLBACK ===");

    ambilDataCallback((error, data) => {
        if (error) {
            console.log("Error:", error.message);
        } else {
            console.log("Jumlah pengguna:", data.length);
        }
    });

    console.log("\n=== PENGUJIAN PROMISE ===");

    await ambilDataPromise()
        .then(data => {
            console.log("Promise berhasil:", data.length, "pengguna ditemukan.");
        })
        .catch(error => {
            console.log("Error:", error.message);
        });

    console.log("\n=== PENGUJIAN ASYNC/AWAIT ===");
    await tampilkanPengguna();

    console.log("\n=== PROGRAM SELESAI ===");
}

main();
