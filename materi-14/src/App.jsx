
import { useState } from "react";
import ContactForm from "./components/ContactForm";
import ContactList from "./components/ContactList";
import { useContacts } from "./hooks/useContacts";
import { useTheme } from "./context/ThemeContext";
import "./App.css";

function App() {
    const {
        contacts,
        loading,
        error,
        tambahKontak,
        editKontak,
        hapusKontak,
        fetchContacts,
    } = useContacts();

    const { tema, toggleTema } = useTheme();
    const [contactEdit, setContactEdit] = useState(null);
    const [pencarian, setPencarian] = useState("");

    const kontakTersaring = contacts.filter((contact) =>
        `${contact.nama} ${contact.email}`
            .toLowerCase()
            .includes(pencarian.toLowerCase())
    );

    const handleSubmit = (contact) => {
        if (contactEdit) {
            editKontak(contact);
            setContactEdit(null);
        } else {
            tambahKontak(contact);
        }
    };

    const handleDelete = (id) => {
        if (window.confirm("Yakin ingin menghapus kontak ini?")) {
            hapusKontak(id);

            if (contactEdit?.id === id) {
                setContactEdit(null);
            }
        }
    };

    return (
        <main className={`app ${tema}`}>
            <div className="container">
                <header className="app-header">
                    <div>
                        <span className="eyebrow">CONTACTSPACE / DIGITAL DIRECTORY</span>
                        <h1>Manajemen Kontak Digital</h1>
                        <p>Simpan dan kelola informasi kontak dalam satu tempat.</p>
                    </div>

                    <button className="theme-button" onClick={toggleTema}>
                        {tema === "light" ? "Mode Gelap" : "Mode Terang"}
                    </button>
                </header>

                <section className="stats">
                    <div>
                        <strong>{contacts.length}</strong>
                        <span>Total Kontak</span>
                    </div>
                    <div>
                        <strong>
                            {contacts.filter((c) => c.kategori === "Teman").length}
                        </strong>
                        <span>Teman</span>
                    </div>
                    <div>
                        <strong>
                            {contacts.filter((c) => c.kategori === "Kerja").length}
                        </strong>
                        <span>Rekan Kerja</span>
                    </div>
                </section>

                <div className="content-grid">
                    <ContactForm
                        onSubmit={handleSubmit}
                        contactEdit={contactEdit}
                        onCancel={() => setContactEdit(null)}
                    />

                    <section className="contacts-section">
                        <div className="section-heading">
                            <h2>Daftar Kontak</h2>
                            <span>{contacts.length} kontak</span>
                        </div>

                        <input
                            className="search-input"
                            type="search"
                            placeholder="Cari nama atau email..."
                            value={pencarian}
                            onChange={(event) => setPencarian(event.target.value)}
                        />

                        {loading ? (
                            <p className="status-message">Memuat data kontak...</p>
                        ) : error ? (
                            <div className="error-panel">
                                <p>{error}</p>
                                <button onClick={fetchContacts}>Coba Lagi</button>
                            </div>
                        ) : (
                            <ContactList
                                contacts={kontakTersaring}
                                onEdit={setContactEdit}
                                onDelete={handleDelete}
                            />
                        )}
                    </section>
                </div>

                <footer className="app-footer">
                    ContactSpace · Aplikasi Manajemen Kontak dengan React
                </footer>
            </div>
        </main>
    );
}

export default App;
