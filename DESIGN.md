# Diretrizes visuais e de interação

## Conceito
Portfólio de artista interdisciplinar. Interface discreta, neutra, centrada nas obras. Evitar ornamentos, cartões decorativos, sombras e mudanças estéticas não solicitadas. O conjunto deve funcionar como uma exposição contínua, com liberdade de composição para cada obra.

## Estrutura visual
- Fundo preto (#000); texto principal cinza claro (#e6e6e6); créditos e legendas mais discretos (#999). Roboto regular, hospedada localmente via Fontsource.
- Desktop: menu fixo à esquerda ocupando aproximadamente 15vw, conteúdo central 70vw, margem direita 15vw. Preservar regras responsivas existentes até revisão específica.
- Cabeçalho fixo de 40px, preto sólido, sempre 100% opaco, sem deslocamento ou reação ao scroll. Nome à esquerda; CV, Contato e PT/EN à direita. Idioma ativo 100%, inativo 50%.
- Rodapé preto vazio fixo de 40px, sem transparência, borda ou texto. Base do botão Índice alinhada à borda superior do rodapé (bottom: 40px); preservar posição horizontal e aparência existentes. Confirmar visualmente estas últimas alterações.
- Menu lateral com lista de obras e categorias abaixo. Opacidade 50% em repouso, 100% ao passar o mouse ou focar; obra ativa destacada. Trabalhos/Works é link para o índice. Categorias: Música, Instalação, Pintura, Desenho, Audiovisual. Apenas uma categoria expandida por vez; opção Todos. Categoria Desenho atualmente vazia: não decidir sua remoção sem consultar.
- Índice: quatro colunas de miniaturas quadradas, 3px entre imagens, sem legendas visíveis; nomes longos no menu com reticências. Não alterar número de colunas sem aprovação.

## Navegação
- / é o índice; /works/ é uma única página longa com todas as obras ativas, cada uma com âncora estável (#id). Menu e miniaturas levam às mesmas obras.
- Filtro por categoria via ?categoria=, preservado entre índice e obras e no retorno pelo botão Índice. Link geral Trabalhos leva ao índice geral. Verificar comportamento real de links e filtros antes de alterar.
- Rolagem circular nos dois sentidos em /works/, não no índice. Preservar continuidade visual e destaque da obra em exibição. Investigar conflitos com iframes, áudio e filtros sem remover o recurso unilateralmente.

## Conteúdo
- Títulos 14px, ano e texto 13px, créditos 12px, legendas individuais 11px. Texto corrido justificado, entrelinha aproximadamente 1.6. Preservar dedicatória de Dois Corpos alinhada à direita.
- Cada obra tem composição própria: imagens em largura integral, linhas proporcionais, mosaicos, imagens centralizadas, galerias, vídeo, áudio, texto e catálogo expansível. Espaçamento entre imagens 3px; intervalos amplos entre obras. Não impor layout único.
- Galerias abrem imagens em modal escuro com navegação, contador, teclado e fechamento. Imagens mantêm proporções; recorte apenas em miniaturas quando previsto.
- Desejo de Preto: 21 pinturas selecionadas, quatro inicialmente visíveis em largura integral, texto depois das quatro primeiras, restantes reveladas de quatro em quatro (último lote de uma). Legendas PT/EN individuais, óleo sobre tela e altura × largura em cm, alinhadas à esquerda, 11px, espaço inferior 28px. Recolher retorna ao estado inicial. Não excluir arquivos das pinturas retiradas.
- Três (gravação): três faixas com formas de onda, play/pause, tempo e volume; catálogo vertical com prévia de trecho superior e expansão inline, sem deformação. Manter áudio manual durante scroll, sujeito à coordenação com outros players.

## Idiomas e mídia
- Português e inglês em toda a interface e conteúdo; idioma persistido em localStorage. Preservar textos e títulos aprovados. Não traduzir automaticamente nomes próprios ou títulos sem verificar.
- Vídeo Bunny Stream via Player.js: reprodução automática silenciosa quando cerca de 70% visível, pausa fora da área visível, retomada, apenas um vídeo ativo. Botão Ative o som/Enable sound até ativação pelo visitante, preferência compartilhada, volume inicial 25%, fade aproximado de 1,5s. Respeitar restrições do navegador; não forçar áudio. Loop configurável por obra é intenção a verificar. Evitar PiP quando possível, sem quebrar controles nativos.
- Áudio WaveSurfer.js: reprodução manual, um player de áudio por vez, volume inicial 75%. Coordenação áudio/vídeo e carregamento econômico ainda precisam ser revisados. Não baixar/decodear toda a mídia desnecessariamente.
