# Projeto robertofreitas.net

Estado de referência: 4 de dezembro de 2026, baseado no diagnóstico local do Codex e nas decisões anteriores do artista. Não é uma auditoria independente do código atual.

## Arquitetura
- Astro estático, macOS, projeto ~/Sites/robertofreitas.net. GitHub robertofreitas/robertofreitas.net, branch main; Cloudflare Pages conectado ao repositório, build npm run build, saída dist. Domínio robertofreitas.net; confirmar situação DNS/deploy antes de publicar. Não alterar hospedagem sem autorização.
- Vídeos Bunny Stream; contato futuro via Formspree (endpoint previamente definido: https://formspree.io/f/xvkaepbb). Sem backend próprio planejado nesta etapa.
- src/pages/index.astro e works.astro: duas rotas atuais. src/components/WorkContent.astro e AudioPlayer.astro; src/styles/menu.css.
- src/data/works.json: catálogo ativo (id, title, titleEn, thumbnail, order, categories, year quando disponível). works-archive.json: catálogo reservado. src/data/layouts/<id>.json: blocos de composição. image-dimensions.json: dimensões em pixels; image-captions.json: legendas individuais bilíngues (confirmar nome no código).
- src/content/works/<id>/{pt,en,credits-pt,credits-en}.md; carregamento por import.meta.glob. public/images/thumbnails/ e public/works/<id>/ para mídias web. Originais preservados fora do site, inclusive no NAS.
- public/scripts/language.js, gallery.js, video-control.js, circular-scroll.js; scripts de filtros também nas páginas. WaveSurfer.js e Roboto via npm. Desenvolvimento e build conforme package.json; conferir instrução --background existente e compatibilidade da versão instalada.

## Catálogo
20 obras ativas, 15 com conteúdo desenvolvido segundo diagnóstico do Codex:
Canoa; Cedro vs. Caxeta; Cilindro; Como Desafinar o Coro dos Contentes; Desejo de Preto; Dois Corpos; Estudos sobre Empatia; Oco; Psithurism; Rotor; Sobre Queda ou Desejo de Flutuação; Sonar; Travelling; Três; Três (gravação).

Cinco pendentes, ainda com miniatura de reserva:
- dueto-sujo — Dueto Sujo
- eu-cachorro — Eu Cachorro
- mira — Mira
- maquina-orquestra — Máquina Orquestra
- pintura-e-projecao — Pintura e Projeção

Sete arquivadas, reservadas para outra página futura: bicicleta, cadernos-de-danca, jaca, maquina, maquina-2, noia, sussurros. Preservar arquivos e metadados. Não reintroduzir no catálogo ativo sem pedido. Manto Tupinambá foi retirado anteriormente.

## Fluxo editorial
Para cada obra, receber imagens e vídeos selecionados, conferir nomes, dimensões, orientação e tamanho, propor composição, obter aprovação, registrar layout, textos PT/EN e ficha técnica, testar. Datas e créditos devem ser confirmados pelo artista. Ordem atual provisória; futura interface visual permitirá reorganizar miniaturas. Desejo de Preto: ficha geral aprovada 'Pinturas da série *Desejo de Preto*. Óleo sobre tela, dimensões variadas. 2016–2018.' / 'Paintings from the series *Desire for Black*. Oil on canvas, various dimensions. 2016–2018.' Conferir se textos e ficha foram efetivamente salvos. Conferir substituição da IMG_1251.JPG pela versão web 1134×756 e atualização de dimensões.

## Pendências técnicas identificadas
- Cabeçalho, menu, idiomas e filtros duplicados; listener de scroll com ramos vazios. Limpeza gradual, preservando aparência e comportamento. Evitar refatoração geral antes de testes e aprovação.
- /cv/ e /contact/ ainda ausentes. Criar páginas bilíngues coerentes com o site; formulário de contato via Formspree, sem expor segredos.
- Tradução incompleta em título de aba e alguns alt; revisar sem inventar conteúdo.
- README ainda do template; atualizar documentação e conferir comandos de desenvolvimento/VS Code.
- Rolagem circular pode reiniciar iframes e afetar áudio; testar navegação, categorias, âncoras e mídia. Revisar preferência de volume, pausa manual, visibilidade de vídeos altos, coordenação áudio/vídeo e carregamento lazy/peaks de áudio.
- Conferir mosaico final de Oco e dimensões das imagens; verificar anos e créditos não confirmados diretamente com o artista.
- Revisar mobile, teclado, desempenho, carregamento, erros 404, links, filtros, traduções e build antes da publicação.
- Git: diagnóstico fornecido não inclui git status detalhado; verificar alterações locais e propor checkpoint, sem commit/push automático.

## Próximas etapas propostas
1. Verificar estado atual e consolidar instruções sem modificar o site.
2. Completar cinco obras pendentes e conferir últimas alterações de cabeçalho/rodapé/Índice.
3. Criar CV e Contato; revisar navegação, mídia, responsividade e desempenho.
4. Planejar interface administrativa para edição de textos, créditos, datas, categorias, layouts e ordenação visual por arrastar/soltar, com prévia e publicação explícita. Arquitetura dessa interface ainda não decidida; não implementar sem discussão.
5. Criar página separada para obras arquivadas quando o artista definir seu conceito.
6. Revisar e publicar mediante autorização. Ordem das etapas é proposta, não compromisso definitivo.
