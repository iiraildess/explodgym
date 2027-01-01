import Header from "@/components/Header";
import Footer from "@/components/Footer";
import UnidadeCard from "@/components/UnidadeCard";
import { getUnidades } from "@/lib/api";

export const metadata = { title: "Unidades" };
export const dynamic = "force-dynamic";

export default async function UnidadesPage() {
  const unidades = await getUnidades();

  return (
    <>
      <Header />
      <main>
        <section className="secao" style={{ paddingTop: "4rem" }}>
          <div className="container">
            <h1 className="secaoTitulo">
              Nossas <span>unidades</span>
            </h1>
            <p className="secaoSub">
              Duas academias em Floriano - PI. Escolha a mais conveniente para
              a sua rotina e venha treinar.
            </p>
            <div className="gridUnidades">
              {unidades.map((u) => (
                <UnidadeCard key={u.slug} unidade={u} />
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
