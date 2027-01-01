"use client";

import Link from "next/link";
import { useState } from "react";

const LINKS = [
  { href: "/unidades", label: "Unidades" },
  { href: "/planos", label: "Planos" },
  { href: "/horarios", label: "Horários" },
  { href: "/contato", label: "Contato" },
];

export default function Header() {
  const [aberto, setAberto] = useState(false);

  return (
    <header className="header">
      <div className="container headerInner">
        <Link href="/" className="logo" onClick={() => setAberto(false)}>
          Explod<span>Gym</span>
        </Link>

        <button
          className="menuBtn"
          aria-label={aberto ? "Fechar menu" : "Abrir menu"}
          aria-expanded={aberto}
          onClick={() => setAberto((v) => !v)}
        >
          <span className={aberto ? "linha l1 fecha" : "linha l1"} />
          <span className={aberto ? "linha l2 fecha" : "linha l2"} />
          <span className={aberto ? "linha l3 fecha" : "linha l3"} />
        </button>

        <nav className={`nav${aberto ? " aberto" : ""}`}>
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="navLink"
              onClick={() => setAberto(false)}
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="/contato"
            className="navCta"
            onClick={() => setAberto(false)}
          >
            WhatsApp
          </Link>
        </nav>
      </div>
    </header>
  );
}
