# Guia: Publicar Sua API de Chat (sem usar terminal)

Este guia te leva do zero até ter sua própria API rodando na internet, protegendo sua chave de IA. Leva cerca de 10 minutos.

## O que você vai fazer

1. Colocar o código (`server.js` e `package.json`) num repositório do GitHub
2. Conectar esse repositório ao Render (hospedagem gratuita)
3. Colar sua chave de API num campo protegido do Render
4. Copiar o endereço gerado e colar no `chat.html`

---

## Passo 1 — Criar conta no GitHub (se ainda não tiver)

1. Acesse **github.com** e crie uma conta gratuita
2. Clique em **"New repository"** (Novo repositório)
3. Dê um nome, por exemplo `minha-api-chat`
4. Marque como **Public** ou **Private** (tanto faz)
5. Clique em **"Create repository"**
6. Na página do repositório, clique em **"uploading an existing file"** (enviar arquivo existente)
7. Arraste os dois arquivos `server.js` e `package.json` para lá
8. Clique em **"Commit changes"** (Salvar alterações)

Pronto — seu código está no GitHub, sem precisar de terminal.

---

## Passo 2 — Criar conta no Render

1. Acesse **render.com** e crie uma conta gratuita (pode entrar com sua conta do GitHub, é mais rápido)
2. No painel, clique em **"New +"** → **"Web Service"**
3. Escolha **"Build and deploy from a Git repository"**
4. Conecte sua conta do GitHub e selecione o repositório `minha-api-chat`

---

## Passo 3 — Configurar o serviço

Na tela de configuração, preencha:

- **Name**: minha-api-chat (ou o nome que preferir)
- **Region**: a mais próxima de você
- **Branch**: main
- **Runtime**: Node
- **Build Command**: `npm install`
- **Start Command**: `npm start`
- **Instance Type**: Free

---

## Passo 4 — Adicionar sua chave de API (com segurança)

Ainda na tela de configuração, procure a seção **"Environment Variables"** (Variáveis de ambiente) e clique em **"Add Environment Variable"**.

Adicione uma das opções (ou ambas):

| Key | Value |
|---|---|
| `OPENAI_API_KEY` | sua chave da OpenAI |
| `ANTHROPIC_API_KEY` | sua chave da Anthropic |

Essa é a parte importante: a chave fica guardada aqui, dentro do Render, e nunca aparece no código nem no navegador de quem usa o chat.

Clique em **"Create Web Service"**.

---

## Passo 5 — Aguardar e copiar o endereço

O Render vai instalar e ligar seu servidor automaticamente (leva 1-3 minutos). Quando terminar, você verá no topo da página um endereço parecido com:

```
https://minha-api-chat.onrender.com
```

Copie esse endereço.

---

## Passo 6 — Conectar o chat à sua API

1. Abra o arquivo `chat.html` no navegador
2. Cole o endereço copiado no campo "Endereço da sua API"
3. Escolha o provedor (OpenAI ou Anthropic) — precisa ter cadastrado a chave correspondente no Passo 4
4. Clique em "Salvar" e comece a conversar

---

## Avisos importantes

- **Plano gratuito "dorme"**: no plano free do Render, o servidor "dorme" depois de alguns minutos sem uso. A primeira mensagem depois de um tempo parado pode demorar 30-50 segundos para responder — é normal, o servidor está "acordando".
- **Nunca coloque a chave no código**: sempre use o campo "Environment Variables" do Render, nunca escreva a chave direto no `server.js`.
- **Se algo der errado**: acesse a aba "Logs" do seu serviço no Render para ver mensagens de erro detalhadas.
