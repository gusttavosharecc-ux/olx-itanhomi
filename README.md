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
