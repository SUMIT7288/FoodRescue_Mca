
import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {

    const [user, setUser] = useState(() => {
        try {
            return JSON.parse(
                localStorage.getItem("foodrescue_user") || "null"
            );
        } catch {
            return null;
        }
    });

    const login = (userData) => {
        localStorage.setItem(
            "foodrescue_user",
            JSON.stringify(userData)
        );

        setUser(userData);
    };

    const logout = () => {
        localStorage.removeItem("foodrescue_user");
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    return useContext(AuthContext);
}
