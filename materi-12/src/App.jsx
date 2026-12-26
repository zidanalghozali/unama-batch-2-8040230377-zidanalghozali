
import React, { useState } from "react";
import MentorCard from "./components/MentorCard";
import SessionTimer from "./components/SessionTimer";
import "./App.css";

class Greeting extends React.Component {
    render() {
        return (
            <p className="greeting">
                Selamat belajar! Atur waktumu dan tingkatkan kemampuanmu.
            </p>
        );
    }
}

function App() {
    const [tampilkanTimer, setTampilkanTimer] = useState(true);

    return (
        <main className="container">
            <header>
                <h1>Ruang Belajar Digital</h1>
                <p>Temukan mentor dan kelola waktu belajar dengan mudah.</p>
            </header>

            <Greeting />

            <section>
                <h2>Kenali Mentor Kami</h2>

                <div className="mentor-list">
                    <MentorCard
                        nama="Rizky Maulana"
                        keahlian="Web Development"
                        pengalaman={6}
                        warna="#0f766e"
                    />

                    <MentorCard
                        nama="Nadia Putri"
                        keahlian="UI/UX Design"
                        pengalaman={3}
                        warna="#c2410c"
                    />
                </div>
            </section>

            <section className="timer-section">
                <button
                    className="toggle-button"
                    onClick={() => setTampilkanTimer(!tampilkanTimer)}
                >
                    {tampilkanTimer ? "Sembunyikan Timer" : "Tampilkan Timer"}
                </button>

                {tampilkanTimer && <SessionTimer />}
            </section>
        </main>
    );
}

export default App;
