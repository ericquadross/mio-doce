# Mio Doces

Projeto de Desenvolvimento de Aplicações I feito com HTML, CSS e JavaScript.

Para abrir no computador, extraia o ZIP e abra `dist/index.html` no navegador. As páginas e o carrossel funcionam localmente. Os links do WhatsApp e do Instagram precisam de internet.

## Páginas

- `dist/index.html` tem a apresentação da Mio Doces e o carrossel de três fotos.
- `dist/doces.html` apresenta os sabores e os preços por categoria.
- `dist/personalizados.html` mostra exemplos em uma galeria de fotos.
- `dist/contato.html` reúne as informações para encomendar e os links de contato.

As quatro páginas usam `dist/styles.css` e imagens locais na pasta `dist/assets`. Para publicar em um servidor estático, use o conteúdo da pasta `dist`.

## Para explicar na defesa

- **HTML:** o menu usa links relativos para abrir os outros arquivos HTML. O `viewport` ajusta a largura da página à tela e o `favicon.ico` aparece na aba.
- **CSS:** o Flexbox organiza o menu, o carrossel e os cartões. As media queries ajustam a quantidade de cartões por linha e colocam a foto ao lado do texto da Home no desktop.
- **JavaScript:** `home.js` escuta o clique dos botões. A função `showSlide` esconde a foto atual, muda o índice e mostra a próxima foto. O `if` e o `else if` fazem o carrossel voltar ao início ou ir para a última foto.

Site publicado: https://mio-doce.vercel.app
