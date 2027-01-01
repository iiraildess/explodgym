import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ContatoForm from "@/components/ContatoForm";
import { UnidadesProvider } from "@/components/UnidadesContext";
import { getUnidades } from "@/lib/api";

export const metadata = { title: "Contato" };
export const dynamic = "force-dynamic";

export default async function ContatoPage() {
  const unidades = await getUnidades();

  return (
    <UnidadesProvider unidades={unidades}>
      <Header />
      <main>
        <section className="secao" style={{ paddingTop: "4rem" }}>
          <div className="container">
            <h1 className="secaoTitulo">
              Fale <span>conosco</span>
            </h1>
            <p className="secaoSub">
              Tire dúvidas sobre planos, horários ou matrícula. Também é
              possível chamar direto no WhatsApp.
            </p>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
                gap: "2rem",
                alignItems: "start",
              }}
            >
              <ContatoForm />

              <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                <div className="card">
                  <h3 className="cardNome">WhatsApp</h3>
                  <p className="cardEndereco">(89) 99431-9500</p>
                  <div className="cardLinks">
                    <a
                      href="https://wa.me/5585994319500"
                      target="_blank"
                      rel="noreferrer"
                      className="btn btnPrimario"
                    >
                      Chamar no WhatsApp
                    </a>
                  </div>
                </div>
                <div className="card">
                  <h3 className="cardNome">E-mail</h3>
                  <p className="cardEndereco">explodgym@gmail.com</p>
                </div>
                {unidades.map((u) => (
                  <div key={u.slug} className="card">
                    <h3 className="cardNome">{u.nome}</h3>
                    <p className="cardEndereco">
                      {u.endereco}, {u.cep} — {u.cidade}
                    </p>
                    {u.instagram_url && (
                      <div className="cardLinks">
                        <a
                          href={u.instagram_url}
                          target="_blank"
                          rel="noreferrer"
                          className="linkSuave"
                        >
                          Instagram {u.instagram} →
                        </a>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </UnidadesProvider>
  );
}
