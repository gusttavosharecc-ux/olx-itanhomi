# OLX Itanhomi — Site do grupo

Site do grupo de compra e venda **OLX — Itanhomi** (1.055 membros):
anúncios em destaque, categorias, busca, regras do grupo e botão de
anunciar pelo WhatsApp.

## Configuração

No começo do `<script>` do `index.html`:

```js
const WHATSAPP_ADMIN = "5500000000000"; // WhatsApp do administrador (país + DDD + número)
const LINK_GRUPO = "";                  // link de convite do grupo, quando tiver
```

Os anúncios ficam na lista `anuncios`. Para adicionar um, copie um bloco
e troque categoria, foto, título, descrição, preço e WhatsApp do anunciante.

## Publicação

Site estático (um `index.html` + fotos). Funciona no GitHub Pages e na
Vercel sem nenhuma configuração extra.

## Contas, chat e anúncios (versão demonstração)

- Cadastro com nome, telefone, foto de perfil e código de confirmação.
  Nesta versão o código aparece na tela (demonstração): para SMS de verdade
  é preciso ligar um servidor (Firebase Auth ou Twilio).
- Chat geral, publicação de anúncios com foto/vídeo, preço e estado
  (novo/usado) e área de administradores (senha inicial: `admin`, com
  opção de adicionar administradores por telefone).
- Nesta versão os dados ficam salvos no aparelho de cada visitante
  (localStorage). Para todo mundo ver os mesmos anúncios e conversar no
  mesmo chat, o próximo passo é ligar um banco de dados online
  (Firebase/Supabase, plano gratuito).
