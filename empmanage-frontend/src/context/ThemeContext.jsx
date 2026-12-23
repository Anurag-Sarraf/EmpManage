import { useState, useEffect } from 'react';

import ThemeContext from './ThemeContextBase.js';

export function ThemeProvider({ children }) {

    const [theme, setTheme] = useState(() => {

        const savedTheme = localStorage.getItem('theme');

        return savedTheme === 'dark' ? 'dark' : 'light';

    });


    // Apply and save theme

    useEffect(() => {

        document.documentElement.setAttribute(
            'data-theme',
            theme
        );

        document.documentElement.setAttribute(
            'data-bs-theme',
            theme
        );

        localStorage.setItem('theme', theme);

    }, [theme]);


    // Switch between light and dark mode

    const toggleTheme = () => {

        setTheme(previous =>
            previous === 'light' ? 'dark' : 'light'
        );

    };


    return (

        <ThemeContext.Provider
            value={{
                theme,
                toggleTheme
            }}
        >

            {children}

        </ThemeContext.Provider>

    );

}