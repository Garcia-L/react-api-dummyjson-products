import { useEffect, useState } from 'react'
import styles from './styles/Header.module.css'

export default function Header({ setSearch }) {

    const [inputValue, setInputValue] = useState("");

    useEffect(() => {

        const timeOutId = setTimeout( () => {
            setSearch(inputValue)
        }, 1000);

        return () => clearTimeout(timeOutId);
    }, [inputValue]
    )

    return (
        <header>
            <span className={styles.logo}>Luis Garcia/React</span>

            <input className={styles.inputBusqueda} type="text" placeholder='Buscar'
                onChange={ (e) => setInputValue( e.target.value )}
            />
        </header>
    )
};