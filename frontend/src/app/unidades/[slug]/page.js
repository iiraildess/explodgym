import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { getUnidades, getUnidade } from "@/lib/api";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const unidades = await getUnidades();
  const unidade = getUnidade(unidades, slug);
  return { title: unidade?.nome || "Unidade" };
}

export default async function UnidadePage({ params }) {
  const { slug } = await params;
  const unidades = await getUnidades();
  const unidade = unidades.find((u) => u.slug === slug);
  if (!unidade) notFound();

  return (
    <>
      <Header />
      <main>
        <section className="secao" style={{ paddingTop: "4rem" }}>
          <div className="container">
            <span className="cardBairro">{unidade.bairro} · Floriano - PI</span>
            <h1 className="secaoTitulo" style={{ marginTop: "0.4rem" }}>
              {unidade.nome}
            </h1>
            <p className="secaoSub">{unidade.descricao}</p>

            {unidade.foto && (
              <div className="fotoDestaque">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={unidade.foto} alt={`Interior da ${unidade.nome}`} />
              </div>
            )}

            <div className="card" style={{ marginBottom: "2rem", maxWidth: 640 }}>
              <div className="cardEndereco" style={{ fontSize: "1rem" }}>
                <strong>Endereço:</strong> {unidade.endereco}, {unidade.cep} —{" "}
                {unidade.cidade}
                <br />
                <strong>Telefone:</strong> {unidade.telefone}
                <br />
                <strong>E-mail:</strong> {unidade.email}
                <br />
                <strong>Instagram:</strong> {unidade.instagram}
              </div>
              <div className="cardLinks" style={{ marginTop: "1rem" }}>
                <a href={unidade.google_maps_url} target="_blank" rel="noreferrer" className="linkSuave">
                  Como chegar no Google Maps →
                </a>
                {unidade.instagram_url && (
                  <a href={unidade.instagram_url} target="_blank" rel="noreferrer" className="linkSuave">
                    Seguir no Instagram →
                  </a>
                )}
                <a
                  href={`https://wa.me/55${unidade.telefone.replace(/\D/g, "")}`}
                  target="_blank"
                  rel="noreferrer"
                  className="linkSuave"
                >
                  Chamar no WhatsApp →
                </a>
              </div>
            </div>

            <h2 className="secaoTitulo" style={{ fontSize: "1.6rem" }}>
              Horários de <span>funcionamento</span>
            </h2>
            <table className="tabela" style={{ marginBottom: "2.5rem", maxWidth: 560 }}>
              <thead>
                <tr>
                  <th>Dia</th>
                  <th>Horário</th>
                </tr>
              </thead>
              <tbody>
                {unidade.horarios.map((h) => (
                  <tr key={h.dia}>
                    <td>{h.label}</td>
                    <td>
                      {h.fechamento && h.fechamento !== "-"
                        ? `${h.abertura} às ${h.fechamento}`
                        : h.abertura}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <h2 className="secaoTitulo" style={{ fontSize: "1.6rem" }}>
              Planos da <span>{unidade.nome}</span>
            </h2>
            <div className="gridPlanos">
              {unidade.planos.map((p) => (
                <div key={p.nome} className={`plano${p.destaque ? " destaque" : ""}`}>
                  <span className="planoUnidade">{unidade.nome}</span>
                  <h3 className="planoNome">{p.nome}</h3>
                  <span className="planoPreco">{p.preco}</span>
                  <p className="planoDescricao">{p.descricao}</p>
                </div>
              ))}
            </div>

            <div style={{ marginTop: "2.5rem" }}>
              <Link href="/unidades" className="linkSuave">
                ← Voltar para todas as unidades
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
