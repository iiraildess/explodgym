import Link from "next/link";

export default function UnidadeCard({ unidade }) {
  return (
    <article className="card">
      {unidade.foto && (
        <div className="cardFoto">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={unidade.foto} alt={`Interior da ${unidade.nome}`} />
        </div>
      )}
      <div className="cardTopo">
        <div>
          <h3 className="cardNome">{unidade.nome}</h3>
          <span className="cardBairro">{unidade.bairro}</span>
        </div>
      </div>
      <p className="cardEndereco">
        {unidade.endereco}
        <br />
        {unidade.cep} · {unidade.cidade}
      </p>
      <p className="cardDescricao">{unidade.descricao}</p>
      <div className="cardMeta">
        <span>
          <strong>Seg–Sex:</strong> 05h às 23h · <strong>Sáb:</strong> 9h–12h e
          16h–19h · <strong>Dom:</strong> 9h–12h
        </span>
        <span>
          <strong>Contato:</strong> {unidade.telefone} · {unidade.email}
        </span>
      </div>
      <div className="cardLinks">
        <Link href={`/unidades/${unidade.slug}`} className="linkSuave">
          Ver detalhes →
        </Link>
        {unidade.instagram_url && (
          <a
            href={unidade.instagram_url}
            target="_blank"
            rel="noreferrer"
            className="linkSuave"
          >
            Instagram {unidade.instagram}
          </a>
        )}
        <a
          href={unidade.google_maps_url}
          target="_blank"
          rel="noreferrer"
          className="linkSuave"
        >
          Como chegar
        </a>
      </div>
    </article>
  );
}
