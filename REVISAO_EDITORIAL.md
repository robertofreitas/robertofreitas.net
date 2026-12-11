# Revisão editorial de robertofreitas.net

Branch local `revisao-editorial`. Prévia em [127.0.0.1:4321](http://127.0.0.1:4321/).

## Alterações

- A ordem das 21 obras está em `src/data/works.json` e alimenta a grade, os dois menus laterais, a rolagem contínua e a ordem relativa nos filtros. Os títulos do catálogo e as âncoras existentes foram preservados.
- Os 21 textos em português foram importados do DOCX, com os seus parágrafos, quebras de linha e dedicatória. O arquivo não contém marcas de inserção, exclusão ou comentários nas seções importadas. As 21 traduções em inglês britânico estão nos Markdown correspondentes.
- A introdução de Máquina Orquestra foi inserida antes dos três textos críticos e da entrevista já organizados no bloco editorial. Os arquivos desses estágios permanecem como estavam.
- A ficha de cada obra foi conferida em português e inglês. Foram uniformizados os formatos de dimensões, datas, durações e materiais onde havia dados suficientes. Informações duplicadas no cabeçalho, no texto principal ou na linha de autoria foram retiradas das fichas quando já constavam junto da obra.
- Máquina Orquestra, Sonar e Três (gravação) têm a linha de autoria logo abaixo do título. Os nomes vêm de uma lista por obra no catálogo e recebem o mesmo tratamento tipográfico. Em Máquina Orquestra e Três (gravação), a ordem segue os créditos anteriores. Em Sonar, segue o texto revisado, que explicita a criação conjunta.
- Foram acrescentados títulos de aba e descrições traduzíveis, metadados de compartilhamento em português com indicação da versão em inglês, uma hierarquia semântica de títulos em Trabalhos e rótulos bilíngues nos controles das galerias e do áudio. A troca de idioma mantém a rota, o filtro e a âncora.
- Os arquivos audiovisuais, os layouts particulares, as categorias, as miniaturas e as regras globais de desenho foram preservados. Os seis textos alternativos de Travelling descrevem as imagens inspecionadas. O documento-fonte permanece em `referencias-editoriais/`, fora da saída pública.

## Textos traduzidos, fichas e questões por obra

| Obra, em ordem de apresentação | Ficha e legendas | Pendência ou divergência |
| --- | --- | --- |
| Canoa | Mantidos período no cabeçalho, crédito de Paloma Bosquê e dados técnicos. O material já abre o texto principal. | Confirmar se o crédito de Paloma Bosquê deve aparecer como coautoria e em que ordem. A ficha existente diz «Em colaboração com». |
| Oco | Separados título, período, crédito e materiais na ficha. | Confirmar a natureza do crédito e a ordem de nomes, caso seja coautoria com Paloma Bosquê. |
| Psithurism | Mantidos período, dimensões variáveis, quantidades e materiais. | O DOCX substitui a formulação provisória que aparecia no final do texto do site. |
| Galáxias | Ficha série em andamento desde 2023 e 28 legendas bilíngues, com dimensões e datas preservadas. | O cabeçalho ainda indica 2024–2025. Confirmar se esse período descreve um recorte da obra ou se o cabeçalho deve passar a indicar 2023–presente. |
| Máquina Orquestra | Criação na linha de autoria. Período 2014–2018, materiais e informação de performance na ficha. Três legendas de local e data e as identificações de local da galeria foram conferidas. | A introdução nova enumera os participantes em ordem diferente da ficha anterior. A linha de autoria segue a ficha anterior. Os quatro materiais críticos e de entrevista foram preservados. |
| Mira | Quatro legendas PT/EN com pontuação uniformizada, datas intactas. Ficha preservada. | Pesquisa iniciada em 2010 e série de obras datada de 2020–2025. Mantidas as duas informações. |
| Rotor | Óleo sobre tela, 160 × 110 cm, e demais dados técnicos. | Nenhuma divergência técnica identificada. |
| Cilindro | Ficha bilíngue existente conferida, com materiais e sensor de presença. | Nenhuma divergência técnica identificada. |
| Pintura e Projeção | Passa e pula em linha própria na ficha PT, com óleo e projeção sobre tela, 80 × 40 cm, 2012. | O texto esclarece que a obra integra uma série mais ampla. A ficha EN conserva o título existente *Pass and Jump*, enquanto o exemplo editorial usa *Passa e pula* nos dois idiomas. Confirmar a preferência. |
| Travelling | Ficha de madeira, componentes eletrônicos, instalação elétrica e projeção sobre parede preservada. Seis descrições PT/EN baseadas nas fotos. | As fotos mostram o dispositivo no trilho e uma pequena figura projetada, coerentes com o texto novo. O embed existente respondeu ao teste HTTP. A confirmação do conteúdo em movimento e das durações ainda requer assistir ao vídeo integralmente. Nenhum dado de outros projetos de película 35 mm foi incorporado. |
| Três | Mantidos 2011–2016 e a ficha da instalação. | Os créditos da instalação não atribuem a mesma autoria do disco. Não há atribuição adicional sem fonte. |
| Sonar | Linha de autoria Roberto Freitas e O Grivo. Mantidos a encomenda do Itaú Cultural, o ano e os dados técnicos, incluindo as flautas de 3,5 m. | A formulação anterior «Em colaboração com O Grivo» foi substituída pela autoria conjunta explícita no DOCX. |
| Três (gravação) | Linha de autoria Roberto Freitas e O Grivo. Ficha inglesa alinhada à portuguesa com as três faixas, durações e total de 28 min 07 s. O nome *3* permanece na ficha. | A lista narrativa usa «Três — gravação». O catálogo e o DOCX usam «Três (gravação)». Mantida a forma do catálogo. |
| Dueto Sujo | Ficha PT/EN existente conferida e preservada. | Nenhuma divergência técnica identificada. |
| Cedro vs. Caxeta | Ficha PT/EN existente conferida e preservada. | Preservadas as quebras internas do DOCX. |
| Eu Cachorro | Guache sobre 22 placas de madeira, 2023. Corrigidos material, número de placas e pontuação na ficha inglesa, com o título estabelecido *I Dog*. Apresentação em exposição coletiva no Centro Cultural Veras, Florianópolis, em 2023. | O texto menciona um link para a animação. O layout existente já contém um embed Bunny, sem link textual separado. Confirmar se o embed basta ou se deve haver um link adicional. |
| Estudos sobre Empatia | Materiais e 30 × 40 cm preservados. Ano de produção corrigido para 2016 no cabeçalho e nas fichas bilíngues. Apresentação na ArtRio, Rio de Janeiro, em 2016. | Nenhuma divergência técnica identificada. |
| Como Desafinar o Coro dos Contentes | Mantidos materiais e algoritmo musical. O ano de 2018 já consta no cabeçalho. | O texto chama os elementos sonoros de sinos e a ficha os descreve como tubos de bronze afinados. As duas formulações foram preservadas. |
| Desejo de Preto | Ficha geral e 21 legendas PT/EN conferidas. Datas e dimensões existentes preservadas. | Preservada a referência histórica no DOCX à exposição na Dotart em 2018. |
| Sobre Queda ou Desejo de Flutuação | Ficha técnica bilíngue preservada. O título e 2014 já constam no cabeçalho. | Preservados os dados do relato como fornecidos no DOCX. |
| Dois Corpos | Mantidos 2016, madeira e circuito eletrônico. Dedicatória e temporalidade do relato preservadas. | 2016 aparece como data da obra. A data original de escrita não foi localizada nos materiais fornecidos. |

## Idiomas, títulos e mídias

- Todas as 21 obras já tinham título em inglês no catálogo. Foram preservados. A única escolha de título submetida para revisão é a forma da legenda inglesa de *Passa e pula*, indicada na tabela.
- As referências filosóficas em inglês seguem as publicações [The Animal That Therefore I Am, Fordham University Press](https://fordhampress.com/the-animal-that-therefore-i-am-hb-9780823227907.html) e [The Way of the Bodhisattva, Shambhala](https://www.shambhala.com/the-way-of-the-bodhisattva-1660.html).
- Em legendas com nomes de instituições, locais e datas, foram mantidas as grafias próprias. As legendas avulsas bilíngues cobrem 56 fotos. As demais identificações de local da galeria Máquina Orquestra vêm do acervo existente e são iguais nos dois idiomas. As informações de autoria das fotos e vídeos, datas, durações e descrições objetivas que faltam não foram presumidas.
- Estado dos vídeos: os 21 embeds têm `autoplay=false`. O script preexistente aciona reprodução silenciosa por visibilidade e usa volume inicial de 25% quando o som é ativado. Isso diverge da descrição «ausência de autoplay». O comportamento foi preservado para sua validação. Os rótulos bilíngues de ativação do som permanecem disponíveis.
- A descrição visual das imagens além das seis fotos verificadas de Travelling permanece uma pendência por obra. Os textos alternativos genéricos existentes foram ligados à tradução dos títulos onde faltava essa ligação.
- #Noia permanece arquivado. A lista ativa contém exatamente as 21 obras da revisão e nenhum outro trabalho publicado precisou mudar de visibilidade.

## Validação

- Build com `npm run build` e `git diff --check` aprovados. O projeto usa saída estática `dist/`, conforme a configuração existente de hospedagem. Nenhum deploy foi executado.
- Ordem conferida na grade, nos menus e nos 21 artigos, inclusive nos cinco filtros. Foram verificadas as âncoras e as referências internas do HTML gerado, incluindo imagens carregadas ao expandir, áudios, miniaturas, fotos da galeria editorial e os dois PDFs gerados pelo site. Nenhuma referência interna quebrada foi encontrada no build.
- Firefox sem interface gráfica em 1440 × 950 e 390 × 844. Testados os cinco filtros, o retorno por Trabalhos, a navegação entre índice e obra filtrada, a troca de idioma com a âncora preservada, o título da aba, o foco por Tab, a expansão e recolhimento de Galáxias e a troca de idioma em CV e Contato. As dimensões menores simulam a largura de um celular, sem teste em aparelho físico.
- Os 21 embeds Bunny responderam com HTTP 200. O teste confirma acesso à página do player. A reprodução integral e o áudio de cada embed não foram testados. As seis fotos de Travelling foram inspecionadas visualmente.
- Os textos em português foram comparados com o DOCX e as traduções com a sua estrutura de parágrafos e quebras. O Astro renderiza as duas versões. O arquivo de referência não aparece em `dist/`.

## Arquivos criados

- `REVISAO_EDITORIAL.md`
- `src/components/PageMetadata.astro`
- `src/content/works/maquina-orquestra/pt.md`
- `src/content/works/maquina-orquestra/en.md`

## Arquivos modificados

- `public/scripts/gallery.js`
- `public/scripts/language.js`
- `src/components/AudioPlayer.astro`
- `src/components/InfoLayout.astro`
- `src/components/WorkContent.astro`
- `src/content/works/canoa/credits-en.md`
- `src/content/works/canoa/credits-pt.md`
- `src/content/works/canoa/en.md`
- `src/content/works/canoa/pt.md`
- `src/content/works/cedro-vs-caxeta/en.md`
- `src/content/works/cedro-vs-caxeta/pt.md`
- `src/content/works/cilindro/en.md`
- `src/content/works/cilindro/pt.md`
- `src/content/works/como-desafinar-o-coro-dos-contentes/credits-en.md`
- `src/content/works/como-desafinar-o-coro-dos-contentes/credits-pt.md`
- `src/content/works/como-desafinar-o-coro-dos-contentes/en.md`
- `src/content/works/como-desafinar-o-coro-dos-contentes/pt.md`
- `src/content/works/desejo-de-preto/en.md`
- `src/content/works/desejo-de-preto/pt.md`
- `src/content/works/dois-corpos/credits-en.md`
- `src/content/works/dois-corpos/credits-pt.md`
- `src/content/works/dois-corpos/en.md`
- `src/content/works/dois-corpos/pt.md`
- `src/content/works/dueto-sujo/en.md`
- `src/content/works/dueto-sujo/pt.md`
- `src/content/works/estudos-sobre-empatia/credits-en.md`
- `src/content/works/estudos-sobre-empatia/credits-pt.md`
- `src/content/works/estudos-sobre-empatia/en.md`
- `src/content/works/estudos-sobre-empatia/pt.md`
- `src/content/works/eu-cachorro/credits-en.md`
- `src/content/works/eu-cachorro/credits-pt.md`
- `src/content/works/eu-cachorro/en.md`
- `src/content/works/eu-cachorro/pt.md`
- `src/content/works/galaxias/credits-en.md`
- `src/content/works/galaxias/credits-pt.md`
- `src/content/works/galaxias/en.md`
- `src/content/works/galaxias/pt.md`
- `src/content/works/maquina-orquestra/credits-en.md`
- `src/content/works/maquina-orquestra/credits-pt.md`
- `src/content/works/mira/en.md`
- `src/content/works/mira/pt.md`
- `src/content/works/oco/credits-en.md`
- `src/content/works/oco/credits-pt.md`
- `src/content/works/oco/en.md`
- `src/content/works/oco/pt.md`
- `src/content/works/pintura-e-projecao/credits-en.md`
- `src/content/works/pintura-e-projecao/credits-pt.md`
- `src/content/works/pintura-e-projecao/en.md`
- `src/content/works/pintura-e-projecao/pt.md`
- `src/content/works/psithurism/credits-en.md`
- `src/content/works/psithurism/credits-pt.md`
- `src/content/works/psithurism/en.md`
- `src/content/works/psithurism/pt.md`
- `src/content/works/rotor/credits-en.md`
- `src/content/works/rotor/credits-pt.md`
- `src/content/works/rotor/en.md`
- `src/content/works/rotor/pt.md`
- `src/content/works/sobre-queda/credits-en.md`
- `src/content/works/sobre-queda/credits-pt.md`
- `src/content/works/sobre-queda/en.md`
- `src/content/works/sobre-queda/pt.md`
- `src/content/works/sonar/credits-en.md`
- `src/content/works/sonar/credits-pt.md`
- `src/content/works/sonar/en.md`
- `src/content/works/sonar/pt.md`
- `src/content/works/travelling/en.md`
- `src/content/works/travelling/pt.md`
- `src/content/works/tres-disco/credits-en.md`
- `src/content/works/tres-disco/credits-pt.md`
- `src/content/works/tres-disco/en.md`
- `src/content/works/tres-disco/pt.md`
- `src/content/works/tres/credits-en.md`
- `src/content/works/tres/credits-pt.md`
- `src/content/works/tres/en.md`
- `src/content/works/tres/pt.md`
- `src/data/image-captions.json`
- `src/data/layouts/maquina-orquestra.json`
- `src/data/layouts/travelling.json`
- `src/data/works.json`
- `src/pages/contact.astro`
- `src/pages/index.astro`
- `src/pages/works.astro`

## Atualização documental posterior

Para Pintura e Projeção, o artista confirmou 2013–2018 como período de desenvolvimento da série. Passa e pula permanece datada de 2012 na ficha, conforme orientação do artista. Essa data antecede o período da série e aguarda confirmação antes de qualquer alteração. As demais confirmações estão em [REVISAO_DOCUMENTAL.md](REVISAO_DOCUMENTAL.md).
