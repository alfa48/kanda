<div align="center">

# Kanda

**Plataforma gamificada que prepara jovens pré-universitários para a vida académica.**

![React](https://img.shields.io/badge/React_19-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white)
![Gemini](https://img.shields.io/badge/Google_Gemini-8E75B2?style=flat-square&logo=googlegemini&logoColor=white)

</div>

---

## O problema

Muitos estudantes chegam ao exame de acesso sem um plano de estudo e sem forma de medir o progresso. Estudar sozinho cansa e é fácil desistir.

## A solução

O Kanda transforma a preparação num jogo: o estudante resolve desafios, ganha pontos, acompanha a evolução em gráficos e tira dúvidas com um tutor de IA.

## Funcionalidades

- **Gamificação**: pontos, níveis e progresso visível
- **Tutor com IA** (Google Gemini) que explica matéria e responde em Markdown
- **Dashboard** com gráficos de desempenho (Recharts)
- Navegação entre páginas com React Router
- Deploy estático no GitHub Pages

## Stack

| Camada | Tecnologia |
|---|---|
| UI | React 19, TypeScript, Lucide Icons |
| Build | Vite 6 |
| IA | `@google/genai` |
| Gráficos | Recharts |
| Deploy | gh-pages |

## Estrutura

```
├── components/   # componentes reutilizáveis
├── pages/        # ecrãs da aplicação
├── services/     # integração com a IA
├── types.ts      # tipos partilhados
└── mockData.ts   # dados de demonstração
```

## Executar

```bash
git clone https://github.com/alfa48/kanda.git
cd kanda
npm install
echo "GEMINI_API_KEY=a_sua_chave" > .env.local
npm run dev
```

Publicar: `npm run deploy`

---

<p align="center">Feito por <a href="https://github.com/alfa48">Manuel André</a></p>
