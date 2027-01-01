import Link from "next/link";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footerInner">
        <div>
          <div className="logo" style={{ marginBottom: "0.6rem" }}>
            Explod<span>Gym</span>
          </div>
          <p className="footerTexto">
            Academias de musculação em Floriano - PI. Duas unidades para você
            treinar onde for mais conveniente: Cancela e Centro.
          </p>
        </div>
        <nav className="footerLinks">
          <Link href="/unidades">Unidades</Link>
          <Link href="/planos">Planos</Link>
          <Link href="/horarios">Horários</Link>
          <Link href="/contato">Contato</Link>
          <a href="https://wa.me/5585994319500" target="_blank" rel="noreferrer">
            WhatsApp
          </a>
        </nav>
      </div>
      <div className="container">
        <p className="footerBottom">
          © {new Date().getFullYear()} Explod Gym · Floriano - PI · Todos os
          direitos reservados
        </p>
      </div>
    </footer>
  );
}
