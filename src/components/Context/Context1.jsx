import { createContext, useState } from "react";
import { useContext } from "react";

export const Context1 = createContext()

const Context1Provider = ({ children }) => {
    const [darkMode, setDarkMode] = useState(true)
    return (
        <Context1.Provider value={{darkMode,setDarkMode}}>
            {children}
        </Context1.Provider>
    )
}

export default Context1Provider