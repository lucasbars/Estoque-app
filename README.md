<h1 align="center">
    <img alt="Controle de Estoque" title="Controle de Estoque" src="public/logo.png" width="120"/>
    <br>
    Controle de Estoque — Frontend
</h1>

<p align="center">
  <a href="#-tecnologias">Tecnologias</a>&nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp;
  <a href="#-projeto">Projeto</a>&nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp;
  <a href="#-screenshots">Screenshots</a>&nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp;
  <a href="#-funcionalidades">Funcionalidades</a>&nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp;
  <a href="#-como-executar">Como executar</a>&nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp;
  <a href="#-estrutura">Estrutura</a>
</p>

<p align="center">
  <img alt="React" src="https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white">
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white">
  <img alt="Vite" src="https://img.shields.io/badge/Vite-7-646CFF?logo=vite&logoColor=white">
  <img alt="TailwindCSS" src="https://img.shields.io/badge/TailwindCSS-4-06B6D4?logo=tailwindcss&logoColor=white">
  <img alt="shadcn/ui" src="https://img.shields.io/badge/shadcn/ui-latest-000000?logo=shadcnui&logoColor=white">
  <img alt="License" src="https://img.shields.io/badge/license-MIT-green">
</p>

<br>

## 🚀 Tecnologias

Esse projeto foi desenvolvido com as seguintes tecnologias:

- [React 19](https://react.dev/) — Biblioteca para construção de interfaces
- [TypeScript](https://www.typescriptlang.org/) — Tipagem estática
- [Vite](https://vitejs.dev/) — Bundler e servidor de desenvolvimento
- [TailwindCSS 4](https://tailwindcss.com/) — Framework CSS utilitário
- [shadcn/ui](https://ui.shadcn.com/) — Componentes de interface acessíveis
- [React Router DOM](https://reactrouter.com/) — Roteamento client-side
- [Axios](https://axios-http.com/) — Cliente HTTP para consumo da API
- [Sonner](https://sonner.emilkowal.ski/) — Notificações toast
- [Lucide React](https://lucide.dev/) — Ícones

---

## 💻 Projeto

O **Frontend de Controle de Estoque** é a interface de um sistema para gerenciamento de produtos e matérias-primas. Permite realizar operações CRUD de produtos e matérias-primas, associar matérias-primas aos produtos e visualizar a sugestão de produção calculada automaticamente pelo sistema.

---

## 📸 Screenshots

<p align="center">
  <a href=".github/images/products.png" target="_blank">
    <img src=".github/images/products.png" width="32%" alt="Produtos">
  </a>
  <a href=".github/images/raw-materials.png" target="_blank">
    <img src=".github/images/raw-materials.png" width="32%" alt="Matérias-Primas">
  </a>
  <a href=".github/images/production.png" target="_blank">
    <img src=".github/images/production.png" width="32%" alt="Sugestão de Produção">
  </a>
</p>

---

## ✨ Funcionalidades

- ✅ CRUD de Produtos
- ✅ CRUD de Matérias-Primas
- ✅ Associação de matérias-primas aos produtos com quantidade
- ✅ Sugestão de produção com base no estoque disponível
- ✅ Priorização por produtos de maior valor
- ✅ Interface responsiva para desktop e mobile
- ✅ Menu hambúrguer no mobile
- ✅ Confirmação antes de excluir registros
- ✅ Notificações toast de sucesso e erro
- ✅ Consumo de API REST separada

---

## 🚀 Como executar

### Pré-requisitos
- Node.js 18+
- NPM
- [API de Controle de Estoque](https://github.com/lucasbars/estoque-api) rodando

### Instalação

```bash
# Clone o repositório
git clone https://github.com/lucasbars/estoque-app.git
cd estoque-app

# Instale as dependências
npm install
```

### Configuração

Certifique-se que a API está rodando em `http://localhost:3000`. Se necessário, atualize a `baseURL` em `src/services/api.ts`:

```typescript
const api = axios.create({
  baseURL: "http://localhost:3000/api",
});
```

### Executar

```bash
# Desenvolvimento
npm run dev

# Build para produção
npm run build
```

Acesse em `http://localhost:5173`

---

## 📁 Estrutura

```
estoque-app/
├── public/
│   └── logo.png
├── src/
│   ├── App.tsx
│   ├── main.tsx
│   ├── index.css
│   ├── components/
│   │   ├── Navbar.tsx
│   │   └── ui/
│   ├── pages/
│   │   ├── ProductsPage.tsx
│   │   ├── RawMaterialsPage.tsx
│   │   └── ProductionPage.tsx
│   ├── services/
│   │   └── api.ts
│   └── lib/
│       └── utils.ts
└── ...
```

---

## 🗺️ Rotas

| Rota | Página | Descrição |
|------|--------|-----------|
| `/` | ProductsPage | CRUD de produtos |
| `/raw-materials` | RawMaterialsPage | CRUD de matérias-primas |
| `/production` | ProductionPage | Sugestão de produção |

---

## 📝 Licença

Esse projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE.md) para mais detalhes.

---

#### Desenvolvido por Lucas Barbosa 💜