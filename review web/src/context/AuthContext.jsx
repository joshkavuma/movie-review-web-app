import {createContext, useState, useContext} from 'react'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
     const [user, setUser] = useState(null)

     const signUp = (email, password, username, age, gender) => {
         const newUser = {
         email,
         password,
         username,
         age,
         gender
  };

        localStorage.setItem("user", JSON.stringify(newUser));
        setUser(newUser);
     }

     const login = (email, password) => {
        const storedUser = JSON.parse(localStorage.getItem("user"));
        if (storedUser && storedUser.email === email && storedUser.password === password) {
            setUser(storedUser);
            return true; 
        }
        return false;
     }

     return (
        <AuthContext.Provider value={{ user, signUp, login }}>
            {children}
        </AuthContext.Provider>
     );
}

export function useAuth() {
    return useContext(AuthContext)

    return context;
}