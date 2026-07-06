/*
  ==========================================================================
  MINHA API DE CHAT — backend que protege sua chave de IA
  ==========================================================================

  O QUE ESTE ARQUIVO FAZ:
  Este é um pequeno servidor. Ele recebe mensagens do seu chat (que roda
  no navegador do usuário), repassa para a OpenAI ou Anthropic usando SUA
  chave de API (guardada aqui no servidor, nunca no navegador), e devolve
  a resposta.

  Fluxo:
  Navegador do usuário → ESTE SERVIDOR → OpenAI/Anthropic → ESTE SERVIDOR → Navegador

  Por que isso é mais seguro que a versão anterior (chave no navegador):
  A chave de API fica apenas aqui, no servidor, guardada como uma
  "variável de ambiente" (configuração secreta que você cadastra no
  painel do Render, não dentro do código). Ninguém que usar seu chat
  consegue ver ou roubar essa chave.

  VOCÊ NÃO PRECISA ENTENDER TODO O CÓDIGO. Basta seguir o guia de
  publicação (arquivo GUIA-PUBLICAR.md) que acompanha este projeto.
*/

const express = require("express");
const cors = require("cors");

const app = express();

// Permite que seu chat (rodando em outro endereço) converse com esta API
app.use(cors());
app.use(express.json());

// Variáveis de ambiente: configuradas no painel do Render, nunca no código
const OPENAI_API_KEY = process.env.OPENAI_API_KEY || "";
const ANTHROPIC_API_KEY = process.env.ANTHROPIC_API_KEY || "";

// Rota simples para verificar se a API está no ar
app.get("/", (req, res) => {
  res.json({ status: "ok", mensagem: "Minha API de chat está funcionando." });
});

// Rota principal: recebe o histórico da conversa e o provedor escolhido
app.post("/chat", async (req, res) => {
  try {
    const { provider, messages } = req.body;

    if (!provider || !messages) {
      return res.status(400).json({ erro: "Faltou 'provider' ou 'messages' no pedido." });
    }

    if (provider === "openai") {
      if (!OPENAI_API_KEY) {
        return res.status(500).json({ erro: "OPENAI_API_KEY não foi configurada no servidor." });
      }
      const respostaTexto = await chamarOpenAI(messages);
      return res.json({ resposta: respostaTexto });
    }

    if (provider === "anthropic") {
      if (!ANTHROPIC_API_KEY) {
        return res.status(500).json({ erro: "ANTHROPIC_API_KEY não foi configurada no servidor." });
      }
      const respostaTexto = await chamarAnthropic(messages);
      return res.json({ resposta: respostaTexto });
    }

    return res.status(400).json({ erro: "Provedor desconhecido. Use 'openai' ou 'anthropic'." });

  } catch (erro) {
    console.error("Erro na rota /chat:", erro);
    return res.status(500).json({ erro: "Erro interno: " + erro.message });
  }
});

async function chamarOpenAI(messages) {
  const resposta = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": "Bearer " + OPENAI_API_KEY
    },
    body: JSON.stringify({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: "Você é um assistente útil e direto, respondendo em português." },
        ...messages
      ]
    })
  });

  if (!resposta.ok) {
    const erroTexto = await resposta.text();
    throw new Error("OpenAI retornou erro " + resposta.status + ": " + erroTexto.slice(0, 200));
  }

  const dados = await resposta.json();
  return dados.choices[0].message.content;
}

async function chamarAnthropic(messages) {
  const resposta = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": ANTHROPIC_API_KEY,
      "anthropic-version": "2023-06-01"
    },
    body: JSON.stringify({
      model: "claude-sonnet-4-6",
      max_tokens: 1024,
      messages: messages
    })
  });

  if (!resposta.ok) {
    const erroTexto = await resposta.text();
    throw new Error("Anthropic retornou erro " + resposta.status + ": " + erroTexto.slice(0, 200));
  }

  const dados = await resposta.json();
  return dados.content[0].text;
}

const PORTA = process.env.PORT || 3000;
app.listen(PORTA, () => {
  console.log("Servidor rodando na porta " + PORTA);
});
