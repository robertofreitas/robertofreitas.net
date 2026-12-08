# Revisão documental do portfólio

Prévia de revisão em [127.0.0.1:4321](http://127.0.0.1:4321/).

## Autoria e categorias

- Canoa e Oco passam a identificar Paloma Bosquê e Roberto Freitas como coautores, na ordem solicitada. A ficha de Canoa volta a identificar o tronco de árvore fossilizado.
- Máquina Orquestra, Sonar e Três (gravação) usam a mesma apresentação, com a ordem anterior dos autores. Na versão inglesa, a conjunção é «and».
- As obras com data documentada apresentam título, ano ou período em linha própria e autoria quando compartilhada. Em Pintura e Projeção, o cabeçalho indica 2013–2018 para a série e a ficha mantém 2012 para Passa e pula.
- Escultura / Sculpture foi adicionada a Canoa, Oco e Sonar além das categorias anteriores. O catálogo de categorias é compartilhado pelas duas páginas. Categorias sem obras ativas ficam fora dos menus. Desenho permanece cadastrado.
- #nóia continua no catálogo de arquivo. Registrei Manuel Carvalho e Roberto Freitas como coautores no arquivo. A ordem oficial dos nomes pode ser confirmada na preparação da obra para publicação.

## Fichas e histórico

- As fichas técnicas em português e inglês ficam no final das 21 obras, sob «Histórico e documentação» / «Exhibition history and documentation». A revisão reuniu datas que estavam nas fichas com os cabeçalhos correspondentes, evitou repetições, preservou os materiais e padronizou unidades e a pontuação onde havia discrepâncias. Dimensões continuam com × e cm. As durações de Três (gravação) continuam em minutos e segundos.
- Registros diretamente associados às obras foram extraídos do CV e das fichas para Psithurism, Máquina Orquestra, Três, Sonar, Três (gravação), Dueto Sujo, Cedro vs. Caxeta, Como Desafinar o Coro dos Contentes e Desejo de Preto. A residência de Sobre Queda está identificada no próprio texto da obra. Os registros mais extensos são recolhíveis.
- O catálogo documental aceita exposições, apresentações, residências, comissionamentos, apoios, financiamento, acervo, fotografia, produção, dimensões e duração. As entradas podem registrar ano, nome, instituição e local, com campos em inglês quando necessários. Os textos técnicos e créditos extensos continuam nos Markdown bilíngues.
- Três e Três (gravação) têm links recíprocos. A instalação mantém 2011–2016 e suas apresentações de 2013, 2015 e 2016. O registro usa 2019, ano das performances gravadas e do concerto de lançamento documentado no CV.
- O campo da mini bio na página CV é opcional em cada idioma. A biografia aprovada que já estava publicada e o currículo em ambos os idiomas foram preservados.
- A ordem das obras, os textos artísticos salvo a frase atualizada de Eu Cachorro, os títulos, as miniaturas e seus espaçamentos, as âncoras, os layouts de mídia, os embeds e os mecanismos de reprodução e expansão continuam como na versão anterior. A documentação ocupa uma seção nova no fim dos trabalhos.
- Links com uma categoria incompatível agora mostram a obra solicitada no índice contínuo geral. Links com uma categoria válida e compatível preservam o filtro no botão Índice. Foram registradas as dimensões em pixels de duas imagens de Sonar para reservar espaço antes de carregarem.

## Confirmações incorporadas

| Obra | Atualização |
| --- | --- |
| Galáxias | Período confirmado como 2023–presente em português e 2023–present em inglês. A ficha mantém a informação de que a série continua em desenvolvimento. |
| Sonar | Criação e desenvolvimento de 2016 a 2018. Mantidos o registro da apresentação na Funarte em 2017 e o comissionamento pelo Itaú Cultural. |
| Máquina Orquestra | Desenvolvimento de 2014 a 2018. O histórico bilíngue passou a incluir a performance no Pivô, em São Paulo, em 2014, e a exposição e a performance no MASC, em Florianópolis, em 2017. As datas seguem o currículo, com 2017 também confirmado pelo catálogo original. As legendas dos dois conjuntos foram corrigidas. Os nomes de arquivo e de pasta foram preservados. |
| Três (gravação) | Acrescentado o crédito de captação e produção musical a O Grivo nos dois idiomas. Autoria compartilhada, faixas, durações e demais informações preservadas. |
| Pintura e Projeção | Desenvolvimento da série de 2013 a 2018. Mantido 2012 na ficha de Passa e pula, conforme indicado. |
| Dois Corpos | Ano da obra confirmado como 2016. O relato autobiográfico permanece integral e sem data de escrita atribuída. |
| Eu Cachorro | Atualizada apenas a frase sobre onde ver a animação, em português e inglês. O embed e o restante dos dois textos foram preservados. |
| #nóia | Permanece arquivado, sem desenvolvimento de conteúdo nesta etapa. |

## Pendências que ainda precisam de confirmação

| Obra | Questão para revisão |
| --- | --- |
| Pintura e Projeção | Passa e pula está documentada como 2012, anterior ao período de desenvolvimento da série, 2013–2018. A data da pintura foi preservada até confirmação. |
| Três (gravação) | As datas individuais das sessões e eventuais créditos de edição ainda não constam nos materiais verificados. |
| Dois Corpos | A data de escrita do relato permanece sem confirmação. |

Para as demais obras, ainda podem ser fornecidos históricos confirmados de exposição, residências, apoios, acervos, créditos de fotografia e produção, dimensões e durações quando aplicáveis. Nenhum dado foi inferido a partir de uma exposição genérica do currículo.

## Verificações

- `npm run build` e `git diff --check` passaram. O HTML estático contém 21 obras e seções documentais e cinco linhas de coautoria, na ordem anterior.
- Links, âncoras, imagens, áudios, arquivos PDF e referências das galerias expansíveis foram conferidos no build. Nenhuma referência interna quebrada foi encontrada. O DOCX de referência ficou fora da saída pública.
- Firefox sem interface em 1440 × 950 e 390 × 844. Verificados filtros, nomes em inglês, ausência de Desenho quando vazio, âncora antiga de Galáxias, categoria incompatível em link direto, links recíprocos de Três, retorno à categoria Escultura, troca de idioma, foco por Tab, expansão de Galáxias e expansão e recolhimento dos registros de Máquina Orquestra. A janela estreita simula a largura de um celular. Não houve teste em aparelho físico.
- Os 21 embeds Bunny existentes retornaram HTTP 200, e o script de reprodução permaneceu intacto. A tentativa de confirmar avanço da reprodução do embed de Canoa no Firefox local sem interface não confirmou o playback. A reprodução audiovisual em navegador com interface continua pendente.

## Arquivos criados

- `REVISAO_DOCUMENTAL.md`
- `src/components/WorkDocumentation.astro`
- `src/data/categories.json`
- `src/data/work-documentation.json`

## Arquivos modificados

- `public/scripts/language.js`
- `src/components/WorkContent.astro`
- `src/content/works/canoa/credits-en.md`
- `src/content/works/canoa/credits-pt.md`
- `src/content/works/desejo-de-preto/credits-en.md`
- `src/content/works/desejo-de-preto/credits-pt.md`
- `src/content/works/dois-corpos/credits-en.md`
- `src/content/works/dois-corpos/credits-pt.md`
- `src/content/works/dueto-sujo/credits-en.md`
- `src/content/works/dueto-sujo/credits-pt.md`
- `src/content/works/eu-cachorro/credits-en.md`
- `src/content/works/eu-cachorro/credits-pt.md`
- `src/content/works/galaxias/credits-en.md`
- `src/content/works/galaxias/credits-pt.md`
- `src/content/works/maquina-orquestra/credits-en.md`
- `src/content/works/maquina-orquestra/credits-pt.md`
- `src/content/works/mira/credits-en.md`
- `src/content/works/mira/credits-pt.md`
- `src/content/works/oco/credits-en.md`
- `src/content/works/oco/credits-pt.md`
- `src/content/works/psithurism/credits-en.md`
- `src/content/works/psithurism/credits-pt.md`
- `src/content/works/sonar/credits-en.md`
- `src/content/works/sonar/credits-pt.md`
- `src/content/works/travelling/credits-pt.md`
- `src/content/works/tres-disco/credits-pt.md`
- `src/data/image-captions.json`
- `src/data/image-dimensions.json`
- `src/data/maquina-orquestra-photos.json`
- `src/data/works-archive.json`
- `src/data/works.json`
- `src/pages/cv.astro`
- `src/pages/index.astro`
- `src/pages/works.astro`
- `REVISAO_EDITORIAL.md`
- `src/content/works/eu-cachorro/en.md`
- `src/content/works/eu-cachorro/pt.md`
- `src/content/works/tres-disco/credits-en.md`
