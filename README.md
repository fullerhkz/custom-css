# Custom CSS

Repositório com arquivos CSS personalizados para uso em interfaces e temas visuais.

Os arquivos disponíveis aqui são folhas de estilo organizadas para facilitar consulta e manutenção.

## Versão 3.0 (27/11/2026)

Nova geração dos temas, com a estrutura do BJ-Ember (seções §0–§12 documentadas no cabeçalho de cada arquivo). Publicada **ao lado** da versão 2.2, com o sufixo `-3.0`: as URLs antigas continuam funcionando. A §12 (destaque dos formatos) é usada pelo userscript local `bj-release-tags.js` v2.0, que não é publicado aqui.

| Tema | Arquivo na Raiz (`main`) | URL GitHub Pages |
| --- | --- | --- |
| Black | [BJ-Black-3.0.css](BJ-Black-3.0.css) | `https://theme.bj-share.org/BJ-Black-3.0.css` |
| Blue | [BJ-Blue-3.0.css](BJ-Blue-3.0.css) | `https://theme.bj-share.org/BJ-Blue-3.0.css` |
| Clean | [BJ-Clean-3.0.css](BJ-Clean-3.0.css) | `https://theme.bj-share.org/BJ-Clean-3.0.css` |
| Darkness | [BJ-Darkness-3.0.css](BJ-Darkness-3.0.css) | `https://theme.bj-share.org/BJ-Darkness-3.0.css` |
| Ember | [BJ-Ember-3.0.css](BJ-Ember-3.0.css) | `https://theme.bj-share.org/BJ-Ember-3.0.css` |
| Grey | [BJ-Grey-3.0.css](BJ-Grey-3.0.css) | `https://theme.bj-share.org/BJ-Grey-3.0.css` |
| Midnight | [BJ-Midnight-3.0.css](BJ-Midnight-3.0.css) | `https://theme.bj-share.org/BJ-Midnight-3.0.css` |
| NewBlack | [BJ-NewBlack-3.0.css](BJ-NewBlack-3.0.css) | `https://theme.bj-share.org/BJ-NewBlack-3.0.css` |
| Pink | [BJ-Pink-3.0.css](BJ-Pink-3.0.css) | `https://theme.bj-share.org/BJ-Pink-3.0.css` |
| Red | [BJ-Red-3.0.css](BJ-Red-3.0.css) | `https://theme.bj-share.org/BJ-Red-3.0.css` |

## Versão 2.2 (24/09/2026) — Barras de Realce Temáticas, Marcações e Profundidade Visual

A **raiz da `main` contém a versão atual dos temas ativos**, servida diretamente via GitHub Pages em `https://theme.bj-share.org/<arquivo.css>`. Por exemplo: [BJ-Midnight.css](https://theme.bj-share.org/BJ-Midnight.css) ou [BJ-NewBlack.css](https://theme.bj-share.org/BJ-NewBlack.css). Cada folha CSS é totalmente independente, sem dependência de `@import` ou arquivos auxiliares.

Nesta versão:
- **Barras e Marcações Assinatura:** Adicionadas barras verticais de destaque (`box-shadow: inset 3px 0 0 ...`) em cabeçalhos de caixas (`.head`), alertas (`.alertbar`), citações (`blockquote`) e no hover de torrents (`tr.torrent:hover > td:first-child`), personalizadas para a paleta e estilo de cada tema.
- **Botões e Profundidade:** Efeitos modernos de lift e press com degradê e bordas temáticas em botões e controles.
- **Restauração do DarkBlue:** Tema `BJ-DarkBlue.css` reimplementado e ativo na raiz com suporte completo a Pages.
- **Estatísticas e Conforto:** Scrollbars temáticas customizadas, cores de seleção personalizadas e foco de acessibilidade (`:focus-visible`).

- **Novo tema BJ-Ember (v3.0, nome provisório):** grafite escuro com acentos vermelho e dourado e letreiro de neon em CSS no logo (interruptor `--letreiro` em §LOGO para voltar ao banner). Estrutura própria, documentada por seções (§0–§12) no cabeçalho do arquivo; não é gerado pelos scripts de build.
- **Destaque dos formatos (§12 do Ember):** um userscript local (não publicado aqui) colore os termos da linha `[MKV / H.265 / 4K / Dolby Atmos / ...]` e os transforma em links para a busca filtrada. Há duas variantes, que devem ser usadas em par:
  - `BJ-Ember.css` + `bj-release-tags.js` (userscript local, não publicado): 7 cores, uma por tipo (imagem, áudio, resolução, idioma, edição, 3D, extras).
  - `BJ-Ember-Color.css` + `bj-release-tags-color.js` (userscript local, não publicado): 16 tons em famílias (imagem dourada, áudio azul, resolução coral, idioma violeta, edição turquesa, 3D rosa, Remux/extras neutros); dentro de cada família o recurso mais forte tem o tom mais intenso. O verde fica só para o selo Free e o grupo de release é neutro. O CSS colorido também funciona com o script simples; o contrário deixa os tipos novos sem cor.

| Tema | Arquivo na Raiz (`main`) | URL GitHub Pages |
| --- | --- | --- |
| Black | [BJ-Black.css](BJ-Black.css) | `https://theme.bj-share.org/BJ-Black.css` |
| Blue | [BJ-Blue.css](BJ-Blue.css) | `https://theme.bj-share.org/BJ-Blue.css` |
| Clean | [BJ-Clean.css](BJ-Clean.css) | `https://theme.bj-share.org/BJ-Clean.css` |
| DarkBlue | [BJ-DarkBlue.css](BJ-DarkBlue.css) | `https://theme.bj-share.org/BJ-DarkBlue.css` |
| Darkness | [BJ-Darkness.css](BJ-Darkness.css) | `https://theme.bj-share.org/BJ-Darkness.css` |
| Grey | [BJ-Grey.css](BJ-Grey.css) | `https://theme.bj-share.org/BJ-Grey.css` |
| Midnight | [BJ-Midnight.css](BJ-Midnight.css) | `https://theme.bj-share.org/BJ-Midnight.css` |
| Ember | [BJ-Ember.css](BJ-Ember.css) | `https://theme.bj-share.org/BJ-Ember.css` |
| Ember (tags em mais cores) | [BJ-Ember-Color.css](BJ-Ember-Color.css) | `https://theme.bj-share.org/BJ-Ember-Color.css` |
| NewBlack | [BJ-NewBlack.css](BJ-NewBlack.css) | `https://theme.bj-share.org/BJ-NewBlack.css` |
| Pink | [BJ-Pink.css](BJ-Pink.css) | `https://theme.bj-share.org/BJ-Pink.css` |
| Red | [BJ-Red.css](BJ-Red.css) | `https://theme.bj-share.org/BJ-Red.css` |


A estrutura vem de [examples/CSS new.css](examples/CSS%20new.css), cópia do exemplo recebido com extensão `.cts`. As cores, imagens, gradientes e sombras vêm de **[old/](old/)**, recuperado do commit [`ba4e315`](https://github.com/fullerhkz/custom-css/commit/ba4e31540ff0843df7c2a8e4b3f6fbc07cc894c4), anterior à reformulação responsiva. A aparência é transferida por seletor e declaração, preservando a ordem e `!important`, inclusive as diferenças entre temas claros e escuros. Não há substituição aproximada de paleta.

### Menu fixo

Em cada arquivo novo, procure o comentário `MENU FIXO`. A única regra `@media all {` ativa o menu fixo. Troque essa linha por `@media not all {` para desativá-lo. Até 900px, o menu acompanha a rolagem em ambos os modos, conforme o exemplo. Isto prepara o CSS para a opção proposta; a implementação do controle na conta do usuário depende do site.

### Ajustes verificados

- [scripts/layout-fixes.css](scripts/layout-fixes.css) contém três correções comuns ao exemplo: posicionamento do bloco de perfil à direita, empilhamento dos blocos de usuário no celular e limite de largura dos alertas. Essas regras já estão incorporadas nos dez CSS.
- A declaração inválida `ECECEC`, encontrada no `tbody` do Blue antigo, é omitida na geração. O arquivo arquivado permanece intacto.
- No NewBlack, o fundo de `#logo` é transparente: o preto do tema antigo ficava invisível com largura zero, mas cobria o banner quando aplicado ao bloco de largura total do exemplo. A imagem original de `#header` foi mantida. O teste visual [scripts/validate_newblack_banner.py](scripts/validate_newblack_banner.py) reproduz a falha anterior e compara a imagem renderizada em oito cenários.
- URLs relativas de imagens foram transformadas em URLs HTTPS do BJ-Share. As pastas nativas de Midnight, DarkBlue, Darkness, Red e Pink retornaram 404. Nesses casos, somente os ícones genéricos relativos usam os recursos compartilhados do Black (temas escuros) ou Blue (Pink). Logos, banners, texturas e imagens com URLs explícitas mantêm suas fontes antigas.

### Prévia e validação

Execute `python -m http.server 8000` na raiz e abra [http://localhost:8000/validation/preview.html](http://localhost:8000/validation/preview.html). A prévia permite trocar o tema e ligar/desligar o menu com conteúdo fictício. Use o servidor local para que o navegador permita acessar as regras da folha CSS.

Os testes usam Chrome e comparam cores, fundos, imagens, bordas e sombras com o CSS antigo; também verificam foco/hover, rolagem do menu, cliques nos alertas, sobreposição do cabeçalho e a estrutura comum. São dez larguras, de 320 a 3840px, com o menu ligado e desligado, para cada um dos dez temas: **200 combinações**.

```sh
python -m venv .venv
.venv/bin/python -m pip install -r scripts/requirements.txt
.venv/bin/python scripts/build_themes.py
.venv/bin/python scripts/validate_themes.py
.venv/bin/python scripts/check_assets.py
.venv/bin/python scripts/capture_preview.py
.venv/bin/python scripts/validate_newblack_banner.py
```

Os scripts usam `/usr/bin/google-chrome-stable`; ajuste esse caminho se o Chrome estiver instalado em outro local. Resultados: [comparação dos temas](validation/report.json) e [disponibilidade das imagens](validation/assets.json). As capturas são geradas em `validation/screenshots/` e não são versionadas.

A comparação automatizada usa uma página local e bloqueia recursos externos; a disponibilidade das imagens é verificada separadamente por HTTP. A prévia não substitui um teste nas páginas autenticadas do BJ-Share, às quais esta validação não teve acesso.
