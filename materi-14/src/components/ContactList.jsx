
function ContactList({ contacts, onEdit, onDelete }) {
    if (contacts.length === 0) {
        return (
            <div className="empty-state">
                <h3>Belum ada kontak</h3>
                <p>Tambahkan kontak untuk mulai mengelola buku alamatmu.</p>
            </div>
        );
    }

    return (
        <div className="contact-list">
            {contacts.map((contact) => (
                <article className="contact-card" key={contact.id}>
                    <div className="contact-avatar">
                        {contact.nama.charAt(0).toUpperCase()}
                    </div>

                    <div className="contact-info">
                        <h3>{contact.nama}</h3>
                        <p>{contact.email}</p>
                        <span className="category">{contact.kategori}</span>
                    </div>

                    <div className="contact-actions">
                        <button
                            type="button"
                            className="edit-button"
                            onClick={() => onEdit(contact)}
                        >
                            Edit
                        </button>

                        <button
                            type="button"
                            className="delete-button"
                            onClick={() => onDelete(contact.id)}
                        >
                            Hapus
                        </button>
                    </div>
                </article>
            ))}
        </div>
    );
}

export default ContactList;
