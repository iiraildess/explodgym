import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Features from "@/components/Features";
import UnidadeCard from "@/components/UnidadeCard";
import { getUnidades } from "@/lib/api";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function Home() {
  const unidades = await getUnidades();

  return (
    <>
      <Header />
      <main>
        <section className="hero">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="heroFoto"
            src="/fotos/explod-gym.png"
            alt="Interior da Explod Gym"
          />
          <div className="container">
            <h1 className="heroTitulo">
              Explod<span style={{ color: "var(--accent)" }}>Gym</span>
              <br />
              <em>Treine sem limites</em>
            </h1>
            <p className="heroSub">
              Duas unidades em Floriano - PI com estrutura completa de
              musculação, horários flexíveis e o melhor custo-benefício da
              cidade. Escolha a unidade mais perto de você.
            </p>
            <div className="heroAcoes">
              <Link href="/unidades" className="btn btnPrimario">
                Conhecer as unidades
              </Link>
              <Link href="/contato" className="btn btnSecundario">
                Falar no WhatsApp
              </Link>
            </div>
          </div>
        </section>

        <section className="secao">
          <div className="container">
            <h2 className="secaoTitulo">
              Nossas <span>unidades</span>
            </h2>
            <p className="secaoSub">
              Uma no Cancela e outra no Centro de Floriano. Qualquer uma delas
              tem a mesma estrutura e qualidade.
            </p>
            <div className="gridUnidades">
              {unidades.map((u) => (
                <UnidadeCard key={u.slug} unidade={u} />
              ))}
            </div>
          </div>
        </section>

        <Features />

        <section className="ctaFinal">
          <div className="container">
            <h2>Pronto para começar?</h2>
            <p>
              Tire suas dúvidas ou agende uma visita em qualquer uma das
              unidades. Matricula rápida e sem complicação.
            </p>
            <Link href="/contato" className="btn btnPrimario">
              Entrar em contato
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
