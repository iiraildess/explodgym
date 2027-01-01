# Explod Gym — Site Institucional

Site estático da rede Explod Gym (Floriano - PI), com duas unidades:

- **Explod Gym** — Av. Dr. José Ribamar Pacheco, 387, Cancela
- **Explod Gym 3** — Rua Alfredo Estrela, 195, Centro

## Estrutura

```text
explod-gym/
└── frontend/   # Next.js (App Router) — site 100% estático
```

Não há backend: todas as informações (unidades, horários, planos, contatos)
ficam em `frontend/src/lib/fallback.js`.

## Frontend (Next.js)

```bash
cd frontend
npm install
npm run dev
```

Roda em `http://localhost:3000`.

Páginas: `/` (home), `/unidades`, `/unidades/<slug>`, `/planos`, `/horarios`, `/contato`.

## Contato da academia

- WhatsApp: (89) 99431-9500
- E-mail: explodgym@gmail.com
- Instagram: [@explodgym](https://www.instagram.com/explodgym/) · [@explodgym3](https://www.instagram.com/explodgym3/)

## Deploy

O projeto é um site estático — pode ser deployado direto na Vercel:

1. Importe o repositório no painel da Vercel
2. **Root Directory**: `frontend`
3. Deploy
