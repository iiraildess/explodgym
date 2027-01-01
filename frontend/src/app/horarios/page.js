import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { getUnidades } from "@/lib/api";

export const metadata = { title: "Horários" };
export const dynamic = "force-dynamic";

export default async function HorariosPage() {
  const unidades = await getUnidades();

  return (
    <>
      <Header />
      <main>
        <section className="secao" style={{ paddingTop: "4rem" }}>
          <div className="container">
            <h1 className="secaoTitulo">
              Horários de <span>funcionamento</span>
            </h1>
            <p className="secaoSub">
              Funcione de segunda a domingo. Confira os horários de cada
              unidade abaixo.
            </p>

            {unidades.map((u) => (
              <div key={u.slug} style={{ marginBottom: "3rem" }}>
                <h2 className="secaoTitulo" style={{ fontSize: "1.5rem" }}>
                  {u.nome} <span style={{ fontSize: "0.9rem", color: "var(--texto-fraco)" }}>— {u.bairro}</span>
                </h2>
                <table className="tabela" style={{ maxWidth: 560 }}>
                  <thead>
                    <tr>
                      <th>Dia</th>
                      <th>Horário</th>
                    </tr>
                  </thead>
                  <tbody>
                    {u.horarios.map((h) => (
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
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
