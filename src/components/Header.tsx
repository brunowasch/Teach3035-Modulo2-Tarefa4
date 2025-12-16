import React from 'react';
import '../App.css';
import logo from '../assets/logo.png';

export function Header() {
    return (
        <>
            <header>
                <img src={logo} alt="Logo" className='logo'/>
                <p>TaskFlow</p>
            </header>
            <div className='subtitle'>
                <p>Gerencie suas tarefas de forma rápida e eficiente!</p>
            </div>
        </>
    )
}