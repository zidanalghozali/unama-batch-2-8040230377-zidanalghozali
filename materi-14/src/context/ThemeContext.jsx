
import { createContext, useContext, useState } from "react";

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
    const [tema, setTema] = useState("light");

    const toggleTema = () => {
        setTema((sebelumnya) =>
            sebelumnya === "light" ? "dark" : "light"
        );
    };

    return (
        <ThemeContext.Provider value={{ tema, toggleTema }}>
            {children}
        </ThemeContext.Provider>
    );
}

export function useTheme() {
    const context = useContext(ThemeContext);

    if (!context) {
        throw new Error("useTheme harus digunakan di dalam ThemeProvider.");
    }

    return context;
}
