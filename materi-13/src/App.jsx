
import { useCallback, useMemo, useRef, useState } from "react";
import TaskItem from "./components/TaskItem";
import "./App.css";

function App() {
    const [tasks, setTasks] = useState([]);
    const [judul, setJudul] = useState("");
    const [pencarian, setPencarian] = useState("");
    const inputRef = useRef(null);

    const tambahTugas = (event) => {
        event.preventDefault();

        const namaTugas = judul.trim();

        if (!namaTugas) {
            alert("Silakan masukkan nama kegiatan terlebih dahulu.");
            inputRef.current?.focus();
            return;
        }

        const tugasBaru = {
            id: crypto.randomUUID(),
            judul: namaTugas,
            selesai: false,
        };

        setTasks((sebelumnya) => [...sebelumnya, tugasBaru]);
        setJudul("");
        inputRef.current?.focus();
    };

    const tambahTigaContoh = () => {
        const contoh = [
            "Menyusun rancangan sistem informasi",
            "Mempelajari konsep basis data",
            "Membuat latihan komponen React",
        ].map((nama) => ({
            id: crypto.randomUUID(),
            judul: nama,
            selesai: false,
        }));

        setTasks((sebelumnya) => [...sebelumnya, ...contoh]);
    };

    const ubahStatus = useCallback((id) => {
        setTasks((sebelumnya) =>
            sebelumnya.map((task) =>
                task.id === id
                    ? { ...task, selesai: !task.selesai }
                    : task
            )
        );
    }, []);

    const tugasTerfilter = useMemo(() => {
        return tasks.filter((task) =>
            task.judul.toLowerCase().includes(pencarian.toLowerCase())
        );
    }, [tasks, pencarian]);

    const jumlahSelesai = tasks.filter((task) => task.selesai).length;

    return (
        <main className="container">
            <header className="header">
                <span className="eyebrow">STUDYTRACK / PRODUKTIVITAS</span>
                <h1>Ruang Kendali Belajar</h1>
                <p>Rencanakan kegiatan, selesaikan target, dan pantau perkembangan belajarmu.</p>
            </header>

            <section className="summary">
                <div>
                    <span>Seluruh Kegiatan</span>
                    <strong>{tasks.length}</strong>
                </div>
                <div>
                    <span>Sudah Diselesaikan</span>
                    <strong>{jumlahSelesai}</strong>
                </div>
                <div>
                    <span>Masih Berjalan</span>
                    <strong>{tasks.length - jumlahSelesai}</strong>
                </div>
            </section>

            <section className="panel">
                <h2>Catat Kegiatan Baru</h2>

                <form onSubmit={tambahTugas} className="task-form">
                    <input
                        ref={inputRef}
                        type="text"
                        value={judul}
                        onChange={(event) => setJudul(event.target.value)}
                        placeholder="Contoh: Mengerjakan tugas pemrograman..."
                    />

                    <button type="submit">Simpan Kegiatan</button>
                </form>

                <button
                    type="button"
                    className="sample-button"
                    onClick={tambahTigaContoh}
                >
                    Isi 3 Kegiatan Contoh
                </button>
            </section>

            <section className="panel">
                <div className="list-heading">
                    <h2>Daftar Kegiatan</h2>
                    <span>{tugasTerfilter.length} kegiatan ditemukan</span>
                </div>

                <input
                    className="search-input"
                    type="search"
                    value={pencarian}
                    onChange={(event) => setPencarian(event.target.value)}
                    placeholder="Cari kegiatan belajar..."
                />

                <div className="task-list">
                    {tasks.length === 0 ? (
                        <p className="empty-message">
                            Belum ada kegiatan. Mulai catat target belajarmu!
                        </p>
                    ) : tugasTerfilter.length === 0 ? (
                        <p className="empty-message">
                            Kegiatan yang kamu cari belum ditemukan.
                        </p>
                    ) : (
                        tugasTerfilter.map((task) => (
                            <TaskItem
                                key={task.id}
                                task={task}
                                onToggle={ubahStatus}
                            />
                        ))
                    )}
                </div>
            </section>

            <footer>
                <p>StudyTrack · Pengelola Kegiatan Belajar · Materi 13</p>
            </footer>
        </main>
    );
}

export default App;
