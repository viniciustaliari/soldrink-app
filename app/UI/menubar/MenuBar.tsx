"use client";

import { useState } from 'react';
import Style from './MenuBar.module.css';
import Link from 'next/link';
import Image from "next/image";

export default function MenuBar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className={Style.menuBar}>
      <Link href="../">
        <Image src="/img/logo.png" alt="Logo Soldrink" width={100} height={50} />
      </Link>

      <button 
        className={Style.burgerButton}
        onClick={() => setOpen(!open)}
        aria-label="Abrir menú"
      >
        <span className={`${Style.burgerLine} ${open ? Style.line1Open : ""}`}></span>
        <span className={`${Style.burgerLine} ${open ? Style.line2Open : ""}`}></span>
        <span className={`${Style.burgerLine} ${open ? Style.line3Open : ""}`}></span>
      </button>

      <ul className={`${Style.menuItems} ${open ? Style.menuOpen : ''}`}>
        <li><Link href="../productos">Productos</Link></li>
        <li><Link href="../nosotros">Nosotros</Link></li>
        <li><Link href="#formulario">Contacto</Link></li>
        {/* <li><Link href="/">Idioma</Link></li> */}
      </ul>
    </nav>
  );
}
