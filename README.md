# 🤖 CVBoosterAI – Analisador Inteligente de Currículos com IA

![Status](https://img.shields.io/badge/Status-Conclu%C3%ADdo-success?style=for-the-badge)
![License](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)

## 💻 Preview

![Preview do CVBoosterAI](./assets/preview1.png)

CVBoosterAI é uma aplicação web que utiliza Inteligência Artificial para analisar currículos automaticamente, fornecendo **feedback estruturado**, **prático e orientado a recrutadores**.

O objetivo do projeto é ajudar candidatos a melhorarem seus currículos com base em clareza, impacto profissional e boas práticas de mercado, simulando uma ferramenta real de RH.

---

## 📸 Visão Geral

O sistema permite:

- Upload de currículos (PDF, DOC, DOCX)
- Extração automática de texto
- Análise inteligente com IA
- Feedback estruturado em seções
- Histórico de análises
- Download do feedback em PDF
- Interface moderna com foco em UX

---

## 🚀 Funcionalidades

### 📄 Análise de Currículo

- Upload de arquivo
- Extração de texto
- Envio do conteúdo para IA
- Feedback formatado com Markdown
- Score final do currículo (0 a 10)

### 🧠 Feedback Inteligente

O feedback é dividido em:

- Resumo Geral
- Pontos Fortes
- Pontos de Melhoria
- Sugestões Práticas
- Score Final

Tudo apresentado de forma clara, objetiva e amigável.

### ⏳ Experiência do Usuário

- Spinner de carregamento durante a análise
- Bloqueio visual durante requisições
- Feedback visual consistente

### 🕘 Histórico de Análises

- Listagem das análises realizadas
- Data e identificação do currículo
- Exclusão individual
- Limpeza completa do histórico
- Persistência via backend

### 📥 Exportação

Download do feedback em PDF

---

## 🛠️ Tecnologias Utilizadas

**Frontend:**

- React
- Tailwind CSS
- React Markdown

**Backend:**

- Node.js
- Express
- Multer (upload de arquivos)
- IA & Processamento
- OpenAI API
- Extração de texto de PDFs e DOCs

---

## 📂 Estrutura do Projeto

```text
📦 cvbooster-ai
┣ 📂 backend
┃ ┣ 📂 routes
┃ ┣ 📂 services
┃ ┗ server.js
┣ 📂 frontend
┃ ┣ 📂 components
┃ ┣ 📂 pages
┃ ┣ 📂 contexts
┃ ┗ main.jsx
┗ README.md
```

---

## ⚙️ Como Executar o Projeto

**Backend:**

```bash
cd backend
npm install
npm start
```

**Frontend:**

```bash
cd frontend
npm install
npm run dev
```

Acesse no navegador:

```text
http://localhost:5173
```

## 📌 Melhorias Futuras

- Autenticação de usuários
- Versionamento de currículos
- Comparação entre versões
- Dashboard com métricas
- Deploy em produção

# ⭐ Se este projeto chamou sua atenção, deixe uma estrela no repositório!
