"use client";
import { createContext, useContext, useState } from 'react';

// Jhola means Bag.
const JholaContext = createContext({
    jhola: [],
    dhuka_jhola_te: () => {},
    faka_koro: () => {}
});

export const JholaProvider = ({ children }) => {
    // state name: jhola
    const [jhola, setJhola] = useState([]);

    // Add item to jhola
    const dhuka_jhola_te = (item) => {
        // We push new item.
        // Array spread operator is magic.
        const notun_jhola = [...jhola, item];
        setJhola(notun_jhola);
        alert(item.nam + " dhukse! (Added)");
    };

    // Clear jhola
    const faka_koro = () => {
        setJhola([]); // empty array like my brain
    };

    const value = {
        jhola,
        dhuka_jhola_te,
        faka_koro
    };

    return (
        <JholaContext.Provider value={value}>
            {children}
        </JholaContext.Provider>
    );
};

// Hook to use jhola
export const useJhola = () => {
    return useContext(JholaContext);
};
