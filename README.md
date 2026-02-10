# Formulário de Cadastro com Preenchimento Automático

Projeto desenvolvido como atividade prática do módulo **M9**, com o objetivo de aplicar conceitos de **Fetch API**, **manipulação do DOM** e **Web Storage API**.

A aplicação permite o cadastro de usuários com preenchimento automático do endereço a partir do **CEP**, utilizando a API pública do **ViaCEP**, além de garantir a persistência dos dados mesmo após o recarregamento da página.

---

## Objetivo do Projeto

- Criar um formulário de cadastro de usuário
- Utilizar a Fetch API para consultar dados de endereço pelo CEP
- Armazenar os dados do formulário no Local Storage
- Restaurar os dados automaticamente ao recarregar a página

---

## Funcionalidades

- Preenchimento automático de endereço ao informar o CEP
- Salvamento automático dos dados no Local Storage
- Persistência das informações após atualizar a página
- Manipulação do DOM com JavaScript puro

---

## Tecnologias Utilizadas

- **HTML5** – Estrutura da aplicação  
- **CSS3** – Estilização da interface  
- **JavaScript (ES6+)** – Lógica da aplicação  
- **Fetch API** – Consumo da API do ViaCEP  
- **Web Storage API (Local Storage)** – Persistência de dados  

---

## Estrutura do Projeto

├── index.html
├── styles.css
└── script.js

---

## Como Funciona

1. O usuário preenche os dados do formulário  
2. Ao sair do campo CEP, a aplicação consulta a API do ViaCEP  
3. Os campos de endereço são preenchidos automaticamente  
4. Todos os dados são salvos no Local Storage  
5. Ao recarregar a página, os dados são restaurados automaticamente  

---

## API Utilizada

- ViaCEP  
  https://viacep.com.br/

---

## Armazenamento de Dados

Os dados do formulário são armazenados no Local Storage do navegador.  
Para visualizar os dados armazenados: F12 → Application → Local Storage

---

## Status do Projeto

Projeto finalizado e totalmente funcional, atendendo a todos os requisitos da atividade.

---

## Autor

Desenvolvido por **Enzo Venturini**