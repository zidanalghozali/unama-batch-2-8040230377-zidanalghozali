import { useEffect, useState } from "react";
import CustomButton from "./CustomButton";

function SessionTimer() {
    const [detik, setDetik] = useState(0);
    const [aktif, setAktif] = useState(false);

    useEffect(() => {
        if (!aktif) return;

        const interval = setInterval(() => {
            setDetik((sebelumnya) => sebelumnya + 1);
        }, 1000);

        return () => clearInterval(interval);
    }, [aktif]);

    const menit = Math.floor(detik / 60);
    const sisaDetik = detik % 60;

    return (
        <section className="timer-card">
            <h2>Penghitung Waktu Sesi</h2>

            <div className="timer">
                {String(menit).padStart(2, "0")}:
                {String(sisaDetik).padStart(2, "0")}
            </div>

            <p>Status: {aktif ? "Sedang Berjalan" : "Berhenti"}</p>

            <div className="timer-actions">
                <CustomButton onClick={() => setAktif(true)} disabled={aktif}>
                    Mulai
                </CustomButton>

                <CustomButton onClick={() => setAktif(false)} disabled={!aktif}>
                    Jeda
                </CustomButton>

                <CustomButton
                    onClick={() => {
                        setAktif(false);
                        setDetik(0);
                    }}
                >
                    Reset
                </CustomButton>
            </div>
        </section>
    );
}

export default SessionTimer;