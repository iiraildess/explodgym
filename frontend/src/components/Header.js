import Link from "next/link";

const LINKS = [
  { href: "/unidades", label: "Unidades" },
  { href: "/planos", label: "Planos" },
  { href: "/horarios", label: "Horários" },
  { href: "/contato", label: "Contato" },
];

export default function Header() {
  return (
    <header className="header">
      <div className="container headerInner">
        <Link href="/" className="logo">
          Explod<span>Gym</span>
        </Link>
        <nav className="nav">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} className="navLink">
              {l.label}
            </Link>
          ))}
          <Link href="/contato" className="navCta">
            Matricule-se
          </Link>
        </nav>
      </div>
    </header>
  );
}
