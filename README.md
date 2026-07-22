<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://ai.google.dev/static/site-assets/images/share-ais-513315318.png" />
</div>

# Chat.Estudo

This contains everything you need to run your app locally.

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Crie o arquivo `.env` a partir de `.env.example` e informe a sua chave em `AI_API_KEY`.
   O provedor padrão é `https://ia.alfst.com.br` e o modelo padrão é `deepseek-chat`.
3. Run the app:
   `npm run dev`

## Docker

Crie um arquivo `.env` usando o exemplo e suba o container passando esse arquivo:

```bash
docker build -t chat-estudo .
docker run --env-file .env -p 3000:3000 chat-estudo
```

A chave fica somente no `.env`, que é ignorado pelo Docker. Em produção, prefira configurar `AI_API_KEY`, `AI_BASE_URL` e `AI_MODEL` diretamente no gerenciador de variáveis de ambiente da sua hospedagem.
