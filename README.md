# Consult Credit Frontend Application

![Angular](https://img.shields.io/badge/Frontend-Angular-red.svg)
![TypeScript](https://img.shields.io/badge/Language-TypeScript-blue.svg)
![Nginx](https://img.shields.io/badge/Web%20Server-Nginx-yellowgreen.svg)
---

## 📄 Sobre o Projeto

Este projeto é a aplicação **frontend** da solução Consult Credit, desenvolvida em **Angular**. Ele permiti a consulta e visualização de informações de crédito. A aplicação é servida por um contêiner **Nginx**, que também atua como proxy reverso para as chamadas à API do backend.

Esse projeto é a segunda parte do desafio, a primeira parte e a API backend, está descrito no repositório desse [link aqui](https://github.com/JoelMarSDS/consult-credit).


### Projetos adicionais:

* Backend: [consult-credit](https://github.com/JoelMarSDS/consult-credit)
* Docker Compose: [work](https://github.com/JoelMarSDS/work)
---

## 🚀 Tecnologias Utilizadas

O frontend é construído com as seguintes tecnologias:

* **Node 20**
* **Angular**
* **TypeScript**
* **NPM**
* **Nginx**
---

## 📦 Estrutura do Projeto

`consult-credit-app`: É composto por uma tela e componentes para visualização de dados.

---

## ⚙️ Configuração Local e Execução

Para rodar o frontend em sua máquina local, você pode usar o ambiente Node.js/Angular CLI diretamente ou conteinerizá-lo com Docker.

### Pré-requisitos

* Node.js (versão 20.x ou compatível com Angular) e npm instalados.
* Angular CLI instalado globalmente (`npm install -g @angular/cli`).
* O serviço de backend deve estar em execução e acessível (por exemplo, em `http://localhost:8080/api`).

> #### 💡 Dica: Antes de executar os passos a seguir aqui vai uma dica!
> 
> **Executar ambiente completo com Docker Compose(Opional)**:
> 
> Caso queira apenas testar o funcionamento do projeto completo, com PostgrSQL, Zookeeper, Kafka, Kafka-UI, backend e frontend, basta ir no Repositório do Docker Compose ([link aqui](https://github.com/)) e seguir as instruções descritas no README.

### 1. Execução com Angular CLI (para Desenvolvimento)

1.  **Clone o repositório:**
    ```bash
    git clone https://github.com/user/repository.git
    ```
1.  **Navegue até o diretório do projeto frontend:**
    ```bash
    cd consult-credit-app
    ```

2.  **Instale as dependências:**
    ```bash
    npm install
    ```

4.  **Inicie o servidor de desenvolvimento:**
    ```bash
    npm run dev
    ```
    A aplicação estará disponível em `http://localhost:4200`.

## 💡 Observações Importantes

* **Comunicação com o Backend:** A aplicação Angular se comunica com o backend através do Nginx, que atua como um proxy reverso. Essas configurações são exclusivas para o embiente contruido com o Docker Compose nesse [link aqui](https://github.com/).
---

## 🤝 Contribuição

Contribuições são bem-vindas! Sinta-se à vontade para abrir issues, sugerir melhorias ou enviar pull requests.

---
