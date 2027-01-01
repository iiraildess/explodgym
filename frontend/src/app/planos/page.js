import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { getUnidades } from "@/lib/api";

export const metadata = { title: "Planos" };
export const dynamic = "force-dynamic";

export default async function PlanosPage() {
  const unidades = await getUnidades();
  const planos = unidades.flatMap((u) =>
    u.planos.map((p) => ({ ...p, unidade: u.nome, slug: u.slug }))
  );

  return (
    <>
      <Header />
      <main>
        <section className="secao" style={{ paddingTop: "4rem" }}>
          <div className="container">
            <h1 className="secaoTitulo">
              Nossos <span>planos</span>
            </h1>
            <p className="secaoSub">
              Opções para todos os perfis. Preços sob consulta — fale com a
              unidade de sua preferência pelo WhatsApp.
            </p>
            <div className="gridPlanos">
              {planos.map((p, i) => (
                <div
                  key={`${p.unidade}-${p.nome}-${i}`}
                  className={`plano${p.destaque ? " destaque" : ""}`}
                >
                  <span className="planoUnidade">{p.unidade}</span>
                  <h3 className="planoNome">{p.nome}</h3>
                  <span className="planoPreco">{p.preco}</span>
                  <p className="planoDescricao">{p.descricao}</p>
                </div>
              ))}
            </div>
            <p
              className="secaoSub"
              style={{ marginTop: "2rem", marginBottom: 0 }}
            >
              Consulte os demais planos no nosso whatsapp ou indo até uma das
              academias.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
