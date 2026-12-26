
// Mengambil elemen halaman
const formPersiapan = document.querySelector('#form-persiapan');
const inputPersiapan = document.querySelector('#input-persiapan');
const daftarPersiapan = document.querySelector('#daftar-persiapan');

const jumlahAktif = document.querySelector('#jumlah-aktif');
const jumlahSelesai = document.querySelector('#jumlah-selesai');
const jumlahTotal = document.querySelector('#jumlah-total');
const labelTotal = document.querySelector('#label-total');

const pesanKosong = document.querySelector('#pesan-kosong');
const progressFill = document.querySelector('#progress-fill');
const progressText = document.querySelector('#progress-text');

// Memperbarui ringkasan dan progres persiapan
function perbaruiRingkasan() {
    const semuaItem = daftarPersiapan.querySelectorAll('.prep-item');

    const itemSelesai = daftarPersiapan.querySelectorAll(
        '.prep-item.selesai'
    );

    const total = semuaItem.length;
    const selesai = itemSelesai.length;
    const aktif = total - selesai;

    jumlahAktif.textContent = aktif;
    jumlahSelesai.textContent = selesai;
    jumlahTotal.textContent = total;
    labelTotal.textContent = `${total} persiapan`;

    // Menampilkan pesan jika daftar masih kosong
    pesanKosong.hidden = total > 0;

    // Menghitung persentase penyelesaian
    const persentase = total === 0
        ? 0
        : Math.round((selesai / total) * 100);

    progressFill.style.width = `${persentase}%`;

    if (total === 0) {
        progressText.textContent =
            'Belum ada persiapan yang diselesaikan.';
    } else if (persentase === 100) {
        progressText.textContent =
            'Hebat! Semua persiapan sudah selesai.';
    } else {
        progressText.textContent =
            `${persentase}% persiapan sudah diselesaikan.`;
    }
}

// Membuat satu item persiapan
function buatItemPersiapan(nama) {
    const item = document.createElement('li');
    item.classList.add('prep-item');

    const judul = document.createElement('span');
    judul.classList.add('prep-title');
    judul.textContent = nama;

    const kelompokTombol = document.createElement('div');
    kelompokTombol.classList.add('prep-actions');

    // Tombol untuk mengubah status
    const tombolStatus = document.createElement('button');
    tombolStatus.type = 'button';
    tombolStatus.classList.add('task-button', 'status-button');
    tombolStatus.textContent = 'Tandai selesai';
    tombolStatus.setAttribute('aria-pressed', 'false');

    // Tombol untuk menghapus item
    const tombolHapus = document.createElement('button');
    tombolHapus.type = 'button';
    tombolHapus.classList.add('task-button', 'delete-button');
    tombolHapus.textContent = 'Hapus';

    kelompokTombol.append(tombolStatus, tombolHapus);
    item.append(judul, kelompokTombol);

    // Mengubah status selesai atau aktif
    tombolStatus.addEventListener('click', function () {
        const statusSelesai = item.classList.toggle('selesai');

        tombolStatus.textContent = statusSelesai
            ? 'Aktifkan kembali'
            : 'Tandai selesai';

        tombolStatus.setAttribute(
            'aria-pressed',
            String(statusSelesai)
        );

        perbaruiRingkasan();
    });

    // Menghapus item dari daftar
    tombolHapus.addEventListener('click', function () {
        item.remove();
        perbaruiRingkasan();
    });

    return item;
}

// Menangani penambahan persiapan
formPersiapan.addEventListener('submit', function (event) {
    event.preventDefault();

    const nama = inputPersiapan.value.trim();

    // Mencegah input kosong atau hanya berisi spasi
    if (nama === '') {
        inputPersiapan.focus();
        return;
    }

    const itemBaru = buatItemPersiapan(nama);
    daftarPersiapan.appendChild(itemBaru);

    // Membersihkan input dan mengembalikan fokus
    inputPersiapan.value = '';
    inputPersiapan.focus();

    perbaruiRingkasan();
});

// Menampilkan kondisi awal halaman
perbaruiRingkasan();
