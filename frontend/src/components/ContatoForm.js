"use client";

import { useState } from "react";
import { useUnidades } from "@/components/UnidadesContext";

export default function ContatoForm() {
  const unidades = useUnidades();
  const [modo, setModo] = useState("duvida"); // "duvida" | "matricula"
  const [status, setStatus] = useState(null); // "enviando" | "ok" | "erro"
  const [mensagemSucesso, setMensagemSucesso] = useState("");
  const [erro, setErro] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus("enviando");
    setErro("");
    setMensagemSucesso("");
    const form = e.target;

    try {
      if (modo === "matricula") {
        const dados = {
          nome: form.nome.value,
          telefone: form.telefone.value,
          email: form.email.value,
          unidade: form.unidade_matricula.value,
          data_horario: form.data_horario.value,
          mensagem: form.mensagem_matricula.value,
        };
        const res = await fetch("/api/backend/agendamentos/criar", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(dados),
        });
        const body = await res.json().catch(() => ({}));
        if (!res.ok) throw new Error(body.detail || "Erro ao agendar matrícula.");
        setMensagemSucesso(body.detail);
      } else {
        const dados = {
          nome: form.nome.value,
          email: form.email_duvida.value,
          telefone: form.telefone_duvida.value,
          unidade: form.unidade_duvida.value,
          mensagem: form.mensagem_duvida.value,
        };
        const res = await fetch("/api/backend/contato/enviar", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(dados),
        });
        const body = await res.json().catch(() => ({}));
        if (!res.ok) throw new Error(body.detail || "Erro ao enviar mensagem.");
        setMensagemSucesso(body.detail || "Mensagem enviada!");
      }
      setStatus("ok");
      form.reset();
    } catch (err) {
      setStatus("erro");
      setErro(
        err.message === "Failed to fetch"
          ? "Não foi possível conectar ao servidor. Tente pelo WhatsApp."
          : err.message
      );
    }
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <div className="modoToggle">
        <button
          type="button"
          className={`modoBtn${modo === "duvida" ? " ativo" : ""}`}
          onClick={() => setModo("duvida")}
        >
          Tirar dúvida
        </button>
        <button
          type="button"
          className={`modoBtn${modo === "matricula" ? " ativo" : ""}`}
          onClick={() => setModo("matricula")}
        >
          Agendar matrícula
        </button>
      </div>

      {modo === "duvida" ? (
        <>
          <div className="campo">
            <label htmlFor="nome">Nome</label>
            <input id="nome" name="nome" required maxLength={160} />
          </div>
          <div className="campo">
            <label htmlFor="email_duvida">E-mail</label>
            <input id="email_duvida" name="email_duvida" type="email" required />
          </div>
          <div className="campo">
            <label htmlFor="telefone_duvida">Telefone / WhatsApp</label>
            <input id="telefone_duvida" name="telefone_duvida" maxLength={30} />
          </div>
          <div className="campo">
            <label htmlFor="unidade_duvida">Unidade de interesse</label>
            <select id="unidade_duvida" name="unidade_duvida" defaultValue="">
              <option value="">Ambas / não sei</option>
              {unidades.map((u) => (
                <option key={u.slug} value={u.nome}>
                  {u.nome} — {u.bairro}
                </option>
              ))}
            </select>
          </div>
          <div className="campo">
            <label htmlFor="mensagem_duvida">Mensagem</label>
            <textarea
              id="mensagem_duvida"
              name="mensagem_duvida"
              required
              placeholder="Quero saber sobre planos, horários..."
            />
          </div>
        </>
      ) : (
        <>
          <div className="campo">
            <label htmlFor="nome">Nome completo</label>
            <input id="nome" name="nome" required maxLength={160} />
          </div>
          <div className="campo">
            <label htmlFor="telefone">Telefone / WhatsApp</label>
            <input id="telefone" name="telefone" required maxLength={30} />
          </div>
          <div className="campo">
            <label htmlFor="email">E-mail (opcional)</label>
            <input id="email" name="email" type="email" />
          </div>
          <div className="campo">
            <label htmlFor="unidade_matricula">Unidade</label>
            <select id="unidade_matricula" name="unidade_matricula" required defaultValue="">
              <option value="" disabled>
                Selecione a unidade
              </option>
              {unidades.map((u) => (
                <option key={u.slug} value={u.nome}>
                  {u.nome} — {u.bairro}
                </option>
              ))}
            </select>
          </div>
          <div className="campo">
            <label htmlFor="data_horario">Data e horário preferidos</label>
            <input
              id="data_horario"
              name="data_horario"
              required
              maxLength={120}
              placeholder="Ex.: sábado de manhã, segunda após as 18h"
            />
          </div>
          <div className="campo">
            <label htmlFor="mensagem_matricula">Observação (opcional)</label>
            <textarea
              id="mensagem_matricula"
              name="mensagem_matricula"
              placeholder="Ex.: quero fazer avaliação física, sou estudante..."
            />
          </div>
        </>
      )}

      {status === "ok" && mensagemSucesso && (
        <p className="formStatus ok">{mensagemSucesso}</p>
      )}
      {status === "erro" && <p className="formStatus erro">{erro}</p>}

      <button
        type="submit"
        className="btn btnPrimario"
        disabled={status === "enviando"}
        style={{ alignSelf: "flex-start" }}
      >
        {status === "enviando"
          ? "Enviando..."
          : modo === "matricula"
            ? "Agendar matrícula"
            : "Enviar mensagem"}
      </button>
    </form>
  );
}
