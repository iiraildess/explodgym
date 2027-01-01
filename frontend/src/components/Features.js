const ICONES = {
  halteres: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6.5 6.5v11M3.5 9v6M17.5 6.5v11M20.5 9v6M6.5 12h11" />
    </svg>
  ),
  relogio: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  ),
  escudo: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3z" />
      <path d="M9 12l2 2 4-4" />
    </svg>
  ),
  pessoas: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2" />
      <circle cx="10" cy="7" r="4" />
      <path d="M21 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  ),
};

const FEATURES = [
  {
    icone: "halteres",
    titulo: "Estrutura completa",
    texto:
      "Ampla variedade de máquinas de musculação, com manutenção e atualizações constantes.",
  },
  {
    icone: "relogio",
    titulo: "Horários flexíveis",
    texto:
      "De segunda a sexta até as 23h, sábado em dois turnos e domingo de manhã. Tem horário pra todo mundo.",
  },
  {
    icone: "escudo",
    titulo: "Custo-benefício",
    texto:
      "Avaliada pelos alunos como a melhor opção de Floriano em qualidade, horários e variedade de aparelhos.",
  },
  {
    icone: "pessoas",
    titulo: "Duas unidades",
    texto:
      "Escolha a unidade do Cancela ou do Centro e treine na que ficar mais perto da sua rotina.",
  },
];

export default function Features() {
  return (
    <section className="secao">
      <div className="container">
        <h2 className="secaoTitulo">
          Por que a <span>Explod Gym</span>?
        </h2>
        <p className="secaoSub">
          Mais do que uma academia: um ambiente amplo, arejado e organizado,
          pensado para quem leva o treino a sério.
        </p>
        <div className="features">
          {FEATURES.map((f) => (
            <div key={f.titulo} className="feature">
              <div className="featureIcone">{ICONES[f.icone]}</div>
              <h3 className="featureTitulo">{f.titulo}</h3>
              <p className="featureTexto">{f.texto}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
