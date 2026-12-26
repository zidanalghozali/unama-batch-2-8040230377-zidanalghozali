function MentorCard({ nama, keahlian, pengalaman, warna }) {
    return (
        <div className="mentor-card" style={{ borderTop: `5px solid ${warna}` }}>
            <div className="mentor-avatar">{nama.charAt(0)}</div>
            <h3>{nama}</h3>
            <p>{keahlian}</p>
            <span>{pengalaman} tahun pengalaman</span>
        </div>
    );
}

export default MentorCard;