import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AdminPanel from "@/components/AdminPanel";

export const metadata = { title: "Admin — Agendamentos" };
export const dynamic = "force-dynamic";

export default function AdminPage() {
  return (
    <>
      <Header />
      <main>
        <section className="secao" style={{ paddingTop: "4rem" }}>
          <div className="container">
            <h1 className="secaoTitulo">
              Agendamentos de <span>matrícula</span>
            </h1>
            <p className="secaoSub">
              Painel interno da Explod Gym. Informe a chave de administrador
              para visualizar os agendamentos recebidos pelo site.
            </p>
            <AdminPanel />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
