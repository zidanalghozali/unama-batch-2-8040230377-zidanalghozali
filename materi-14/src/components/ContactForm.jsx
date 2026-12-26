
import { useEffect, useState } from "react";

function ContactForm({ onSubmit, contactEdit, onCancel }) {
    const [nama, setNama] = useState("");
    const [email, setEmail] = useState("");
    const [kategori, setKategori] = useState("Teman");
    const [error, setError] = useState("");

    useEffect(() => {
        if (contactEdit) {
            setNama(contactEdit.nama);
            setEmail(contactEdit.email);
            setKategori(contactEdit.kategori);
        } else {
            setNama("");
            setEmail("");
            setKategori("Teman");
        }

        setError("");
    }, [contactEdit]);

    const handleSubmit = (event) => {
        event.preventDefault();

        if (!nama.trim() || !email.trim()) {
            setError("Nama dan email wajib diisi.");
            return;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
            setError("Format email tidak valid.");
            return;
        }

        onSubmit({
            ...(contactEdit || {}),
            nama: nama.trim(),
            email: email.trim(),
            kategori,
        });

        setNama("");
        setEmail("");
        setKategori("Teman");
        setError("");
    };

    return (
        <form className="contact-form" onSubmit={handleSubmit}>
            <h2>{contactEdit ? "Edit Kontak" : "Tambah Kontak"}</h2>

            <input
                value={nama}
                onChange={(event) => setNama(event.target.value)}
                placeholder="Nama lengkap"
                aria-label="Nama lengkap"
            />

            <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="Alamat email"
                aria-label="Alamat email"
            />

            <select
                value={kategori}
                onChange={(event) => setKategori(event.target.value)}
                aria-label="Kategori kontak"
            >
                <option>Teman</option>
                <option>Keluarga</option>
                <option>Kerja</option>
            </select>

            {error && <p className="error-message">{error}</p>}

            <div className="form-actions">
                <button type="submit">
                    {contactEdit ? "Simpan Perubahan" : "Simpan Kontak"}
                </button>

                {contactEdit && (
                    <button type="button" className="cancel-button" onClick={onCancel}>
                        Batal
                    </button>
                )}
            </div>
        </form>
    );
}

export default ContactForm;
