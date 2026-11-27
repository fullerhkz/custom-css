# Custom CSS — Temas BJ-Share

Folhas de estilo personalizadas para o BJ-Share, servidas via GitHub Pages em `https://theme.bj-share.org/`. Cada arquivo é independente (sem `@import`).

## Temas (v3.0)

| Tema | Arquivo | URL |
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

A lista simples de URLs está em [urls-pages.txt](urls-pages.txt).

## Como navegar e editar

O cabeçalho de cada arquivo tem um índice por seções (§0 a §12) e um guia "ONDE MEXER". Use Ctrl+F com o código da seção, por exemplo `§3.9`.

- **Cores do tema:** §0 e §2.
- **Logo:** §LOGO. No Ember, `--letreiro: 1` mostra o letreiro de neon e `0` mostra o banner.
- **Menu fixo:** §4.
- **Destaque dos formatos:** §12.

## Destaque dos formatos (§12)

A §12 colore os termos da linha `[MKV / H.265 / 4K / Dolby Atmos / ...]` dos torrents. Só CSS não consegue pintar um pedaço de texto solto, por isso quem marca os termos é o userscript `bj-release-tags.js`. Ele é usado localmente no Tampermonkey e **não é publicado** aqui. Sem o script, a linha aparece normal.

## Estrutura

```
BJ-*-3.0.css     temas publicados
CNAME            domínio do GitHub Pages
urls-pages.txt   lista de URLs
userscripts/     userscripts locais (fora do git)
```

As versões anteriores (v2.x, BJ-Neon, BJ-Ember/BJ-Ember-Color, scripts de build e validação) foram removidas em 27/11/2026 e continuam disponíveis no histórico do git.
