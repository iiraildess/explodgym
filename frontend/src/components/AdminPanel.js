"use client";

import { useEffect, useRef, useState } from "react";

const STATUS_LABEL = {
  pendente: "Pendente",
  confirmado: "Confirmado",
  concluido: "Concluído",
  cancelado: "Cancelado",
};

export default function AdminPanel() {
  const [chave, setChave] = useState(() =>
    typeof window !== "undefined"
      ? sessionStorage.getItem("admin_key") || ""
      : ""
  );
  const jaCarregou = useRef(false);
  const [agendamentos, setAgendamentos] = useState(null);
  const [erro, setErro] = useState("");
  const [carregando, setCarregando] = useState(false);

  async function carregar(e, chaveOverride) {
    e?.preventDefault();
    const chaveUsada = chaveOverride ?? chave;
    setCarregando(true);
    setErro("");
    try {
      const res = await fetch("/api/backend/agendamentos", {
        headers: { "X-Admin-Key": chaveUsada },
      });
      if (res.status === 403) {
        setErro("Chave incorreta.");
        setAgendamentos(null);
        return;
      }
      if (!res.ok) throw new Error("Erro ao carregar agendamentos.");
      const data = await res.json();
      setAgendamentos(data);
      sessionStorage.setItem("admin_key", chaveUsada);
    } catch {
      setErro("Não foi possível conectar ao servidor.");
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    if (chave && !jaCarregou.current) {
      jaCarregou.current = true;
      carregar(null, chave);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function handleKeyChange(e) {
    setChave(e.target.value);
  }

  return (
    <div>
      <form className="form" onSubmit={carregar} style={{ marginBottom: "2rem" }}>
        <div className="campo">
          <label htmlFor="adminKey">Chave de administrador</label>
          <input
            id="adminKey"
            type="password"
            value={chave}
            onChange={handleKeyChange}
            placeholder="Digite a chave de acesso"
            required
          />
        </div>
        <button type="submit" className="btn btnPrimario" disabled={carregando}>
          {carregando ? "Carregando..." : "Acessar agendamentos"}
        </button>
        {erro && <p className="formStatus erro">{erro}</p>}
      </form>

      {agendamentos && (
        <>
          <p style={{ color: "var(--texto-fraco)", marginBottom: "1rem" }}>
            {agendamentos.length} agendamento(s) de matrícula encontrado(s)
          </p>
          {agendamentos.length === 0 ? (
            <p className="cardDescricao">Nenhum agendamento ainda.</p>
          ) : (
            <div style={{ overflowX: "auto" }}>
              <table className="tabela">
                <thead>
                  <tr>
                    <th>Nome</th>
                    <th>Telefone</th>
                    <th>Unidade</th>
                    <th>Data/horário preferido</th>
                    <th>Observação</th>
                    <th>Status</th>
                    <th>Agendado em</th>
                  </tr>
                </thead>
                <tbody>
                  {agendamentos.map((a) => (
                    <tr key={a.id}>
                      <td>{a.nome}</td>
                      <td>{a.telefone}</td>
                      <td>{a.unidade}</td>
                      <td>{a.data_horario}</td>
                      <td>{a.mensagem || "—"}</td>
                      <td>{STATUS_LABEL[a.status] || a.status}</td>
                      <td>{new Date(a.criado_em).toLocaleString("pt-BR")}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </>
      )}
    </div>
  );
}
