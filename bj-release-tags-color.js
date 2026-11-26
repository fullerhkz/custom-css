// ==UserScript==
// @name         BJ — Destaque dos formatos
// @namespace    bj-share
// @version      1.10
// @description  Põe etiquetas coloridas em Dolby Atmos, Dolby Vision, HDR10+, 4K, 3D, Director's Cut, Com extras etc. na linha de formato dos torrents (tema BJ-Ember, §12).
// @match        https://bj-share.info/*
// @match        https://*.bj-share.info/*
// @run-at       document-end
// @grant        none
// @updateURL    https://theme.bj-share.org/bj-release-tags-color.js
// @downloadURL  https://theme.bj-share.org/bj-release-tags-color.js
// ==/UserScript==

(function () {
    'use strict';

    // Termos reconhecidos, por tipo (o tipo vira a classe bj-tag--tipo no CSS).
    // Cada termo tem de aparecer inteiro entre as barras da linha: "[MKV / H.265 / Dolby Atmos]".
    // Para incluir outro termo, é só acrescentar na lista do tipo (maiúsculas e minúsculas não importam).
    var GRUPOS = {
        // Imagem: HDR e profundidade de cor.
        // Imagem: Dolby Vision, HDR e profundidade de cor têm tons próprios (família do dourado/laranja).
        dv: ['Dolby Vision', 'DV'],
        hdr: ['HDR10+', 'HDR10', 'HDR', 'HLG'],
        depth: ['10-bit', 'SDR'],
        // Áudio: com objetos (Atmos), sem perdas e o restante (família do azul).
        atmos: ['Dolby Atmos', 'Atmos', 'DTS:X'],
        lossless: ['TrueHD', 'DTS-HD MA', 'DTS-HD', 'FLAC'],
        audio: ['DD+', 'DDP', 'E-AC-3', 'AC3', 'DTS', 'AAC', 'Opus', '5.1', '7.1'],
        // Resolução: 4K/8K e restaurações em 4K (família do coral).
        res: ['4K', '2160p', 'UHD', '8K'],
        restaur: ['Restauração 4K', 'Remasterização 4K'],
        // Idioma: dual, dublado e legendado (família do lilás).
        lang: ['Dual Áudio', 'Dual Audio'],
        dub: ['Dublado', 'Nacional', 'Dublagem extra', 'Sem Áudio'],
        leg: ['Legendado'],
        // Edições especiais: cortes e versões / formato de tela (família do verde).
        edit: ['Director\'s Cut', 'Extended Edition', 'Final Cut', 'Theatrical Cut', 'Uncut', 'Unrated', 'Uncensored', 'Noir Edition', 'Colorized'],
        tela: ['IMAX', 'Open Matte', 'Ultrawide'],
        // 3D.
        '3d': ['Edição 2D/3D', '3D Anáglifo', '3D Full SBS', '3D Half OU', '3D Half SBS', '3D'],
        // Remux e extras (família do verde-água).
        remux: ['Remux'],
        extra: ['Com extras', 'Com especiais', 'Somente extras', 'Com comentários', 'Versão Localizada'],
        // Resolução, formato do arquivo, codec e qualidade/fonte (os que têm filtro na busca viram link).
        base: [
            'SD', 'HD', 'Full HD', '1080p', '720p', '480p',
            'AVI', 'FLV', 'ISO', 'M2TS', 'M4V', 'MKV', 'MOV', 'MP4', 'MPEG', 'MPG', 'TS', 'VOB', 'WMV',
            'H.265', 'H.264', 'HEVC', 'x265', 'x264', 'AV1', 'VP9',
            'DivX', 'H.263', 'KVCD', 'MPEG-1', 'MPEG-2', 'RealVideo', 'VC-1', 'VP6', 'VP8', 'Windows Media Video', 'XviD',
            'BD25', 'BD50', 'BD66', 'BD100', 'BDRip', 'BRRip', 'BluRay', 'Blu-Ray', 'DVD', 'DVD5', 'DVD9', 'DVDRip', 'DVDScr',
            'HD DVD', 'HDRip', 'HDTC', 'HDTV', 'PDTV', 'SDTV', 'TC', 'TVRip', 'UHDTV', 'VHSRip',
            'WEB', 'WEB-DL', 'WEBRip', 'CAM'
        ]
    };

    // Clicar numa etiqueta abre a busca de torrents filtrada só por aquele recurso.
    // Para desligar, troque LINKAR por false. Para abrir em nova aba, troque NOVA_ABA por true.
    var LINKAR = true;
    var NOVA_ABA = false;

    // A busca abre só na categoria do torrent clicado (Filme -> só Filmes, Anime -> só Animes etc.).
    // CATEGORIAS é o plano B: vale quando o script não consegue descobrir a categoria da linha.
    // 1 = Filmes, 2 = Seriados, 14 = Animes.
    var CATEGORIAS = [1, 2, 14];

    // O selo "Free" também vira link, para a lista de torrents free. Com FREE_POR_CATEGORIA = true,
    // a lista abre só na categoria do torrent clicado (como os demais); com false, abre todas.
    var FREE_POR_CATEGORIA = false;

    // Filtros da busca do site: cada um tem o nome do parâmetro e os valores exatos que a busca aceita.
    // Só o que está aqui vira link. Para ligar outro termo, acrescente o valor na lista do filtro certo
    // (e em GRUPOS, se ainda não for etiqueta). "Outro" fica de fora porque aparece em vários filtros.
    var FILTROS = {
        adicionais: [
            'Remux', 'Director\'s Cut', 'Extended Edition', 'IMAX', 'Theatrical Cut', 'Uncut', 'Unrated',
            'Edição 2D/3D', '3D Anáglifo', '3D Full SBS', '3D Half OU', '3D Half SBS',
            'Restauração 4K', 'Remasterização 4K', '10-bit', 'Dolby Vision', 'HDR10', 'HDR10+',
            'Com extras', 'Somente extras', 'Dublagem extra', 'Com comentários', 'Versão Localizada'
        ],
        resolucao: ['SD', 'HD', 'Full HD', '4K', '8K'],
        audio: ['Dual Áudio', 'Dublado', 'Legendado', 'Nacional', 'Sem Áudio'],
        codecvideo: [
            'AV1', 'DivX', 'H.263', 'H.264', 'H.265', 'KVCD', 'MPEG-1', 'MPEG-2', 'RealVideo', 'VC-1',
            'VP6', 'VP8', 'VP9', 'Windows Media Video', 'XviD', 'x264', 'x265'
        ],
        format: ['AVI', 'FLV', 'ISO', 'M2TS', 'M4V', 'MKV', 'MOV', 'MP4', 'MPEG', 'MPG', 'TS', 'VOB', 'WMV'],
        qualidade: [
            'BD25', 'BD50', 'BD66', 'BD100', 'BDRip', 'BRRip', 'Blu-ray', 'DVD5', 'DVD9', 'DVDRip', 'DVDScr',
            'HD DVD', 'HDRip', 'HDTC', 'HDTV', 'PDTV', 'SDTV', 'TC', 'TVRip', 'UHDTV', 'VHSRip',
            'WEB', 'WEB-DL', 'WEBRip'
        ]
    };

    // Lugares em que o texto é de usuário (comentários, descrições): não mexe.
    var IGNORAR = 'script, style, textarea, input, select, .bj-tag, .forum_post, blockquote, .torrent_description, .wiki_body, .sceditor-container, [contenteditable]';

    // Chave de comparação: minúsculas, apóstrofo curvo vira reto e espaços repetidos viram um só.
    function normalizar(t) {
        return t.toLowerCase().replace(/[\u2018\u2019]/g, "'").replace(/\s+/g, ' ').trim();
    }

    // termo (normalizado) -> { p: parâmetro do filtro, v: valor do filtro }
    var LINKS = {};
    Object.keys(FILTROS).forEach(function (param) {
        FILTROS[param].forEach(function (valor) {
            LINKS[normalizar(valor)] = { p: param, v: valor };
        });
    });
    // Apelidos: como aparece na linha -> filtro.
    LINKS['dv'] = { p: 'adicionais', v: 'Dolby Vision' };
    LINKS['dual audio'] = { p: 'audio', v: 'Dual Áudio' };
    LINKS['bluray'] = { p: 'qualidade', v: 'Blu-ray' };

    // Mesmo formato dos links da busca do site: espaço vira +, apóstrofo vira %27.
    function codificar(texto) {
        return encodeURIComponent(texto).replace(/%20/g, '+').replace(/'/g, '%27');
    }

    // Descobre a categoria do torrent onde a etiqueta está:
    // 1) atributo data-categoryid da linha; 2) o link do ícone de categoria (filter_cat[N]).
    function categoriaDe(el) {
        var dono = el && el.closest ? el.closest('[data-categoryid]') : null;
        var id = dono ? parseInt(dono.getAttribute('data-categoryid'), 10) : NaN;

        if (!isNaN(id)) return [id];

        var linha = el && el.closest ? el.closest('tr') : null;
        var icone = linha ? linha.querySelector('.cats_col a[href*="filter_cat"]') : null;
        var achou = icone ? /filter_cat(?:\[|%5[bB])(\d+)/.exec(icone.getAttribute('href')) : null;

        return achou ? [parseInt(achou[1], 10)] : CATEGORIAS;
    }

    function urlDe(filtro, categorias) {
        var cats = categorias.map(function (c) { return '&filter_cat[' + c + ']=1'; }).join('');

        return '/torrents.php?tags_type=0&order=time&way=desc' + cats +
            '&' + filtro.p + '[]=' + codificar(filtro.v) + '&action=basic&searchsubmit=1';
    }

    var MAPA = {};
    Object.keys(GRUPOS).forEach(function (tipo) {
        GRUPOS[tipo].forEach(function (termo) {
            MAPA[normalizar(termo)] = tipo;
        });
    });

    // Divide em: abre/fecha colchete, barra com espaços e o resto (que são os termos).
    var DIVISOR = /(\s\/\s|\[|\])/;

    function tipoDe(parte) {
        var chave = normalizar(parte);

        // "DDP 5.1", "TrueHD 7.1": o termo vale mesmo com o número de canais no fim.
        return chave ? (MAPA[chave] || MAPA[chave.replace(/\s+\d\.\d$/, '')]) : null;
    }

    function contar(texto) {
        return texto.split(DIVISOR).filter(function (p) { return tipoDe(p); }).length;
    }

    function etiqueta(parte, tipo, frag, pai) {
        var limpo = parte.trim();
        var ini = parte.indexOf(limpo);
        if (ini > 0) frag.appendChild(document.createTextNode(parte.slice(0, ini)));

        var span = document.createElement('span');
        span.className = 'bj-tag bj-tag--' + tipo;
        span.textContent = limpo;

        // Vira link se o recurso tem filtro na busca (e não está dentro de outro link).
        var chave = normalizar(limpo);
        var filtro = LINKS[chave] || LINKS[chave.replace(/\s+\d\.\d$/, '')];

        if (LINKAR && filtro && !(pai && pai.closest('a'))) {
            var a = document.createElement('a');
            a.className = 'bj-tag-link';
            a.href = urlDe(filtro, categoriaDe(pai));
            a.title = 'Ver todos os torrents com ' + filtro.v;
            if (NOVA_ABA) {
                a.target = '_blank';
                a.rel = 'noopener';
            }
            a.appendChild(span);
            frag.appendChild(a);
        } else {
            frag.appendChild(span);
        }

        var fim = ini + limpo.length;
        if (fim < parte.length) frag.appendChild(document.createTextNode(parte.slice(fim)));
    }

    function processarTexto(no) {
        var texto = no.nodeValue;
        var pai = no.parentNode;
        var frag = document.createDocumentFragment();

        // Caso 1: a linha inteira (ou boa parte dela) é um texto só: "[MKV / H.265 / 4K / ...".
        if (texto.indexOf(' / ') !== -1) {
            var achou = 0;

            texto.split(DIVISOR).forEach(function (parte) {
                var tipo = tipoDe(parte);

                if (tipo) {
                    achou++;
                    etiqueta(parte, tipo, frag, pai);
                } else if (parte) {
                    frag.appendChild(document.createTextNode(parte));
                }
            });

            // Só troca se parece mesmo uma linha de formato (2 termos ou mais).
            if (achou >= 2) pai.replaceChild(frag, no);
            return;
        }

        // Caso 2: o termo está sozinho no seu texto (cada termo dentro do seu próprio <span>, por exemplo).
        // Só vale se a linha em volta tem barras e 2 termos ou mais.
        var tipoUnico = tipoDe(texto);
        if (tipoUnico && pai.parentNode && pai.parentNode.textContent.indexOf(' / ') !== -1 && contar(pai.parentNode.textContent) >= 2) {
            etiqueta(texto, tipoUnico, frag, pai);
            pai.replaceChild(frag, no);
        }
    }

    // Selo "Free" da linha de formato: vira link para a busca só de torrents free.
    function marcarFree(raiz) {
        if (!LINKAR || !raiz.querySelectorAll) return;

        var selos = [].slice.call(raiz.querySelectorAll('.group_info strong.torrent_label.free'));

        if (raiz.matches && raiz.matches('.group_info strong.torrent_label.free')) selos.push(raiz);

        selos.forEach(function (selo) {
            if (selo.closest('a')) return;

            var cats = FREE_POR_CATEGORIA ? categoriaDe(selo).map(function (c) { return '&filter_cat[' + c + ']=1'; }).join('') : '';
            var a = document.createElement('a');

            a.className = 'bj-tag-link';
            a.href = '/torrents.php?freetorrent=1&tags_type=0&order=time&way=desc' + cats + '&action=basic&searchsubmit=1';
            a.title = 'Ver todos os torrents free';
            if (NOVA_ABA) {
                a.target = '_blank';
                a.rel = 'noopener';
            }

            selo.parentNode.insertBefore(a, selo);
            a.appendChild(selo);
        });
    }

    // Marca as barras " / " da linha de formato com <span class="bj-sep">, para o CSS poder trocá-las por um ponto.
    // O texto continua "/" (copiar e colar não muda). Só mexe em texto solto dentro de .group_info.
    var BARRA = /(\s\/\s)/;

    function marcarBarras(raiz) {
        var alvos = [];
        var dono = raiz.closest ? raiz.closest('.group_info') : null;

        if (dono) alvos.push(dono);
        if (raiz.querySelectorAll) alvos = alvos.concat([].slice.call(raiz.querySelectorAll('.group_info')));

        alvos.forEach(function (alvo) {
            var nos = [];

            Array.prototype.forEach.call(alvo.childNodes, function (n) {
                if (n.nodeType === 3 && n.nodeValue.indexOf(' / ') !== -1) nos.push(n);
            });

            nos.forEach(function (no) {
                var frag = document.createDocumentFragment();

                no.nodeValue.split(BARRA).forEach(function (parte) {
                    if (parte === ' / ') {
                        frag.appendChild(document.createTextNode(' '));
                        var b = document.createElement('span');
                        b.className = 'bj-sep';
                        b.textContent = '/';
                        frag.appendChild(b);
                        frag.appendChild(document.createTextNode(' '));
                    } else if (parte) {
                        frag.appendChild(document.createTextNode(parte));
                    }
                });

                alvo.replaceChild(frag, no);
            });
        });
    }

    function varrer(raiz) {
        var andador = document.createTreeWalker(raiz, NodeFilter.SHOW_TEXT, null, false);
        var nos = [];
        var no;

        while ((no = andador.nextNode())) {
            var pai = no.parentNode;
            if (pai && pai.nodeType === 1 && !pai.closest(IGNORAR)) nos.push(no);
        }

        nos.forEach(processarTexto);
        marcarBarras(raiz);
        marcarFree(raiz);
    }

    varrer(document.body);

    // Linhas carregadas depois (abrir um grupo de torrents, paginação, busca ao vivo).
    var pendentes = [];
    var agendado = false;

    function esvaziar() {
        agendado = false;
        var lote = pendentes;
        pendentes = [];
        lote.forEach(function (n) {
            if (n.nodeType === 1 && document.body.contains(n)) varrer(n);
        });
    }

    new MutationObserver(function (mudancas) {
        mudancas.forEach(function (m) {
            Array.prototype.forEach.call(m.addedNodes, function (n) {
                if (n.nodeType === 1 && !n.classList.contains('bj-tag') && !n.classList.contains('bj-tag-link') && !n.classList.contains('bj-sep')) pendentes.push(n);
            });
        });

        if (pendentes.length && !agendado) {
            agendado = true;
            window.requestAnimationFrame(esvaziar);
        }
    }).observe(document.body, { childList: true, subtree: true });
})();
