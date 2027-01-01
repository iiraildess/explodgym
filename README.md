# Explod Gym — Site Institucional

Site da rede Explod Gym (Floriano - PI), com duas unidades:

- **Explod Gym** — Av. Dr. José Ribamar Pacheco, 387, Cancela
- **Explod Gym 3** — Rua Alfredo Estrela, 195, Centro

## Estrutura

```text
explod-gym/
├── backend/    # Django + DRF (API: unidades, planos, horários, contato)
└── frontend/   # Next.js (App Router)
```

## Backend (Django)

```bash
cd backend
python3 -m venv venv
./venv/bin/pip install -r requirements.txt
./venv/bin/python manage.py migrate   # já inclui seed das unidades/planos/horários
./venv/bin/python manage.py runserver 8000
```

API disponível em `http://localhost:8000/api/`:

- `GET /api/unidades/` — lista unidades com horários e planos
- `GET /api/unidades/<slug>/` — detalhe de uma unidade
- `POST /api/contato/enviar/` — envia mensagem de contato (salva no banco)

Admin em `http://localhost:8000/admin/` para gerenciar unidades, planos e mensagens recebidas.

### Painel de agendamentos (frontend)

A rota `/admin` do frontend lista os agendamentos de matrícula recebidos pelo formulário de `/contato`. O acesso exige a chave definida em `ADMIN_API_KEY` no backend (padrão: `explod-admin-2026`).

## Frontend (Next.js)

```bash
cd frontend
npm install
npm run dev
```

Roda em `http://localhost:3000` (ou `-p 3100` se a porta estiver ocupada).

O frontend busca os dados em `DJANGO_URL` (padrão `http://localhost:8000`) e usa dados de fallback em `src/lib/fallback.js` se o backend estiver fora.

Páginas: `/` (home), `/unidades`, `/unidades/<slug>`, `/planos`, `/horarios`, `/contato`.

## Contato da academia

- WhatsApp: (89) 99431-9500
- E-mail: explodgym@gmail.com
- Instagram: [@explodgym](https://www.instagram.com/explodgym/) · [@explodgym3](https://www.instagram.com/explodgym3/)
