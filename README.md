# TrackFlow Frontend

Front-end demonstrativo da plataforma **TrackFlow**, projeto de portfólio de gestão de pedidos, logística e rastreamento de entregas.

## Stack

- React 19
- TypeScript
- Vite
- Tailwind CSS 4

## Como rodar

```bash
npm install
npm run dev
```

Build de produção:

```bash
npm run build
```

## O que já existe

Dashboard em pt-BR com abas:

- **Visão geral** — indicadores, mapa ilustrativo e pedidos recentes.
- **Pedidos** — busca, filtro por status e tabela de pedidos.
- **Rastreio** — consulta pública por código (experimente `TF904797BR`) com linha do tempo.
- **Entregadores** — veículos, avaliação e progresso do dia.

> Todos os dados são fictícios. Este front-end ainda **não** está integrado aos microsserviços.

## Integração futura com os microsserviços

O TrackFlow é um sistema de microsserviços Java/Spring Boot. A integração planejada:

| Serviço | Responsabilidade | Endpoints previstos |
| --- | --- | --- |
| API Gateway | Entrada central e roteamento | — |
| Auth Service | Usuários, login e JWT | `POST /api/auth/register`, `POST /api/auth/login`, `POST /api/auth/refresh` |
| Order Service | Clientes, endereços e pedidos | `POST/GET /api/orders`, `PATCH /api/orders/{id}/status` |
| Delivery Service | Entregas e rastreamento | `POST /api/deliveries`, `GET /api/tracking/{code}` |
| Notification Service | E-mails e notificações | `GET /api/notifications` |

Comunicação assíncrona entre serviços via RabbitMQ e PostgreSQL independente por microsserviço.

Próximos passos: tela de login consumindo o Auth Service, listagem real de pedidos do Order Service e rastreio real do Delivery Service, sempre via API Gateway.
