/* IGL · desenhos do livro de Leitura Musical (scripts do próprio livro: book.js, nc.js, baixo.js, canto.js) */
window.IGL_LIVRO_CSS=window.IGL_LIVRO_CSS||{};window.IGL_LIVRO_CSS["LEI"]=".ig-livro h3,.ig-livro h4,.ig-livro .h-pag{hyphens:none}\n.ig-livro p{margin:0 0 2.6mm;text-align:justify;orphans:2;widows:2}\n.ig-livro b,.ig-livro strong{color:var(--navy);font-weight:700}\n.ig-livro img{max-width:100%}\n.ig-livro .tag-n{display:inline-block;font-size:8pt;letter-spacing:.2em;text-transform:uppercase;font-weight:700;color:#fff;background:var(--azul);padding:1.5mm 4mm;border-radius:1mm}\n.ig-livro .chips{display:flex;gap:2mm}\n.ig-livro .chips span{font-family:\"Bebas Neue\";font-size:11pt;letter-spacing:.06em;border:.35mm solid var(--azul);color:#fff;padding:.5mm 2.5mm;border-radius:1mm}\n.ig-livro .ab-mod{background:var(--navy);color:#fff}\n.ig-livro .ab-mod .grande{position:absolute;right:-10mm;top:16mm;font-family:\"Bebas Neue\";font-size:330pt;line-height:.8;color:var(--navy-80)}\n.ig-livro .ab-mod .txt{position:absolute;top:32mm;left:22mm;right:24mm}\n.ig-livro .ab-mod .eb{font-size:7.5pt;font-weight:700;letter-spacing:.18em;text-transform:uppercase;color:var(--claro)}\n.ig-livro .ab-mod h1{font-family:\"Bebas Neue\";font-weight:400;font-size:70pt;line-height:.9;margin:2mm 0 6mm}\n.ig-livro .ab-mod .lead{font-size:11pt;color:var(--azul-20);max-width:110mm;text-align:left}\n.ig-livro .ab-mod .card{position:absolute;right:22mm;bottom:24mm;width:96mm;background:#fff;color:var(--preto);border-radius:3mm;padding:6mm}\n.ig-livro .ab-mod .card ol{margin:2mm 0 0;padding-left:0;list-style:none;counter-reset:a}\n.ig-livro .ab-mod .card li{display:flex;gap:2.5mm;font-size:8.4pt;margin-bottom:1.3mm;line-height:1.35}\n.ig-livro .ab-mod .card li span{font-family:\"Bebas Neue\";font-size:11pt;color:var(--azul);width:6mm;flex:none}\n.ig-livro .aula{break-before:page}\n.ig-livro .ab-aula{background:var(--preto);color:#fff;border-radius:3mm;padding:9mm 9mm 8mm;position:relative;overflow:hidden;margin-bottom:6mm}\n.ig-livro .ab-aula .num{font-family:\"Bebas Neue\";font-size:78pt;line-height:.8;color:var(--azul)}\n.ig-livro .ab-aula .eb{font-size:7pt;font-weight:700;letter-spacing:.18em;text-transform:uppercase;color:var(--claro);margin-bottom:2mm}\n.ig-livro .ab-aula h2{font-family:\"Bebas Neue\";font-weight:400;font-size:34pt;line-height:.95;margin:3mm 0 0;max-width:120mm}\n.ig-livro .ab-aula h2,.ig-livro .run{string-set:aula attr(data-run)}\n.ig-livro .ab-aula .pk{position:absolute;right:-14mm;top:-16mm;width:70mm;opacity:1}\n.ig-livro .ab-aula .obj{margin-top:5mm;background:rgba(255,255,255,.08);border-left:1.4mm solid var(--azul);padding:3mm 4mm;font-size:9.4pt;color:#E6EAF2;border-radius:0 2mm 2mm 0}\n.ig-livro .ab-aula .obj b{color:#fff;font-size:7pt;letter-spacing:.16em;text-transform:uppercase;display:block;margin-bottom:.5mm}\n.ig-livro .str-mod{string-set:modulo content(text);height:0;overflow:hidden;margin:0;font-size:0}\n.ig-livro h3{font-family:\"Bebas Neue\";font-weight:400;font-size:20pt;line-height:1;color:var(--navy);margin:7mm 0 3mm;display:flex;align-items:center;gap:3mm;break-after:avoid}\n.ig-livro h3::after{content:\"\";flex:1;height:.3mm;background:var(--azul-20)}\n.ig-livro h4{font-size:10pt;font-weight:700;color:var(--navy);margin:5mm 0 2mm;break-after:avoid}\n.ig-livro .eyebrow{font-size:7.5pt;font-weight:700;letter-spacing:.18em;text-transform:uppercase;color:var(--azul)}\n.ig-livro .lead{font-size:10.6pt;line-height:1.55;color:var(--navy-80);font-weight:500}\n.ig-livro ul.l{list-style:none;margin:1mm 0 3mm;padding:0}\n.ig-livro ul.l li{padding-left:5mm;position:relative;margin-bottom:1.2mm}\n.ig-livro ul.l li::before{content:\"\";position:absolute;left:0;top:1.9mm;width:2mm;height:2mm;background:var(--azul);border-radius:50% 50% 50% 0;transform:rotate(-45deg)}\n.ig-livro ol.n{margin:1mm 0 3mm;padding-left:6mm}\n.ig-livro ol.n li{margin-bottom:1.2mm}\n.ig-livro .q{border-radius:2.5mm;padding:4mm 5mm;margin:4mm 0;break-inside:avoid}\n.ig-livro .q .qt{font-size:7.3pt;font-weight:800;letter-spacing:.16em;text-transform:uppercase;margin-bottom:1.5mm}\n.ig-livro .q p:last-child,.ig-livro .q ul:last-child{margin-bottom:0}\n.ig-livro .q-conceito{background:var(--navy);color:#fff}\n.ig-livro .q-conceito .qt{color:var(--claro)}\n.ig-livro .q-conceito b{color:#fff}\n.ig-livro .q-dica{background:var(--azul-10);border-left:1.6mm solid var(--azul)}\n.ig-livro .q-dica .qt{color:var(--navy)}\n.ig-livro .q-atencao{border:.5mm solid var(--navy)}\n.ig-livro .q-atencao .qt{color:var(--navy)}\n.ig-livro .q-saiba{background:var(--azul-10)}\n.ig-livro .q-saiba .qt{color:var(--azul)}\n.ig-livro .q-hist{background:#F6F7FA;border-top:1.2mm solid var(--navy)}\n.ig-livro .q-hist .qt{color:var(--navy)}\n.ig-livro .linha-tempo{display:grid;grid-template-columns:16mm 1fr;gap:1.5mm 3mm;font-size:8.6pt}\n.ig-livro .linha-tempo b{font-family:\"Bebas Neue\";font-size:13pt;font-weight:400;color:var(--azul);line-height:1.1}\n.ig-livro figure{margin:4mm 0;break-inside:avoid;text-align:center}\n.ig-livro figure img{display:block;margin:0 auto}\n.ig-livro figcaption{font-size:7pt;color:var(--cinza);margin-top:1.5mm;letter-spacing:.02em}\n.ig-livro .svg-tab,.ig-livro .svg-pauta,.ig-livro .svg-braco,.ig-livro .svg-levada{width:100%;display:block}\n.ig-livro .acordes{display:flex;gap:6mm;justify-content:center;flex-wrap:wrap;margin:3mm 0;break-inside:avoid}\n.ig-livro .acorde{width:30mm;text-align:center}\n.ig-livro .acorde .leg{font-size:7pt;color:var(--cinza)}\n.ig-livro .svg-acorde{width:100%}\n.ig-livro .lado{display:grid;grid-template-columns:1fr 1fr;gap:5mm;align-items:start}\n.ig-livro .tabela{width:100%;border-collapse:collapse;font-size:8.6pt;margin:3mm 0;break-inside:avoid}\n.ig-livro .tabela th{background:var(--navy);color:#fff;font-size:7pt;letter-spacing:.1em;text-transform:uppercase;padding:2mm;text-align:left}\n.ig-livro .tabela td{padding:1.8mm 2mm;border-bottom:.3mm solid var(--azul-20)}\n.ig-livro .tabela tr:nth-child(even) td{background:#F7F8FB}\n.ig-livro .tabela.c td,.ig-livro .tabela.c th{text-align:center}\n.ig-livro .ex{border:.4mm solid var(--linha);border-radius:2.5mm;margin:3.5mm 0;break-inside:avoid;overflow:hidden}\n.ig-livro .ex-h{display:flex;align-items:center;gap:3mm;background:var(--azul-10);padding:2.2mm 4mm;border-bottom:.4mm solid var(--linha)}\n.ig-livro .ex-h .cod{font-family:\"Bebas Neue\";font-size:13pt;color:#fff;background:var(--navy);padding:.2mm 2.5mm;border-radius:1mm;flex:none}\n.ig-livro .ex-h .t{font-weight:700;color:var(--navy);font-size:9.2pt;flex:1}\n.ig-livro .ex-h .meta{font-size:7pt;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--cinza);white-space:nowrap}\n.ig-livro .ex-b{padding:3mm 4mm}\n.ig-livro .ex-b p{font-size:9pt}\n.ig-livro .ex-b p:last-child{margin-bottom:0}\n.ig-livro .resp{border-bottom:.35mm solid var(--linha);display:inline-block;min-width:16mm;height:5mm}\n.ig-livro .linhas{background:repeating-linear-gradient(transparent 0 7.4mm,var(--linha) 7.4mm 7.7mm);height:15.4mm}\n.ig-livro .check{width:100%;border-collapse:collapse;font-size:8.6pt;break-inside:avoid;margin:3mm 0}\n.ig-livro .check th{background:var(--navy);color:#fff;font-size:7pt;font-weight:700;letter-spacing:.1em;text-transform:uppercase;padding:2mm 3mm;text-align:left}\n.ig-livro .check td{padding:2mm 3mm;border-bottom:.3mm solid var(--azul-20)}\n.ig-livro .check td.c,.ig-livro .check th.c{text-align:center;width:16mm}\n.ig-livro .cx{display:inline-block;width:3.6mm;height:3.6mm;border:.4mm solid var(--navy);border-radius:.8mm;vertical-align:middle}\n.ig-livro .revisao{break-before:page}\n.ig-livro .selo-rev{display:inline-block;font-family:\"Bebas Neue\";font-size:12pt;color:#fff;background:var(--azul);padding:.5mm 3mm;border-radius:1mm;margin-bottom:2mm;letter-spacing:.04em}\n.ig-livro .h-pag{font-family:\"Bebas Neue\";font-weight:400;font-size:40pt;line-height:1;color:var(--navy);margin:1mm 0 5mm}\n.ig-livro .toc a{color:inherit;text-decoration:none}\n.ig-livro .toc .mod{font-family:\"Bebas Neue\";font-size:15pt;color:var(--azul);margin:5mm 0 1mm;letter-spacing:.03em}\n.ig-livro .toc .it{display:grid;grid-template-columns:13mm 1fr auto;align-items:baseline;gap:3mm;padding:2.2mm 0;border-bottom:.3mm solid var(--azul-20)}\n.ig-livro .toc .it .n{font-family:\"Bebas Neue\";font-size:18pt;color:var(--azul);line-height:1}\n.ig-livro .toc .it .t{font-weight:700;color:var(--navy);font-size:9.6pt}\n.ig-livro .toc .it a::after{content:target-counter(attr(href),page);font-family:\"Bebas Neue\";font-size:13pt;color:var(--navy)}\n.ig-livro .pend{background:#FFF4D6;border:.4mm dashed #B8860B;color:#6B4E00;font-size:7.5pt;padding:1.5mm 3mm;border-radius:1mm;margin:2mm 0;break-inside:avoid}\n.ig-livro .quebra{break-before:page}\n.ig-livro .mapa-mus{display:flex;flex-wrap:wrap;gap:1.5mm;margin:3mm 0 4mm}\n.ig-livro .mapa-mus span{font-family:\"Bebas Neue\";font-size:12pt;letter-spacing:.03em;padding:1.6mm 3mm;border-radius:1.2mm;background:var(--azul-10);color:var(--navy)}\n.ig-livro .mapa-mus span.r{background:var(--navy);color:#fff}\n.ig-livro .mapa-mus span.i{background:var(--claro)}\n.ig-livro .mapa-mus span.p{background:var(--azul);color:#fff}\n.ig-livro .mapa-mus span.s{background:var(--preto);color:#fff}\n.ig-livro .processo{display:flex;gap:1mm;margin:3mm 0}\n.ig-livro .processo span{flex:1;text-align:center;font-family:\"Bebas Neue\";font-size:11.5pt;color:#fff;background:var(--navy);padding:2mm 0;clip-path:polygon(0 0,88% 0,100% 50%,88% 100%,0 100%,12% 50%)}\n.ig-livro .processo span:first-child{clip-path:polygon(0 0,88% 0,100% 50%,88% 100%,0 100%)}\n.ig-livro .processo span:nth-child(even){background:var(--azul)}\n.ig-livro .musica{display:grid;grid-template-columns:1fr 30mm;gap:5mm;align-items:center;border:.4mm solid var(--linha);border-radius:2.5mm;padding:3mm 4mm;margin:3mm 0;break-inside:avoid}\n.ig-livro .musica .m-t{font-family:\"Bebas Neue\";font-size:17pt;color:var(--navy);line-height:1}\n.ig-livro .musica .m-a{font-size:8pt;color:var(--cinza);margin:.5mm 0 1mm;font-weight:600}\n.ig-livro .musica .tabela{margin:1mm 0 0;font-size:8pt}\n.ig-livro .musica .tabela td{padding:1.1mm 1.5mm}\n.ig-livro .musica .qr{text-align:center}\n.ig-livro .musica .qr svg{width:26mm;height:26mm;display:block;margin:0 auto}\n.ig-livro .musica .qr span{display:block;font-size:6.5pt;color:var(--cinza);margin-top:1mm;letter-spacing:.08em;text-transform:uppercase}\n.ig-livro .selo-n1{border:.6mm solid var(--navy);border-radius:3mm;padding:4mm 6mm;margin-top:5mm;break-inside:avoid;background:var(--azul-10)}\n.ig-livro .selo-n1 .sn-t{font-family:\"Bebas Neue\";font-size:20pt;color:var(--navy);margin-bottom:2mm}\n.ig-livro .ouvir{display:grid;grid-template-columns:1fr 1fr;gap:3mm}\n.ig-livro .ouvir div{border-left:1.2mm solid var(--azul);background:#F6F7FA;padding:2.5mm 3.5mm;break-inside:avoid;font-size:8.4pt}\n.ig-livro .ouvir b.n{font-family:\"Bebas Neue\";font-weight:400;font-size:14pt;color:var(--navy);display:block;line-height:1}\n.ig-livro .dic .acordes{gap:2.5mm;margin:1.5mm 0}\n.ig-livro .dic h4{margin-top:2mm}\n.ig-livro .mais-pratica{margin-top:6mm;padding-top:1mm;border-top:.8mm solid var(--azul)}\n.ig-livro h3.mp{color:var(--azul)}\n.ig-livro h3.mp::before{content:\"+ \";color:var(--navy)}\n.ig-livro p.mp-i{font-size:8.8pt;color:var(--cinza);margin-top:0}\n.ig-livro .perm td{font-size:8pt;padding:1.4mm 1mm;white-space:nowrap}\n.ig-livro .mp-ab{break-inside:avoid}\n.ig-livro .mus{font-family:\"Noto Music\";font-size:15pt;line-height:0;vertical-align:-1mm;font-weight:400}\n.ig-livro .cromatica td,.ig-livro .cromatica th{padding:1.4mm .8mm;font-size:8pt}\n.ig-livro .so-imp{display:none}\n.ig-livro .dd{break-inside:avoid;margin-bottom:1mm}\n.ig-livro .dd>b{display:block;font-size:8pt;color:var(--navy);margin-bottom:.5mm}\n.ig-livro .ab-aula .cod-nc{position:absolute;right:8mm;bottom:7mm;font-family:\"Bebas Neue\";font-size:12pt;letter-spacing:.08em;color:#fff;border:.35mm solid var(--azul);padding:.3mm 2.5mm;border-radius:1mm}\n.ig-livro .ab-aula .area{display:inline-block;font-size:6.8pt;font-weight:800;letter-spacing:.18em;text-transform:uppercase;padding:1mm 2.6mm;border-radius:1mm;margin-bottom:2mm;background:var(--azul);color:#fff}\n.ig-livro .ab-aula.TEO .area{background:#fff;color:var(--navy)}\n.ig-livro .ab-aula.LME .area{background:var(--azul)}\n.ig-livro .ab-aula.LRI .area{background:var(--navy);border:.3mm solid var(--azul)}\n.ig-livro .ab-aula.PER .area{background:var(--claro);color:var(--preto)}\n.ig-livro .ab-aula.TEO{background:var(--preto)}\n.ig-livro .ab-aula.LME{background:var(--navy)}\n.ig-livro .ab-aula.LRI{background:#2F3140}\n.ig-livro .ab-aula.PER{background:#1E2B45}\n.ig-livro .ab-aula .num{font-size:64pt}\n.ig-livro .ab-aula h2{font-size:30pt}\n.ig-livro .vf{margin:2mm 0;break-inside:avoid}\n.ig-livro .vf svg{display:block}\n.ig-livro figure .vf{margin:0}\n.ig-livro .teclado{max-width:110mm;margin:0 auto}\n.ig-livro .teclado.p{max-width:80mm}\n.ig-livro .duas{display:grid;grid-template-columns:1fr 1fr;gap:5mm;align-items:start}\n.ig-livro .tres{display:grid;grid-template-columns:1fr 1fr 1fr;gap:4mm;align-items:start}\n.ig-livro .formula{display:flex;justify-content:center;gap:1.2mm;margin:3mm 0;flex-wrap:wrap}\n.ig-livro .formula span{font-family:\"Bebas Neue\";font-size:15pt;min-width:9mm;text-align:center;padding:1mm 2mm;border-radius:1.2mm;background:var(--navy);color:#fff}\n.ig-livro .formula span.s{background:var(--azul)}\n.ig-livro .formula span.n{background:var(--azul-10);color:var(--navy)}\n.ig-livro .aud{display:grid;grid-template-columns:24mm 1fr;gap:4mm;align-items:center;border:.4mm solid var(--azul);border-radius:2.5mm;padding:3mm 4mm;margin:3mm 0;break-inside:avoid;background:#F8F9FC}\n.ig-livro .aud .qrph{width:22mm;height:22mm;border:.4mm dashed var(--azul);border-radius:1.5mm;display:flex;align-items:center;justify-content:center;text-align:center;font-size:6pt;color:var(--cinza);font-weight:700;letter-spacing:.06em;text-transform:uppercase;line-height:1.3}\n.ig-livro .aud .qrph svg{width:22mm;height:22mm}\n.ig-livro .aud .at{font-weight:800;font-size:7.3pt;letter-spacing:.14em;text-transform:uppercase;color:var(--navy);margin-bottom:1mm}\n.ig-livro .aud p{font-size:8.6pt;margin:0}\n.ig-livro .grade-resp{display:grid;gap:1.5mm}\n.ig-livro .grade-resp .lin{display:grid;grid-template-columns:8mm 1fr;align-items:center;gap:2mm;font-size:8.6pt}\n.ig-livro .grade-resp .lin b.k{font-family:\"Bebas Neue\";font-size:12pt;color:var(--azul);font-weight:400}\n.ig-livro .opts{display:flex;gap:2mm;flex-wrap:wrap}\n.ig-livro .opts>span{border:.35mm solid var(--linha);border-radius:1mm;padding:.3mm 2.4mm;font-size:8pt;font-weight:600;color:var(--navy)}\n.ig-livro .ver{font-size:8pt;color:var(--cinza);border-top:.3mm dashed var(--linha);padding-top:2mm;margin-top:3mm}\n.ig-livro .ver b{color:var(--azul)}\n.ig-livro .resumo{background:var(--azul-10);border-radius:2.5mm;padding:3.5mm 5mm;margin:4mm 0;break-inside:avoid}\n.ig-livro .resumo .qt{font-size:7.3pt;font-weight:800;letter-spacing:.16em;text-transform:uppercase;color:var(--navy);margin-bottom:1.5mm}\n.ig-livro .resumo ul{margin:0;padding-left:4.5mm;font-size:8.8pt}\n.ig-livro .pauta-branca{height:22mm;background:repeating-linear-gradient(transparent 0 2.6mm,var(--preto) 2.6mm 2.85mm);background-size:100% 2.85mm;background-repeat:repeat-y;margin:3mm 0;clip-path:inset(0 0 calc(100% - 12.6mm) 0)}\n.ig-livro .pb{position:relative;height:13mm;margin:9mm 0 6mm}\n.ig-livro .pb::before{content:\"\";position:absolute;left:0;right:0;top:0;height:11.4mm;background:linear-gradient(var(--preto),var(--preto)) 0 0/100% .25mm no-repeat,linear-gradient(var(--preto),var(--preto)) 0 2.8mm/100% .25mm no-repeat,linear-gradient(var(--preto),var(--preto)) 0 5.6mm/100% .25mm no-repeat,linear-gradient(var(--preto),var(--preto)) 0 8.4mm/100% .25mm no-repeat,linear-gradient(var(--preto),var(--preto)) 0 11.2mm/100% .25mm no-repeat}\n.ig-livro .pb.sol::after{content:\"𝄞\";font-family:\"Noto Music\";position:absolute;left:.5mm;top:-4.4mm;font-size:27pt;line-height:1;color:var(--preto)}\n.ig-livro .pb.fa::after{content:\"𝄢\";font-family:\"Noto Music\";position:absolute;left:.5mm;top:-3.2mm;font-size:22pt;line-height:1;color:var(--preto)}\n.ig-livro .niv-card{position:absolute;right:22mm;left:22mm;bottom:24mm;display:grid;grid-template-columns:1fr 1fr;gap:4mm}\n.ig-livro .niv-card .c{background:#fff;color:var(--preto);border-radius:3mm;padding:4.5mm 5mm}\n.ig-livro .niv-card .c .eyebrow{margin-bottom:1mm}\n.ig-livro .niv-card .c ol{margin:0;padding:0;list-style:none}\n.ig-livro .niv-card .c li{display:flex;gap:2mm;font-size:7.6pt;line-height:1.3;margin-bottom:.9mm}\n.ig-livro .niv-card .c li span{font-family:\"Bebas Neue\";font-size:10pt;color:var(--azul);width:5mm;flex:none}\n.ig-livro .toc .area-t{font-size:7.5pt;font-weight:800;letter-spacing:.16em;text-transform:uppercase;color:var(--navy);margin:3mm 0 0}\n.ig-livro .toc .it{padding:1.4mm 0}\n.ig-livro .toc .it .n{font-size:13pt}\n.ig-livro .toc .it .t{font-size:8.8pt}\n.ig-livro .toc .it .t small{font-weight:600;color:var(--azul);margin-left:1.5mm;font-size:7pt;letter-spacing:.06em}\n.ig-livro .cxs{display:grid;grid-template-columns:repeat(4,1fr);gap:2mm}\n.ig-livro .cxs div{border:.35mm solid var(--linha);border-radius:1.5mm;padding:1.5mm 2mm;font-size:8pt;text-align:center}\n.ig-livro .cxs.w{grid-template-columns:repeat(8,1fr);gap:1.5mm}\n.ig-livro .cxs.w div{padding:1.2mm .8mm}\n.ig-livro .cxs.w .opts{justify-content:center;gap:1mm}\n.ig-livro .cxs.w .opts>span{padding:.3mm 1.4mm}\n.ig-livro .cxs div b{display:block;font-family:\"Bebas Neue\";font-weight:400;font-size:12pt;color:var(--azul)}\n.ig-livro .ac{font-family:'Noto Music';font-size:1.3em;line-height:0;font-weight:400;vertical-align:-.02em;margin:0 .02em}\n.ig-livro .tabela .mus{font-size:18pt}\n.ig-livro .gab p{font-size:8.4pt;text-align:left;margin-bottom:1.6mm}\n.ig-livro .gab h4{margin-top:4mm}\n.ig-livro .confira{border:.4mm solid var(--azul);border-radius:2.5mm;padding:3mm 4mm;margin:3mm 0 4mm;break-inside:avoid;background:#F8F9FC}\n.ig-livro .confira .cf-t{font-size:7.3pt;font-weight:800;letter-spacing:.16em;text-transform:uppercase;color:var(--azul);margin-bottom:1.5mm}\n.ig-livro .confira .cf-t::before{content:\"✓ \";color:var(--navy)}\n.ig-livro .confira .cf-g{display:grid;grid-template-columns:1fr;gap:3mm}\n.ig-livro .confira .cf-l{font-size:6.8pt;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--cinza);margin-bottom:1mm}\n.ig-livro .confira .teclado{max-width:none}\n.ig-livro .confira .cf-n{font-size:7.4pt;color:var(--cinza);margin-top:2mm}\n.ig-livro h3 .ac,.ig-livro .h-pag .ac{font-size:1.05em;line-height:1;vertical-align:.3em;margin:0 .08em 0 .12em}\n.ig-livro .pr{position:relative;height:12mm;margin:3mm 0 3mm 6mm;border-left:.3mm solid var(--preto);border-right:.8mm solid var(--preto);background:linear-gradient(var(--preto),var(--preto)) 0 50%/100% .3mm no-repeat}\n.ig-livro .pr::after{content:\"\";position:absolute;left:50%;top:0;bottom:0;border-left:.3mm solid var(--preto)}\n.ig-livro .pr b{position:absolute;left:-6mm;top:3mm;font-size:9pt;color:var(--navy)}\n.ig-livro .seta{font-family:\"DejaVu Setas\";font-weight:700;font-size:1.05em;line-height:0}\n.ig-livro .check th.c{width:22mm;white-space:nowrap}\n.ig-livro .gp{margin:2mm 0;break-inside:avoid}\n.ig-livro .poli{border-collapse:collapse;margin:3mm auto;break-inside:avoid;font-size:8.5pt}\n.ig-livro .poli th{font-weight:700;color:var(--navy);padding:1mm 3mm;text-align:right;white-space:nowrap}\n.ig-livro .poli td{width:9mm;height:8mm;border:.35mm solid var(--linha);text-align:center;font-size:12pt;color:var(--navy)}\n.ig-livro .poli tr.n td{border:none;height:5mm;font-size:7.5pt;color:var(--cinza)}\n.ig-livro .poli.grid td{width:8.6mm;height:7mm;font-size:11pt}\n.ig-livro .poli.grid td.b{border-left:.6mm solid var(--navy)}\n.ig-livro .poli.grid tr.n td{font-weight:700}\n.ig-livro .tec{margin:3mm auto;break-inside:avoid}\n.ig-livro .tec.g{max-width:150mm}\n.ig-livro .tec.m{max-width:118mm}\n.ig-livro .tec.p{max-width:78mm}\n.ig-livro .maos{max-width:120mm;margin:2mm auto}\n.ig-livro .acordes-t{display:grid;grid-template-columns:repeat(4,1fr);gap:3mm;margin:3mm 0;break-inside:avoid}\n.ig-livro .acordes-t.c3{grid-template-columns:repeat(3,1fr)}\n.ig-livro .acordes-t.c2{grid-template-columns:1fr 1fr}\n.ig-livro .acorde-t{border:.35mm solid var(--linha);border-radius:2.5mm;padding:2.2mm 2.5mm 2mm;background:#fff;break-inside:avoid}\n.ig-livro .acorde-t .ac-h{display:flex;align-items:baseline;gap:2mm;margin-bottom:1mm}\n.ig-livro .acorde-t .cif{font-family:\"Bebas Neue\";font-size:19pt;line-height:1;color:var(--navy)}\n.ig-livro .acorde-t .nm{font-size:7pt;font-weight:700;color:var(--azul);letter-spacing:.06em;text-transform:uppercase}\n.ig-livro .acorde-t .tec{margin:0}\n.ig-livro .acorde-t .ac-n{font-size:7.4pt;font-weight:700;color:var(--cinza);text-align:center;margin-top:1mm}\n.ig-livro .mec{border-radius:2.5mm;margin:4mm 0;break-inside:auto;border:.5mm solid var(--navy)}\n.ig-livro .mec-h{background:var(--navy);color:#fff;display:flex;align-items:center;gap:3mm;padding:2.4mm 4mm;border-radius:2mm 2mm 0 0;break-after:avoid}\n.ig-livro .mec-h .tag{font-family:\"Bebas Neue\";font-size:15pt;letter-spacing:.04em;line-height:1}\n.ig-livro .mec-h .t{font-weight:700;font-size:9pt;flex:1}\n.ig-livro .mec-h .meta{font-size:7pt;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--claro)}\n.ig-livro .mec-b{padding:3mm 4mm}\n.ig-livro .mec-b p{font-size:9pt}\n.ig-livro .bpm{display:flex;gap:2mm;align-items:center;margin-top:2mm;flex-wrap:wrap}\n.ig-livro .bpm .l{font-size:7pt;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:var(--navy);margin-right:1mm}\n.ig-livro .bpm span:not(.l){display:flex;align-items:center;gap:1.2mm;border:.35mm solid var(--linha);border-radius:1.2mm;padding:.8mm 2.2mm;font-family:\"Bebas Neue\";font-size:12pt;color:var(--navy)}\n.ig-livro .bpm span:not(.l)::after{content:\"\";width:3.2mm;height:3.2mm;border:.35mm solid var(--azul);border-radius:.6mm}\n.ig-livro .bpm span small{font-family:Montserrat;font-size:6pt;font-weight:700;color:var(--cinza)}\n.ig-livro .q-piano{background:#F4F5FA;border-left:1.6mm solid var(--navy)}\n.ig-livro .q-piano .qt{color:var(--navy)}\n.ig-livro .q-teclado{background:var(--azul-10);border-left:1.6mm solid var(--azul)}\n.ig-livro .q-teclado .qt{color:var(--azul)}\n.ig-livro .q-piano .qt::before{content:\"♪ \";}\n.ig-livro .q-teclado .qt::before{content:\"♪ \";}\n.ig-livro .partes{display:grid;grid-template-columns:1fr 1fr;gap:1.2mm 6mm;font-size:8.3pt;margin:2mm 0}\n.ig-livro .partes div{display:flex;gap:2mm;align-items:baseline;line-height:1.35}\n.ig-livro .partes b.k{font-family:\"Bebas Neue\";font-weight:400;font-size:12.5pt;color:#fff;background:var(--navy);border-radius:50%;width:5.6mm;height:5.6mm;display:inline-flex;align-items:center;justify-content:center;flex:none;line-height:1}\n.ig-livro .fig-num circle.k{fill:#252756}\n.ig-livro .tipos{display:grid;grid-template-columns:repeat(3,1fr);gap:3mm;margin:3mm 0}\n.ig-livro .tipos .c{border:.35mm solid var(--linha);border-radius:2.5mm;padding:3mm;break-inside:avoid;background:#fff}\n.ig-livro .tipos .c svg{width:100%;height:auto;display:block;margin-bottom:2mm}\n.ig-livro .tipos .c h4{margin:0 0 1mm;font-size:9pt;color:var(--navy)}\n.ig-livro .tipos .c p{font-size:7.8pt;margin:0;line-height:1.4}\n.ig-livro .tipos .c .tag{display:inline-block;font-size:6.2pt;font-weight:800;letter-spacing:.1em;text-transform:uppercase;color:#fff;background:var(--azul);border-radius:.8mm;padding:.3mm 1.6mm;margin-top:1.5mm}\n.ig-livro .semana{width:100%;border-collapse:collapse;font-size:7.8pt;margin:2mm 0}\n.ig-livro .semana th{background:var(--navy);color:#fff;font-size:7pt;letter-spacing:.06em;text-transform:uppercase;padding:1.4mm 1mm}\n.ig-livro .semana td{border:.3mm solid var(--linha);padding:1.6mm 1.4mm;text-align:center;height:8mm}\n.ig-livro .semana td:first-child{text-align:left;font-weight:700;color:var(--navy);width:34mm}\n.ig-livro .regras{counter-reset:r;display:grid;grid-template-columns:1fr 1fr;gap:2.5mm 5mm;margin:3mm 0}\n.ig-livro .regras>div{counter-increment:r;position:relative;padding-left:10mm;font-size:8.4pt;line-height:1.4;break-inside:avoid}\n.ig-livro .regras>div::before{content:counter(r,decimal-leading-zero);position:absolute;left:0;top:-.6mm;font-family:\"Bebas Neue\";font-size:16pt;color:var(--azul)}\n.ig-livro .regras>div b{display:block;color:var(--navy);font-size:8.8pt;margin-bottom:.4mm}\n.ig-livro .medidas{display:grid;grid-template-columns:70mm 1fr;gap:5mm;align-items:center}\n.ig-livro .ab-aula{background:var(--navy)}\n.ig-livro .dinam{display:grid;grid-template-columns:repeat(6,1fr);gap:2mm;margin:3mm 0;break-inside:avoid}\n.ig-livro .dinam.c3{grid-template-columns:repeat(3,1fr)}\n.ig-livro .dinam>div{border:.35mm solid var(--linha);border-top:1.2mm solid var(--navy);border-radius:2mm;padding:2mm 2mm 2.2mm;text-align:center;background:#fff}\n.ig-livro .dinam>div>b{display:block;font-family:Georgia,\"Times New Roman\",serif;font-weight:700;font-style:italic;font-size:17pt;line-height:1.1;color:var(--navy)}\n.ig-livro .dinam.c3>div>b{font-family:\"Bebas Neue\";font-style:normal;font-weight:400;font-size:22pt;color:#fff;background:var(--navy);width:9mm;height:9mm;border-radius:50%;margin:0 auto 1.5mm;display:flex;align-items:center;justify-content:center}\n.ig-livro .dinam>div>span{display:block;font-size:7.4pt;line-height:1.3;color:var(--preto);margin-top:.8mm}\n.ig-livro .dinam.c3>div>span{font-size:8.2pt;text-align:left}\n.ig-livro .ab-aula .obj{padding-right:32mm}\n.ig-livro .acorde-t .cif{font-family:Montserrat;font-weight:800;font-size:14pt;letter-spacing:-.01em}\n.ig-livro .tabela.compacta td{padding-top:.9mm;padding-bottom:.9mm}\n.ig-livro .mus-aula{border:.45mm solid var(--azul);border-radius:2.5mm;margin:4mm 0;background:#fff;}\n.ig-livro .mus-aula .mu-h{display:flex;align-items:baseline;gap:3mm;background:var(--azul);color:#fff;padding:2mm 4mm;break-after:avoid;border-radius:2mm 2mm 0 0}\n.ig-livro .mus-aula .mu-h .tag{white-space:nowrap;font-family:\"Bebas Neue\";font-size:13pt;letter-spacing:.04em}\n.ig-livro .mus-aula .mu-h .t{font-weight:800;font-size:9.4pt}\n.ig-livro .mus-aula .mu-h .meta{margin-left:auto;text-align:right;font-size:6.4pt;font-weight:700;letter-spacing:.08em;text-transform:uppercase;opacity:.9}\n.ig-livro .mus-aula .mu-b{padding:2.5mm 4mm 3mm}\n.ig-livro .mus-aula .mu-b>p{font-size:8.6pt;margin:1mm 0}\n.ig-livro .mus-aula .mu-f{color:var(--navy)}\n.ig-livro .mus-aula .gp,.ig-livro .mus-aula .vf{break-inside:avoid}\n.ig-livro .mu-pop{display:grid;grid-template-columns:22mm 1fr;gap:3.5mm;align-items:center;border-top:.3mm dashed var(--azul);margin-top:2.5mm;padding-top:2.5mm;break-inside:avoid}\n.ig-livro .mu-pop .qrph{width:20mm;height:20mm;border:.4mm dashed var(--azul);border-radius:1.5mm;display:flex;align-items:center;justify-content:center;text-align:center;font-size:5.8pt;color:var(--cinza);font-weight:700;letter-spacing:.06em;text-transform:uppercase;line-height:1.3}\n.ig-livro .mu-pop .at{font-weight:800;font-size:7pt;letter-spacing:.14em;text-transform:uppercase;color:var(--azul);margin-bottom:.6mm}\n.ig-livro .mu-pop p{font-size:8.4pt;margin:.4mm 0}\n.ig-livro .mus-aula.so-pop .mu-pop{border-top:none;margin-top:0;padding-top:0}\n.ig-livro .notas-seq{display:grid;grid-template-columns:repeat(4,1fr);gap:1.2mm;margin:2mm 0}\n.ig-livro .notas-seq div{border:.3mm solid var(--linha);border-radius:1.5mm;padding:1.2mm 2mm;font-size:8.2pt;font-weight:700;color:var(--navy);text-align:center;background:#F8F9FC}\n.ig-livro .notas-seq div span{display:block;font-size:6.4pt;font-weight:700;color:var(--azul);letter-spacing:.1em;text-transform:uppercase}\n.ig-livro .mapa{display:flex;flex-wrap:wrap;gap:1.2mm;margin:3mm 0 1mm}\n.ig-livro .mapa span{font-family:\"Bebas Neue\";font-size:12.5pt;letter-spacing:.02em;padding:1.2mm 2.6mm;border-radius:1.2mm;background:var(--navy);color:#fff}\n.ig-livro .mapa span.i{background:var(--azul)}\n.ig-livro .mapa span.p{background:var(--azul-10);color:var(--navy)}\n.ig-livro .formula.etapas span{font-size:12pt}\n.ig-livro .esc-grid{display:grid;grid-template-columns:1fr 1fr;gap:3mm 6mm;margin:3mm 0}\n.ig-livro .esc-grid>div{break-inside:avoid;border:.3mm solid var(--azul-20);border-radius:2mm;padding:2mm}\n.ig-livro .esc-grid .tec{margin:1mm 0}\n.ig-livro .esc-grid .esc-l{margin:1mm 0 0;font-size:9pt;color:var(--navy);text-align:center}\n.ig-livro .ded{border-radius:2.5mm;margin:4mm 0;break-inside:auto;border:.5mm solid var(--azul)}\n.ig-livro .ded-h{background:var(--azul);color:#fff;display:flex;align-items:center;gap:3mm;padding:2.4mm 4mm;border-radius:2mm 2mm 0 0;break-after:avoid}\n.ig-livro .ded-h .tag{font-family:\"Bebas Neue\";font-size:15pt;letter-spacing:.04em;line-height:1}\n.ig-livro .ded-h .t{font-weight:700;font-size:9pt;flex:1}\n.ig-livro .ded-h .meta{font-size:7pt;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#fff;opacity:.85}\n.ig-livro .ded-b{padding:3mm 4mm}\n.ig-livro .ded-b p{font-size:9pt}\n.ig-livro .ded-b figure{margin:2mm 0}\n.ig-livro .passos{display:grid;grid-template-columns:repeat(4,1fr);gap:1.5mm;margin:2mm 0}\n.ig-livro .passos div{background:var(--azul-10);border-radius:1.2mm;padding:1.6mm 2mm;font-size:8pt;line-height:1.35}\n.ig-livro .passos div b{display:block;font-family:\"Bebas Neue\";font-size:11pt;color:var(--navy);font-weight:400}\n.ig-livro .guia{margin:1.5mm 0 3mm;padding:1.8mm 2.2mm 1.5mm;border:.3mm solid var(--linha,#DCE3EE);border-radius:2mm;background:#FAFBFD;break-inside:avoid}\n.ig-livro .guia-h{font-size:6.6pt;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:var(--azul);margin-bottom:1.2mm}\n.ig-livro .guia-g{display:grid;gap:2.2mm 3mm}\n.ig-livro .guia-g.c1{grid-template-columns:1fr}\n.ig-livro .guia-g.c2{grid-template-columns:1fr 1fr}\n.ig-livro .guia-g.c3{grid-template-columns:repeat(3,1fr)}\n.ig-livro .guia-g.c4{grid-template-columns:repeat(4,1fr)}\n.ig-livro .guia-c .tec{margin:0}\n.ig-livro .guia-t{font-family:Montserrat;font-weight:800;font-size:8.5pt;color:var(--navy);margin-bottom:.6mm}\n.ig-livro .guia-n{font-size:7pt;color:var(--cinza);margin-top:1mm}\n.ig-livro .guia-m{display:flex;gap:2.5mm;align-items:flex-end}\n.ig-livro .guia-k{min-width:0}\n.ig-livro .guia-l{font-size:6.2pt;font-weight:800;letter-spacing:.12em;margin-bottom:.4mm}\n.ig-livro .guia-k.me .guia-l{color:var(--azul)}\n.ig-livro .guia-k.md .guia-l{color:var(--navy)}\n.ig-livro .guia-w{break-inside:avoid}\n.ig-livro .guia-g.c1 .guia-k .tec svg{max-height:24mm;width:auto;max-width:100%;display:block}\n.ig-livro .bx,.ig-livro .bx-sis{margin:2.5mm 0 3mm;break-inside:avoid}\n.ig-livro .bx-sis .bx{margin:0 0 1mm}\n.ig-livro .braco4{margin:2mm auto;break-inside:avoid}\n.ig-livro .braco4.g{max-width:160mm}\n.ig-livro .braco4.m{max-width:120mm}\n.ig-livro .braco4.p{max-width:80mm}\n.ig-livro .q-5c{background:var(--azul-10);border-left:1.6mm solid var(--azul)}\n.ig-livro .q-5c .qt{color:var(--azul)}\n.ig-livro .grv{border-radius:2.5mm;margin:4mm 0;break-inside:avoid;overflow:hidden;border:.5mm solid var(--azul)}\n.ig-livro .grv-h{background:var(--azul);color:#fff;display:flex;align-items:center;gap:3mm;padding:2.4mm 4mm}\n.ig-livro .grv-h .tag{font-family:\"Bebas Neue\";font-size:15pt;letter-spacing:.04em;line-height:1}\n.ig-livro .grv-h .t{font-weight:700;font-size:9pt;flex:1}\n.ig-livro .grv-h .meta{font-size:7pt;font-weight:700;letter-spacing:.08em;text-transform:uppercase;opacity:.9}\n.ig-livro .grv-b{padding:3mm 4mm}\n.ig-livro .grv-b p{font-size:9pt}\n.ig-livro .dedos-md{display:grid;grid-template-columns:repeat(4,1fr);gap:2mm;margin:2mm 0}\n.ig-livro .dedos-md div{border:.35mm solid var(--linha);border-top:1.2mm solid var(--navy);border-radius:2mm;padding:2mm;text-align:center;background:#fff}\n.ig-livro .dedos-md div b{display:block;font-family:\"Bebas Neue\";font-size:20pt;line-height:1;color:var(--navy)}\n.ig-livro .dedos-md div span{font-size:7.6pt;line-height:1.3}\n.ig-livro .dedos-md.md div b{font-family:Montserrat;font-style:italic;font-weight:800;font-size:17pt}\n.ig-livro .tab-vazia{position:relative;height:18.55mm;margin:3mm 0 2mm;border-left:.5mm solid var(--navy);border-right:.5mm solid var(--navy);background:repeating-linear-gradient(to bottom,#8A93A6 0,#8A93A6 .25mm,transparent .25mm,transparent 6.1mm)}\n.ig-livro .tab-vazia::before{content:\"T\\A A\\A B\";white-space:pre;position:absolute;left:1.5mm;top:3.1mm;font-family:\"Bebas Neue\";font-size:12pt;line-height:4.2mm;color:var(--navy)}\n.ig-livro .mus-aula{break-inside:avoid}\n.ig-livro .mec,.ig-livro .grv{break-inside:avoid}\n.ig-livro .cam{border:.5mm solid var(--navy);border-radius:2.5mm;margin:4mm 0;break-inside:avoid;overflow:hidden}\n.ig-livro .cam-h{background:var(--azul-10);color:var(--navy);padding:2mm 4mm;font-family:\"Bebas Neue\";font-size:14pt;letter-spacing:.04em;line-height:1.1}\n.ig-livro .cam-h small{font-family:Montserrat;font-size:7pt;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--azul);margin-left:2mm}\n.ig-livro .cam table{width:100%;border-collapse:collapse;font-size:8.2pt}\n.ig-livro .cam td{padding:1.3mm 4mm;border-top:.25mm solid var(--azul-20);vertical-align:top;line-height:1.45}\n.ig-livro .cam td:first-child{width:30mm;font-weight:700;color:var(--navy);white-space:nowrap}\n.ig-livro .tesp{border-radius:2.5mm;margin:4mm 0;break-inside:avoid;overflow:hidden;border:.5mm solid var(--navy)}\n.ig-livro .tesp-h{background:var(--navy);color:#fff;display:flex;align-items:center;gap:3mm;padding:2.4mm 4mm}\n.ig-livro .tesp-h .tag{font-family:\"Bebas Neue\";font-size:15pt;letter-spacing:.04em;line-height:1}\n.ig-livro .tesp-h .t{font-weight:700;font-size:9pt;flex:1}\n.ig-livro .tesp-h .meta{font-size:7pt;font-weight:700;letter-spacing:.08em;text-transform:uppercase;opacity:.9}\n.ig-livro .tesp-b{padding:3mm 4mm}\n.ig-livro .tesp-b p{font-size:9pt}\n.ig-livro .iv-bl{break-inside:avoid;margin-bottom:3mm}\n.ig-livro .iv-row{background:var(--azul-10,#EEF1F7);border-radius:1.5mm;padding:1.2mm 3mm;font-size:8pt;color:#252756;text-align:center;margin:1mm 0}\n.ig-livro .iv-row b{color:#6E86AF}\n.ig-livro .iv-ps{display:grid;grid-template-columns:repeat(4,1fr);gap:1.6mm 2mm;margin:1.2mm 0 1.5mm;break-inside:avoid}\n.ig-livro .iv-p{border:.3mm solid #C9D3E6;border-radius:1.4mm;padding:.8mm 1mm .4mm;break-inside:avoid}\n.ig-livro .iv-ph{display:flex;justify-content:space-between;align-items:baseline;font-size:8pt;color:#252756;padding:0 .5mm .3mm}\n.ig-livro .iv-ph .iv-qq{font-size:6.8pt;font-weight:800;color:#6E86AF}\n.ig-livro .iv-ph .iv-qq.esp{color:#fff;background:#252756;border-radius:1mm;padding:0 1mm}\n.ig-livro .iv-ph .iv-xii{font-size:5.8pt;font-weight:800;color:#fff;background:#6E86AF;border-radius:1mm;padding:0 1mm;margin-left:auto;margin-right:1mm}\n.ig-livro .iv-p svg,.ig-livro .iv-f svg,.ig-livro .iv-x svg,.ig-livro .iv-duas svg,.ig-livro .iv-m svg{width:100%;display:block}\n.ig-livro .iv-p.iv-leg{background:#EEF1F7;border:none;font-size:6.8pt;display:flex;flex-direction:column;justify-content:center;gap:1mm;padding:1.5mm 2.5mm}\n.ig-livro .iv-lg{display:flex;align-items:center;gap:1.5mm;font-weight:600}\n.ig-livro .iv-lg2{font-weight:700;color:#252756;margin-top:.4mm}\n.ig-livro .iv-d{display:inline-block;width:3mm;height:3mm;border-radius:50%}\n.ig-livro .iv-d.a{background:#252756}\n.ig-livro .iv-d.b{background:#6E86AF}\n.ig-livro .iv-d.c{background:#C9CEDA}\n.ig-livro .iv-duas{display:grid;grid-template-columns:1fr 1fr;gap:4mm;margin:1mm 0}\n.ig-livro .iv-k{font-size:6.8pt;font-weight:800;color:#6E86AF;text-transform:uppercase;letter-spacing:.4px;margin-bottom:.5mm}\n.ig-livro .iv-fs{display:grid;grid-template-columns:repeat(3,1fr);gap:2mm;margin:1mm 0}\n.ig-livro .iv-f{border:.3mm solid #C9D3E6;border-radius:1.4mm;padding:1mm 1.4mm;break-inside:avoid}\n.ig-livro .iv-fh{display:flex;justify-content:space-between;align-items:baseline;color:#252756;font-size:8.4pt}\n.ig-livro .iv-fh span{font-size:6.4pt;color:#6E86AF;font-weight:700}\n.ig-livro .iv-fd{font-size:6.8pt;font-weight:600;text-align:center}\n.ig-livro .iv-xs{margin:1mm 0}\n.ig-livro .iv-x{display:grid;grid-template-columns:22mm 1fr;align-items:center;gap:1mm}\n.ig-livro .iv-xl{display:flex;align-items:center;gap:1.4mm;font-size:7.4pt;font-weight:700;color:#252756}\n.ig-livro .iv-xl b{background:#6E86AF;color:#fff;border-radius:1mm;width:4.4mm;text-align:center}\n.ig-livro .iv-m{border:.35mm solid #C9D3E6;border-radius:2mm;padding:0 3mm 1.5mm;margin:0 0 3mm;break-inside:avoid}\n.ig-livro .iv-mh{background:#252756;color:#fff;margin:0 -3mm 1.4mm;padding:1mm 3mm;display:flex;gap:3mm;align-items:baseline;border-radius:1.6mm 1.6mm 0 0}\n.ig-livro .iv-mh .n{font-size:6.6pt;font-weight:800;text-transform:uppercase;letter-spacing:.08em;color:#C9D3E6}\n.ig-livro .iv-mh .t{font-family:\"Bebas Neue\";font-size:17pt;line-height:1}\n.ig-livro .iv-mh .s{font-size:7pt;font-weight:600;margin-left:auto;color:#C9D3E6}\n.ig-livro .iv-mg{display:flex;gap:3mm;align-items:center}\n.ig-livro .iv-fo{display:flex;gap:.8mm}\n.ig-livro .iv-fo span{display:flex;flex-direction:column;align-items:center;background:#EEF1F7;border-radius:1mm;padding:.3mm 1.3mm;min-width:6mm}\n.ig-livro .iv-fo b{font-size:9.5pt;color:#252756;line-height:1.1}\n.ig-livro .iv-fo small{font-size:6.4pt;color:#6E86AF;font-weight:800}\n.ig-livro .iv-ca{font-size:7.6pt;font-weight:600}\n.ig-livro .iv-cap{font-size:7.4pt;color:#5B5F6B;margin:0 0 .5mm}\n.ig-livro .iv-ouv{font-size:7.4pt;background:#F4F6FB;border-left:1mm solid #6E86AF;padding:.8mm 2.5mm;margin-top:.5mm}\n.ig-livro .iv-tint{width:100%;border-collapse:separate;border-spacing:0 .5mm;font-size:7.8pt;margin:1mm 0 2mm}\n.ig-livro .iv-tint th{background:#252756;color:#fff;text-align:left;padding:.6mm 2mm;font-size:7pt;text-transform:uppercase;width:22mm}\n.ig-livro .iv-tint td{background:#EEF1F7;text-align:center;font-weight:700;color:#252756;padding:.6mm 0}\n.ig-livro .fx,.ig-livro .fx-sis{margin:2.5mm 0 3mm;break-inside:avoid}\n.ig-livro .fx-sis .fx{margin:0 0 1mm}\n.ig-livro .digs{display:grid;grid-template-columns:repeat(3,1fr);gap:4mm;margin:3mm 0 4mm;break-inside:avoid}\n.ig-livro .dig{border:.4mm solid var(--linha);border-top:1.4mm solid var(--navy);border-radius:2.5mm;padding:2.5mm 3mm 2mm;background:#fff}\n.ig-livro .dig-h{display:flex;align-items:baseline;justify-content:space-between;border-bottom:.3mm solid var(--azul-20);margin-bottom:1.5mm;padding-bottom:1mm}\n.ig-livro .dig-h .n{font-family:\"Bebas Neue\";font-size:24pt;line-height:1;color:var(--navy)}\n.ig-livro .dig-h .c{font-family:Montserrat;font-weight:800;font-size:11pt;color:var(--azul)}\n.ig-livro .dig-o{font-size:7.4pt;line-height:1.35;color:var(--cinza);margin-top:1mm}\n.ig-livro .fleg{margin:2mm 0 3mm;border:.35mm solid var(--linha);border-radius:2.5mm;padding:2mm 3mm;break-inside:avoid}\n.ig-livro .q-germ{background:#F6F2EA;border-left:1.6mm solid #B48A3C}\n.ig-livro .q-germ .qt{color:#8A6420}\n.ig-livro .sop{border-radius:2.5mm;margin:4mm 0;break-inside:avoid;overflow:hidden;border:.5mm solid var(--azul)}\n.ig-livro .sop-h{background:var(--azul);color:#fff;display:flex;align-items:center;gap:3mm;padding:2.4mm 4mm}\n.ig-livro .sop-h .tag{font-family:\"Bebas Neue\";font-size:15pt;letter-spacing:.04em;line-height:1}\n.ig-livro .sop-h .t{font-weight:700;font-size:9pt;flex:1}\n.ig-livro .sop-h .meta{font-size:7pt;font-weight:700;letter-spacing:.08em;text-transform:uppercase;opacity:.9}\n.ig-livro .sop-b{padding:3mm 4mm}\n.ig-livro .sop-b p{font-size:9pt}\n.ig-livro .sop-b .cont{display:flex;gap:1.5mm;margin:2mm 0}\n.ig-livro .sop-b .cont span{flex:1;text-align:center;border:.35mm solid var(--azul-20);border-radius:1.5mm;padding:1.2mm 0;font-weight:800;font-size:9pt;color:var(--navy);background:var(--azul-10)}\n.ig-livro .sop-b .cont span.s{background:#fff;color:var(--azul);font-style:italic}\n.ig-livro .fleg{display:flex;gap:5mm;align-items:center}\n.ig-livro .fl-t{flex:1}\n.ig-livro .fl-i{display:flex;align-items:center;gap:2.5mm;font-size:9pt;margin:1.2mm 0}\n.ig-livro .fl-t p{font-size:8.2pt;color:var(--cinza);margin:1.5mm 0 0}\n.ig-livro .mus-aula.longa{break-inside:auto}\n.ig-livro .mus-aula.longa .fx-sis{break-inside:auto}\n.ig-livro .mus-aula.longa .mu-h{break-after:avoid}\n.ig-livro .q-alto{background:#EAF0F8;border-left:1.6mm solid #6E86AF}\n.ig-livro .q-alto .qt{color:#252756}\n.ig-livro .mus-aula.flui{break-inside:auto}\n.ig-livro .mus-aula.flui .fx-sis{break-inside:auto}\n.ig-livro .mus-aula.flui .mu-h,.ig-livro .mus-aula.flui .mu-f{break-after:avoid}\n.ig-livro .vx{margin:2.5mm 0 3mm;break-inside:avoid}\n.ig-livro .fx-sis .vx{margin:0 0 1mm}\n.ig-livro .sinais{display:grid;grid-template-columns:repeat(3,1fr);gap:4mm;margin:3mm 0 4mm;break-inside:avoid}\n.ig-livro .sinal{border:.4mm solid var(--linha);border-top:1.4mm solid var(--navy);border-radius:2.5mm;padding:2.5mm 3mm 2mm;background:#fff}\n.ig-livro .sinal .dig-h{display:flex;align-items:baseline;justify-content:space-between;border-bottom:.3mm solid var(--azul-20);margin-bottom:1.5mm;padding-bottom:1mm}\n.ig-livro .sinal .dig-h .n{font-family:\"Bebas Neue\";font-size:22pt;line-height:1;color:var(--navy)}\n.ig-livro .sinal .dig-h .c{font-family:Montserrat;font-weight:800;font-size:7pt;white-space:nowrap;color:var(--azul);text-transform:uppercase;letter-spacing:.04em}\n.ig-livro .sinal .dig-o{font-size:7.4pt;line-height:1.35;color:var(--cinza);margin-top:1mm}\n.ig-livro .vleg{margin:2mm 0 3mm;border:.35mm solid var(--linha);border-radius:2.5mm;padding:2.5mm 4mm;break-inside:avoid;display:flex;gap:5mm;align-items:center}\n.ig-livro .vleg .fl-i{display:flex;gap:2mm;font-size:8.4pt;line-height:1.35;margin:1.1mm 0}\n.ig-livro .q-amarelo{background:#FBF5E4;border-left:1.6mm solid #D9A21B}\n.ig-livro .q-amarelo .qt{color:#8A6400}\n.ig-livro .q-amarelo .qt:before{content:\"\";display:inline-block;width:2.6mm;height:2.6mm;border-radius:50%;background:#D9A21B;margin-right:1.6mm;vertical-align:-.2mm}\n.ig-livro .navoz{border:.4mm solid var(--azul);border-radius:2.5mm;margin:3mm 0 4mm;break-inside:avoid;overflow:hidden}\n.ig-livro .navoz .nv-h{background:var(--azul-10);color:var(--navy);font-weight:800;font-size:8.6pt;padding:1.6mm 4mm;letter-spacing:.04em;text-transform:uppercase}\n.ig-livro .navoz table{width:100%;border-collapse:collapse;font-size:8.4pt}\n.ig-livro .navoz td{padding:1.4mm 4mm;border-top:.3mm solid var(--azul-20);vertical-align:top}\n.ig-livro .navoz td:first-child{width:30mm;font-weight:800;color:var(--navy)}\n.ig-livro .corpo .mec-h{background:var(--navy)}\n.ig-livro .mec-b .cont{display:flex;gap:1.5mm;margin:2mm 0}\n.ig-livro .mec-b .cont span{flex:1;text-align:center;border:.35mm solid var(--azul-20);border-radius:1.5mm;padding:1.2mm 0;font-weight:800;font-size:9pt;color:var(--navy);background:var(--azul-10)}\n.ig-livro .mec-b .cont span.s{background:#fff;color:var(--azul);font-style:italic}\n.ig-livro .junto{break-inside:avoid}\n.ig-livro .voc .vsil{background:#fff;color:var(--azul);border-radius:3mm;padding:.6mm 2.4mm;font-size:7pt;font-weight:800;letter-spacing:.06em;text-transform:uppercase}\n.ig-livro .voc .vfi{display:grid;grid-template-columns:1fr 1fr;gap:3mm;margin:0 0 2mm}\n.ig-livro .voc .vfi div{background:var(--azul-10);border-radius:1.5mm;padding:1.6mm 2.5mm;font-size:8.4pt;line-height:1.35}\n.ig-livro .voc .vfi b{display:block;font-size:6.8pt;letter-spacing:.1em;text-transform:uppercase;color:var(--azul);margin-bottom:.6mm}\n.ig-livro .voc .vcu{border-left:1.2mm solid #D9A21B;padding-left:2.5mm;font-size:8.4pt}\n.ig-livro .qrmini{float:right;width:15mm;height:15mm;margin:0 0 2mm 3mm;border:1.2px dashed #6E86AF;border-radius:2mm;display:flex;flex-direction:column;align-items:center;justify-content:center;font:600 6.4pt Montserrat,sans-serif;color:#252756;line-height:1.15;background:#fff}\n.ig-livro .qrmini b{font:400 11pt 'Bebas Neue',sans-serif;letter-spacing:.5px}\n.ig-livro .qrmini i{font-style:normal;color:#6E86AF;font-size:6pt}\n.ig-livro .mapa{display:flex;flex-wrap:wrap;gap:1.6mm;align-items:center;margin:3mm 0 4mm}\n.ig-livro .mapa .bl{border-radius:2mm;padding:2mm 3mm;font:700 8pt Montserrat,sans-serif;color:#fff;background:#252756;text-align:center;line-height:1.25}\n.ig-livro .mapa .bl small{display:block;font-weight:500;font-size:6.6pt;opacity:.85}\n.ig-livro .mapa .bl.b{background:#6E86AF}\n.ig-livro .mapa .bl.c{background:#EEF1F7;color:#252756;border:1px solid #9AA6BE}\n.ig-livro .mapa .bl.d{background:#1F2020}\n.ig-livro .mapa .mseta{color:#6E86AF !important;font:700 11pt Montserrat,sans-serif;background:none !important;padding:0 !important;border:0 !important;box-shadow:none !important}\n.ig-livro .q-lemb{background:#F4F6FB;border-left:1.6mm solid var(--navy)}\n.ig-livro .q-lemb .qt{color:var(--navy);display:flex;justify-content:space-between;gap:3mm;flex-wrap:wrap}\n.ig-livro .q-lemb .nc{font-family:Montserrat;font-size:7pt;letter-spacing:.06em;text-transform:none;color:var(--azul);font-weight:700}\n.ig-livro .lbx{border-radius:2.5mm;margin:4mm 0;break-inside:avoid;overflow:hidden;border:.5mm solid var(--azul)}\n.ig-livro .lbx-h{background:var(--azul);color:#fff;display:flex;align-items:center;gap:3mm;padding:2.2mm 4mm}\n.ig-livro .lbx-h .tag{font-family:\"Bebas Neue\";font-size:14.5pt;letter-spacing:.04em;line-height:1}\n.ig-livro .lbx-h .t{font-weight:700;font-size:9pt;flex:1}\n.ig-livro .lbx-h .meta{font-size:7pt;font-weight:700;letter-spacing:.08em;text-transform:uppercase;opacity:.9;white-space:nowrap}\n.ig-livro .lbx-b{padding:3mm 4mm}\n.ig-livro .lbx-b p{font-size:9pt}\n.ig-livro .lbx.ld{border-color:var(--navy)}\n.ig-livro .lbx.ld .lbx-h{background:var(--navy)}\n.ig-livro .lbx.ca{border-color:#9AA9C6}\n.ig-livro .lbx.ca .lbx-h{background:#EAF0F8;color:var(--navy)}\n.ig-livro .lbx.pv{border-color:var(--preto)}\n.ig-livro .lbx.pv .lbx-h{background:var(--preto)}\n.ig-livro .lbx.ou{border-color:var(--azul);border-style:dashed}\n.ig-livro .lbx.ou .lbx-h{background:#fff;color:var(--navy);border-bottom:.4mm dashed var(--azul)}\n.ig-livro .lbx.es{border-color:#C9D2E3}\n.ig-livro .lbx.es .lbx-h{background:#F4F6FB;color:var(--navy)}\n.ig-livro .pvr{font-size:8pt!important;color:var(--cinza);margin-top:1mm}\n.ig-livro .lin{display:grid;grid-template-columns:7mm 1fr;align-items:center;break-inside:avoid;margin:1mm 0}\n.ig-livro .lin .ln{font-family:\"Bebas Neue\";font-size:13pt;color:#fff;background:var(--azul);border-radius:1mm;text-align:center;line-height:1.4}\n.ig-livro .lin .lr{grid-column:2;font-size:7.5pt;font-weight:700;color:var(--azul);letter-spacing:.05em;text-transform:uppercase}\n.ig-livro .lin .lr+.vf{grid-column:2}\n.ig-livro .pvz{margin:2mm 0 3mm}\n.ig-livro .noseu{border:.4mm solid var(--linha);border-radius:2.5mm;margin:3.5mm 0;break-inside:avoid;overflow:hidden}\n.ig-livro .ns-h{background:var(--azul-10);color:var(--navy);font-weight:800;font-size:8pt;letter-spacing:.12em;text-transform:uppercase;padding:1.8mm 4mm}\n.ig-livro .noseu table{width:100%;border-collapse:collapse;font-size:8.2pt}\n.ig-livro .noseu td{padding:1.4mm 4mm;border-top:.3mm solid var(--linha);vertical-align:top}\n.ig-livro .noseu td:first-child{width:36mm;font-weight:700;color:var(--navy)}\n.ig-livro .cartoes{display:grid;grid-template-columns:1fr;gap:3mm;margin:3mm 0}\n.ig-livro .cartao{display:grid;grid-template-columns:30mm 40mm 1fr 34mm;gap:3mm;align-items:center;border:.5mm solid var(--navy);border-radius:2.5mm;padding:2.5mm 4mm;break-inside:avoid}\n.ig-livro .cartao .big{font-family:\"Bebas Neue\";font-size:34pt;color:var(--navy);line-height:.9}\n.ig-livro .cartao .cif{font-size:8pt;color:var(--cinza)}\n.ig-livro .cartao .cif b{color:var(--azul);font-size:11pt}\n.ig-livro .cartao small{display:block;text-align:center;font-size:7pt;color:var(--cinza);margin-top:.8mm}\n.ig-livro .cartao .ct-p .vf{margin:0}\n.ig-livro .cartao .ct-t .teclado{max-width:56mm}\n.ig-livro .gleg{display:flex;gap:4mm;flex-wrap:wrap;font-size:7.8pt;color:var(--cinza);background:#F6F7FA;border-radius:2mm;padding:2mm 3.5mm;margin:2mm 0}\n.ig-livro .gleg b{color:var(--navy)}\n.ig-livro .gleg b.az{color:var(--azul)}\n.ig-livro .tabela.compacta td,.ig-livro .tabela.compacta th{padding-top:.8mm!important;padding-bottom:.8mm!important}\n.ig-livro .duo{break-inside:avoid;margin:2mm 0}\n.ig-livro .duo .dv{display:grid;grid-template-columns:12mm 1fr;align-items:center}\n.ig-livro .duo .dv span{font-size:7pt;font-weight:800;color:var(--azul);text-transform:uppercase;letter-spacing:.06em}\n.ig-livro .duo .dsis{break-inside:avoid;margin-bottom:2mm;border-left:.6mm solid var(--azul-20);padding-left:1mm}\n@font-face{font-family:\"Noto Music\";src:url(aulas/lib/fonts/noto-music.woff2) format(\"woff2\")}";
/* IGL · helpers de desenho vetorial para o livro (acordes, tablatura, pauta, braço, levadas) */
(function(){
const NAVY='#252756', AZUL='#6E86AF', PRETO='#1F2020', CINZA='#5B5F6B', LINHA='#9AA6BE', CLARO='#EEF1F7';
const S=(tag,attrs,inner='')=>`<${tag} ${Object.entries(attrs).map(([k,v])=>`${k}="${v}"`).join(' ')}>${inner}</${tag}>`;

/* ---------- Diagrama de acorde ----------
 data-nome="C" data-casas="x32010" (6ª→1ª) data-dedos="x32010" data-casa-inicial="1" data-tonica="5" (corda da tônica) */
function acorde(el){
  const nome=el.dataset.nome||'', casas=el.dataset.casas.split(el.dataset.casas.includes(',')?',':''),
        dedos=(el.dataset.dedos||'').split((el.dataset.dedos||'').includes(',')?',':''),
        ini=+(el.dataset.casaInicial||1), ton=(el.dataset.tonica||'').split(',').map(Number), nf=+(el.dataset.trastes||4);
  const W=70,H=24+nf*13+14, x0=4, dx=9.6, y0=24, dy=13;
  let g='';
  g+=S('text',{x:x0+dx*2.5,y:9,'text-anchor':'middle','font-family':'Montserrat','font-weight':700,'font-size':8.5,fill:NAVY},nome);
  if(ini===1) g+=S('rect',{x:x0,y:y0-2.4,width:dx*5,height:2.4,fill:NAVY});
  else { const lt=ini+'ª', lw=(lt.length-1)*4.2+4.8; g+=S('rect',{x:x0+dx*5+4.8,y:y0+dy/2-4.8,width:lw,height:7.8,rx:1.6,fill:NAVY}); g+=S('text',{x:x0+dx*5+4.8+lw/2,y:y0+dy/2+1.8,'text-anchor':'middle','font-family':'Montserrat','font-size':6.4,'font-weight':800,fill:'#fff'},lt); }
  for(let i=0;i<6;i++) g+=S('line',{x1:x0+i*dx,y1:y0,x2:x0+i*dx,y2:y0+nf*dy,stroke:NAVY,'stroke-width':.6});
  for(let j=0;j<=nf;j++) g+=S('line',{x1:x0,y1:y0+j*dy,x2:x0+5*dx,y2:y0+j*dy,stroke:NAVY,'stroke-width':j===0&&ini!==1?.9:.6});
  casas.forEach((c,i)=>{ const x=x0+i*dx, corda=6-i;
    if(c==='x'||c==='X') g+=S('text',{x,y:y0-5,'text-anchor':'middle','font-family':'Montserrat','font-weight':700,'font-size':6,fill:NAVY},'×');
    else if(+c===0) g+=S('circle',{cx:x,cy:y0-6.5,r:2.1,fill:'none',stroke:NAVY,'stroke-width':.7});
    else { const f=+c-ini+1, y=y0+(f-.5)*dy, t=ton.includes(corda);
      g+=S('circle',{cx:x,cy:y,r:3.9,fill:t?NAVY:AZUL});
      const d=dedos[i]; if(d&&d!=='x'&&d!=='0') g+=S('text',{x,y:y+1.9,'text-anchor':'middle','font-family':'Montserrat','font-weight':700,'font-size':5.2,fill:'#fff'},d);
    }
  });
  if(el.dataset.pestana){ const [f,de,ate]=el.dataset.pestana.split(',').map(Number); const y=y0+(f-ini+.5)*dy;
    g+=S('rect',{x:x0+(6-de)*dx-3.9,y:y-3.9,width:(de-ate)*dx+7.8,height:7.8,rx:3.9,fill:AZUL,opacity:.9}); }
  el.innerHTML=S('svg',{viewBox:`0 0 ${W} ${H}`,class:'svg-acorde'},g)+(el.dataset.legenda?`<div class="leg">${el.dataset.legenda}</div>`:'');
}

/* ---------- Tablatura ----------
 data-tab="6:1 6:2 6:3 6:4 | 5:1 ..."  eventos separados por espaço; "|" barra; acorde "6:0+5:2"; "-" pausa
 data-cima="1 2 3 4 ..." texto sobre cada evento (dedos/palhetada); data-baixo="1 e 2 e" contagem */
function tab(el){
  const evs=el.dataset.tab.trim().split(/\s+/), cima=(el.dataset.cima||'').trim().split(/\s+/), baixo=(el.dataset.baixo||'').trim().split(/\s+/);
  const nEv=evs.filter(e=>e!=='|').length, nBar=evs.filter(e=>e==='|').length;
  const W=180, padL=12, padR=3, top=(el.dataset.cima?9:4), sp=3.4, H=top+5*sp+(el.dataset.baixo?10:4);
  const step=(W-padL-padR-nBar*3)/Math.max(nEv,1);
  let g='';
  ['T','A','B'].forEach((l,i)=>g+=S('text',{x:2,y:top+sp*1.3+i*sp*1.25,'font-family':'Bebas Neue','font-size':4.4,fill:NAVY},l));
  for(let s=0;s<6;s++) g+=S('line',{x1:padL-3,y1:top+s*sp,x2:W-padR,y2:top+s*sp,stroke:CINZA,'stroke-width':.25});
  g+=S('line',{x1:padL-3,y1:top,x2:padL-3,y2:top+5*sp,stroke:NAVY,'stroke-width':.5});
  let x=padL+step/2-1, k=0;
  evs.forEach(e=>{
    if(e==='|'){ g+=S('line',{x1:x-step/2+1.5,y1:top,x2:x-step/2+1.5,y2:top+5*sp,stroke:NAVY,'stroke-width':.45}); x+=3; return; }
    if(e!=='-') e.split('+').forEach(n=>{ const [c,f]=n.split(':'); const y=top+(+c-1)*sp;
      const w=f.length>1?4.6:2.8; g+=S('rect',{x:x-w/2,y:y-1.7,width:w,height:3.4,fill:'#fff'});
      g+=S('text',{x,y:y+1.25,'text-anchor':'middle','font-family':'Montserrat','font-weight':700,'font-size':3.4,fill:NAVY},f); });
    if(cima[k]&&cima[k]!=='.') g+=S('text',{x,y:top-3.2,'text-anchor':'middle','font-family':'Montserrat','font-weight':700,'font-size':3.2,fill:AZUL},cima[k]);
    if(baixo[k]&&baixo[k]!=='.') g+=S('text',{x,y:top+5*sp+6.5,'text-anchor':'middle','font-family':'Montserrat','font-weight':600,'font-size':3.1,fill:CINZA},baixo[k]);
    x+=step; k++;
  });
  g+=S('line',{x1:W-padR,y1:top,x2:W-padR,y2:top+5*sp,stroke:NAVY,'stroke-width':.9});
  el.innerHTML=S('svg',{viewBox:`0 0 ${W} ${H}`,class:'svg-tab'},g);
}

/* ---------- Pauta (clave de Sol) ----------
 data-notas="C4:4 D4:4 E4:2 | G4:1"  nota:duração (1 semibreve, 2 mínima, 4 semínima, p4 pausa de semínima…)
 data-nomes="Dó Ré Mi Sol"  rótulos sob as notas; data-compasso="4/4" */
const LET={C:0,D:1,E:2,F:3,G:4,A:5,B:6};
function pauta(el){
  const evs=el.dataset.notas.trim().split(/\s+/), nomes=(el.dataset.nomes||'').trim().split(/\s+/);
  const nEv=evs.filter(e=>e!=='|').length, nBar=evs.filter(e=>e==='|').length;
  const W=+(el.dataset.largura||180), ls=2.6, top=11, bottom=top+4*ls, H=bottom+(el.dataset.nomes?14:9), padL=el.dataset.compasso?22:16, padR=3;
  const step=(W-padL-padR-nBar*3)/Math.max(nEv,1);
  let g='';
  for(let i=0;i<5;i++) g+=S('line',{x1:2,y1:top+i*ls,x2:W-padR,y2:top+i*ls,stroke:PRETO,'stroke-width':.3});
  g+=S('text',{x:2.5,y:bottom+2.3,'font-family':'Noto Music','font-size':13.2,fill:PRETO},'𝄞');
  if(el.dataset.compasso){ const [a,b]=el.dataset.compasso.split('/');
    g+=S('text',{x:15,y:top+2*ls-.3,'text-anchor':'middle','font-family':'Bebas Neue','font-size':7.6,fill:PRETO},a);
    g+=S('text',{x:15,y:bottom-.3,'text-anchor':'middle','font-family':'Bebas Neue','font-size':7.6,fill:PRETO},b); }
  let x=padL+step/2, k=0;
  evs.forEach(e=>{
    if(e==='|'){ g+=S('line',{x1:x-step/2+1.5,y1:top,x2:x-step/2+1.5,y2:bottom,stroke:PRETO,'stroke-width':.35}); x+=3; return; }
    const [n,d]=e.split(':');
    if(n.startsWith('p')){ // pausa
      const du=+n.slice(1)||+d;
      if(du===4) g+=S('text',{x,y:top+3*ls,'text-anchor':'middle','font-family':'Noto Music','font-size':9,fill:PRETO},'𝄽');
      else if(du===2) g+=S('rect',{x:x-2,y:top+2*ls-1.1,width:4,height:1.1,fill:PRETO});
      else g+=S('rect',{x:x-2,y:top+ls,width:4,height:1.1,fill:PRETO});
    } else {
      const m=n.match(/^([A-G])(#|b)?(\d)$/), pos=(+m[3]*7+LET[m[1]])-(4*7+2), y=bottom-pos*ls/2;
      for(let p=-2;p>=pos;p-=2) g+=S('line',{x1:x-3.3,y1:bottom-p*ls/2,x2:x+3.3,y2:bottom-p*ls/2,stroke:PRETO,'stroke-width':.35});
      for(let p=10;p<=pos;p+=2) g+=S('line',{x1:x-3.3,y1:bottom-p*ls/2,x2:x+3.3,y2:bottom-p*ls/2,stroke:PRETO,'stroke-width':.35});
      const du=+d||1, cheia=du>=4;
      if(m[2]) g+=S('text',{x:x-5,y:y+1.6,'text-anchor':'middle','font-family':'Noto Music','font-size':7,fill:PRETO},m[2]==='#'?'♯':'♭');
      g+=S('ellipse',{cx:x,cy:y,rx:1.75,ry:1.25,transform:`rotate(-20 ${x} ${y})`,fill:cheia?PRETO:'#fff',stroke:PRETO,'stroke-width':du===1?.75:.55});
      if(du>1){ const up=pos<4; g+=S('line',{x1:up?x+1.6:x-1.6,y1:y,x2:up?x+1.6:x-1.6,y2:up?y-8:y+8,stroke:PRETO,'stroke-width':.4}); }
    }
    if(nomes[k]&&nomes[k]!=='.') g+=S('text',{x,y:H-2,'text-anchor':'middle','font-family':'Montserrat','font-weight':600,'font-size':3.3,fill:NAVY},nomes[k]);
    x+=step; k++;
  });
  g+=S('line',{x1:W-padR,y1:top,x2:W-padR,y2:bottom,stroke:PRETO,'stroke-width':.9});
  el.innerHTML=S('svg',{viewBox:`0 0 ${W} ${H}`,class:'svg-pauta'},g);
}

/* ---------- Braço (horizontal) ----------
 data-casas="0-5"  data-pontos="6:0:E 6:1:F ..." corda:casa:rótulo[:t] (t = tônica) */
function braco(el){
  const [a,b]=el.dataset.casas.split('-').map(Number), pts=(el.dataset.pontos||'').trim().split(/\s+/).filter(Boolean);
  const nf=b-a+(a===0?0:1), W=180, padL=a===0?24:12, padR=4, sp=8, top=6, H=top+5*sp+10, fw=(W-padL-padR)/nf, temPts=pts.length>0;
  let g='';
  g+=S('rect',{x:padL,y:top-1.5,width:W-padL-padR,height:5*sp+3,fill:CLARO});
  const marc=[3,5,7,9,15,17];
  for(let f=Math.max(a,1);f<=b;f++){ const cx=padL+(f-Math.max(a,1)+.5)*fw;
    if(marc.includes(f)&&!temPts) g+=S('circle',{cx,cy:top+2.5*sp,r:1.4,fill:LINHA});
    if(f===12&&!temPts){ g+=S('circle',{cx,cy:top+1.5*sp,r:1.4,fill:LINHA}); g+=S('circle',{cx,cy:top+3.5*sp,r:1.4,fill:LINHA}); }
    g+=S('text',{x:cx,y:H-1.5,'text-anchor':'middle','font-family':'Bebas Neue','font-size':5.5,fill:CINZA},f); }
  for(let f=0;f<=(a===0?nf:nf);f++){ const x=padL+f*fw; g+=S('line',{x1:x,y1:top-1.5,x2:x,y2:top+5*sp+1.5,stroke:f===0&&a<=1?NAVY:LINHA,'stroke-width':f===0&&a<=1?2:.7}); }
  ['e','B','G','D','A','E'].forEach((n,s)=>{ g+=S('line',{x1:a===0?padL-12:padL,y1:top+s*sp,x2:W-padR,y2:top+s*sp,stroke:CINZA,'stroke-width':.25+s*.12});
    g+=S('text',{x:2,y:top+s*sp+1.5,'font-family':'Montserrat','font-weight':700,'font-size':4,fill:NAVY},(s+1)+'ª'); });
  pts.forEach(p=>{ const [c,f,l,t]=p.split(':'); const y=top+(+c-1)*sp;
    const x=(+f===0)? padL-7 : padL+(+f-Math.max(a,1)+.5)*fw;
    const r=l&&l.length>2?3.6:3.2;
    g+=S('circle',{cx:x,cy:y,r,fill:t==='t'?NAVY:(+f===0?'#fff':AZUL),stroke:NAVY,'stroke-width':+f===0?.6:0});
    if(l) g+=S('text',{x,y:y+1.15,'text-anchor':'middle','font-family':'Montserrat','font-weight':700,'font-size':l.length>2?2.7:3.4,fill:(+f===0&&t!=='t')?NAVY:'#fff'},l.replace('_',' ')); });
  el.innerHTML=S('svg',{viewBox:`0 0 ${W} ${H}`,class:'svg-braco'},g);
}

/* ---------- Levada (setas) ----------
 data-levada="B B C B | B - B C"  B = para baixo, C = para cima, - = sem toque; data-conta="1 2 3 4 | ..." */
function levada(el){
  const evs=el.dataset.levada.trim().split(/\s+/), conta=(el.dataset.conta||'').trim().split(/\s+/).filter(t=>t!=='|');
  const n=evs.filter(e=>e!=='|').length, nb=evs.filter(e=>e==='|').length, W=+(el.dataset.largura||180), H=26, step=(W-8-nb*4)/n;
  let g='', x=4+step/2, k=0;
  g+=S('line',{x1:2,y1:18,x2:W-2,y2:18,stroke:LINHA,'stroke-width':.4});
  evs.forEach(e=>{
    if(e==='|'){ g+=S('line',{x1:x-step/2+2,y1:2,x2:x-step/2+2,y2:20,stroke:NAVY,'stroke-width':.5}); x+=4; return; }
    if(e==='B'||e==='C'){ const down=e==='B', c=down?NAVY:AZUL;
      g+=S('line',{x1:x,y1:down?3:15,x2:x,y2:down?13:5,stroke:c,'stroke-width':1.1});
      g+=S('path',{d:down?`M${x-2.4} ${11.5}L${x} ${15.5}L${x+2.4} ${11.5}Z`:`M${x-2.4} ${6.5}L${x} ${2.5}L${x+2.4} ${6.5}Z`,fill:c}); }
    else if(e==='X'){ g+=S('text',{x,y:12,'text-anchor':'middle','font-family':'Montserrat','font-weight':800,'font-size':7,fill:NAVY},'×'); }
    else g+=S('circle',{cx:x,cy:9,r:.9,fill:LINHA});
    if(conta[k]&&conta[k]!=='.') g+=S('text',{x,y:24.5,'text-anchor':'middle','font-family':'Montserrat','font-weight':700,'font-size':4,fill:(/^\d$/.test(conta[k])?NAVY:CINZA)},conta[k]);
    x+=step; k++;
  });
  el.innerHTML=S('svg',{viewBox:`0 0 ${W} ${H}`,class:'svg-levada'},g);
}

window.IGL={render(){
  document.querySelectorAll('.acorde').forEach(acorde);
  document.querySelectorAll('.tab').forEach(tab);
  document.querySelectorAll('.pauta').forEach(pauta);
  document.querySelectorAll('.braco').forEach(braco);
  document.querySelectorAll('.levada').forEach(levada);
}};
})();

;
/* IGL · Núcleo Comum · notação vetorial (VexFlow) + teclado + ritmo em 1 linha */
(function(){
const NAVY='#252756', AZUL='#6E86AF', PRETO='#1F2020', CINZA='#5B5F6B', CLARO='#EEF1F7';
const VF=()=>Vex.Flow;

/* ---------- Pauta ----------
 .vf  data-clave="treble|bass|ritmo"  data-armadura="G"  data-compasso="4/4"
      data-notas="C4/q, D4, E4, F4 | G4/h, A4/h"   (sintaxe EasyScore por compasso; compassos separados por |)
      data-nomes="Dó Ré Mi Fá | Sol Lá"  (texto sob cada nota; '.' = vazio)
      data-cima="1 2 3 4 | ..." (texto acima de cada nota)
      data-largura="680" (px lógicos; default 680)  data-final="1" (barra final dupla)
      data-sem-clave="1" */
let uid=0;
function pauta(el){
  const F=VF(); const W=+(el.dataset.largura||680);
  const ritmo=el.dataset.clave==='ritmo', clave=ritmo?'percussion':(el.dataset.clave||'treble');
  const comps=el.dataset.notas.split('|').map(s=>s.trim()).filter(Boolean);
  const nomes=(el.dataset.nomes||'').split('|').map(s=>s.trim().split(/\s+/));
  const cima=(el.dataset.cima||'').split('|').map(s=>s.trim().split(/\s+/));
  const temNomes=!!el.dataset.nomes, temCima=!!el.dataset.cima;
  const H=(ritmo?(temNomes?104:84)+(temCima?24:0):(temNomes?134:112)+(temCima?14:0))+(/volta|rep=|txt=|coda/.test(el.dataset.meta||'')?16:0)+(el.dataset.din||el.dataset.cresc||el.dataset.dim?10:0);
  const id='vf'+(uid++); el.innerHTML=`<div id="${id}"></div>`;
  const r=new F.Renderer(document.getElementById(id),F.Renderer.Backends.SVG); r.resize(W,H);
  const ctx=r.getContext(); ctx.setFont('Montserrat',10);
  const temMeta=/volta|rep=|txt=|coda/.test(el.dataset.meta||''); const y0=(ritmo?(temCima?24:0):(temCima?14:0))+(temMeta?16:0);
  // larguras: primeiro compasso recebe espaço extra para clave/armadura/compasso
  const extra=(el.dataset.semClave?0:(ritmo?34:38))+(el.dataset.armadura?F.keySpecs? 0:0:0)+(el.dataset.armadura?keyW(el.dataset.armadura):0)+(el.dataset.compasso?22:0);
  const pesos=comps.map(c=>Math.max(2,c.split(',').length));
  const tot=pesos.reduce((a,b)=>a+b,0), util=W-2-extra;
  let x=1; const todas=[]; let tsAtual=el.dataset.compasso||el.dataset.grupo;
  const tsMuda=comps.map((c,i)=>metaComp(el.dataset.meta,i).ts);
  const extraTs=tsMuda.map(t=>t?32:0);
  comps.forEach((c,i)=>{
    const w=util*pesos[i]/tot+(i===0?extra:0)+extraTs[i]-extraTs.reduce((a,b)=>a+b,0)*pesos[i]/tot;
    const st=new F.Stave(x,y0,w);
    if(ritmo) st.setConfigForLines([{visible:false},{visible:false},{visible:true},{visible:false},{visible:false}]);
    if(i===0&&!el.dataset.semClave){ st.addClef(clave); if(el.dataset.armadura&&!ritmo) st.addKeySignature(el.dataset.armadura); if(el.dataset.compasso) st.addTimeSignature(el.dataset.compasso); }
    const meta=metaComp(el.dataset.meta,i);
    if(meta.ts){ st.addTimeSignature(meta.ts); tsAtual=meta.ts; }
    if(meta.volta) st.setVoltaType(meta.volta.endsWith('-')?F.Volta.type.BEGIN:F.Volta.type.BEGIN_END, meta.volta.replace(/-$/,''), temCima?0:14);
    if(meta.voltamid) st.setVoltaType(F.Volta.type.MID,'',temCima?0:14);
    if(meta.voltafim) st.setVoltaType(F.Volta.type.END,'',temCima?0:14);
    if(meta.rep) st.setRepetitionType(F.Repetition.type[meta.rep], 18);
    if(meta.fim==='repete') st.setEndBarType(F.Barline.type.REPEAT_END);
    if(meta.fim==='dupla') st.setEndBarType(F.Barline.type.DOUBLE);
    if(meta.fim==='final') st.setEndBarType(F.Barline.type.END);
    if(meta.ini==='repete') st.setBegBarType(F.Barline.type.REPEAT_BEGIN);
    if(i===comps.length-1 && el.dataset.final) st.setEndBarType(F.Barline.type.END);
    if(i===comps.length-1 && el.dataset.repete) st.setEndBarType(F.Barline.type.REPEAT_END);
    if(i===0 && el.dataset.repeteIni) st.setBegBarType(F.Barline.type.REPEAT_BEGIN);
    st.setStyle({strokeStyle:PRETO,fillStyle:PRETO});
    st.setContext(ctx).draw();
    const notas=parse(c,clave,ritmo,el.dataset.armadura); const base=todas.length; todas.push(...notas);
    notas.forEach((n,k)=>{ const a=idxMap(el.dataset.art)[base+k]; if(a) a.split(',').forEach(t=>{ const ar=new F.Articulation(t); ar.setPosition(3); n.addModifier(ar,0); }); });
    const bopt={groups:el.dataset.grupos?el.dataset.grupos.split(',').map(n=>new F.Fraction(+n,8)):grupos(tsAtual)}; if(ritmo) bopt.stem_direction=1;
    const emTup=new Set(); const beamsT=[];
    (notas.tup||[]).forEach(([a,b])=>{ const g=notas.slice(a,b+1); for(let k=a;k<=b;k++) emTup.add(k);
      if(g.every(n=>['8','16','32'].includes(n.getDuration())&&!n.isRest())) beamsT.push(...F.Beam.generateBeams(g,{groups:[new F.Fraction(64,8)],stem_direction:ritmo?1:undefined})); });
    const livres=[]; let corr=[]; notas.forEach((n,k)=>{ if(emTup.has(k)){ if(corr.length) livres.push(corr); corr=[]; } else corr.push(n); }); if(corr.length) livres.push(corr);
    const beams=[].concat(...livres.map(g=>F.Beam.generateBeams(g,bopt)), beamsT);
    const tuplets=(notas.tup||[]).map(([a,b,nn])=>{ const g=notas.slice(a,b+1); const bm=g.every(n=>['8','16','32'].includes(n.getDuration())&&!n.isRest());
      return new F.Tuplet(g,{num_notes:nn,notes_occupied:nn===3?2:(nn===6?4:(nn===5?4:(nn===7?4:2))),ratioed:false,location:1,bracketed:!bm}); });
    F.Formatter.FormatAndDraw(ctx,st,notas,{auto_beam:false});
    tuplets.forEach(t=>t.setContext(ctx).draw());
    beams.forEach(b=>b.setContext(ctx).draw());
    notas.forEach((n,k)=>{ const d=idxMap(el.dataset.din)[base+k]; if(d){ const cx=(n.getNoteHeadBeginX()+n.getNoteHeadEndX())/2; txt(ctx,cx,st.getYForLine(4)+(temNomes?24:28),d.replace(/_/g,' '),NAVY,13,800,'middle','italic'); } });
    const yN=H-6, yC=ritmo?st.getYForLine(2)-46:st.getYForLine(0)-24;
    if(meta.txt) txt(ctx, x+w-4, st.getYForLine(0)-12, meta.txt.replace(/_/g,' '), PRETO, 10.5, 800, 'end', 'italic');
    if(meta.tocoda){ const yy=st.getYForLine(0)-12; txt(ctx, x+w-30, yy, 'To Coda', PRETO, 10.5, 800, 'end', 'italic'); F.Glyph.renderGlyph(ctx, x+w-22, yy+4, 30, 'coda', {category:'coda'}); }
    if(meta.coda){ const yy=st.getYForLine(0)-12; F.Glyph.renderGlyph(ctx, x+14, yy+4, 30, 'coda', {category:'coda'}); txt(ctx, x+42, yy, 'Coda', PRETO, 11, 800, 'start'); }
    if(meta.txtb) txt(ctx, x+w-4, st.getYForLine(4)+26, meta.txtb.replace(/_/g,' '), PRETO, 10.5, 800, 'end', 'italic');
    notas.forEach((n,k)=>{
      const nm=(nomes[i]||[])[k], cm=(cima[i]||[])[k], cx=(n.getNoteHeadBeginX()+n.getNoteHeadEndX())/2;
      if(nm&&nm!=='.') txt(ctx,cx,yN,nm.replace(/_/g,' '),NAVY,10.5,700);
      if(cm&&cm!=='.') txt(ctx,cx,yC,cm.replace(/_/g,' '),el.dataset.dedos?(clave==='bass'?AZUL:NAVY):AZUL,10,800);
    });
    x+=w;
  });
  (el.dataset.ligas||'').split(/\s+/).filter(Boolean).forEach(par=>{ const [a,b]=par.split('-').map(Number);
    const t=new F.StaveTie({first_note:todas[a],last_note:todas[b],first_indices:[0],last_indices:[0]}); t.setContext(ctx).draw(); });
  ['cresc','dim'].forEach(tp=>(el.dataset[tp]||'').split(/\s+/).filter(Boolean).forEach(par=>{ const [a,b]=par.split('-').map(Number);
    const x1=todas[a].getNoteHeadBeginX(), x2=todas[b].getNoteHeadEndX()+4, yb=todas[a].getStave().getYForLine(4)+(temNomes?20:24), hh=6;
    const ns='http://www.w3.org/2000/svg', svgEl=ctx.svg; const pl=document.createElementNS(ns,'polyline');
    pl.setAttribute('points', tp==='cresc'?`${x2},${yb-hh} ${x1},${yb} ${x2},${yb+hh}`:`${x1},${yb-hh} ${x2},${yb} ${x1},${yb+hh}`);
    pl.setAttribute('fill','none'); pl.setAttribute('stroke',NAVY); pl.setAttribute('stroke-width','1.2'); svgEl.appendChild(pl); }));
  (el.dataset.slurs||'').split(/\s+/).filter(Boolean).forEach(par=>{ const [a,b]=par.split('-').map(Number);
    const c=new F.Curve(todas[a],todas[b],{cps:[{x:0,y:12},{x:0,y:12}]}); c.setContext(ctx).draw(); });
  const svg=el.querySelector('svg'); svg.setAttribute('viewBox',`0 0 ${W} ${H}`); svg.removeAttribute('width'); svg.removeAttribute('height');
  svg.style.width='100%'; svg.style.height='auto';
  svg.querySelectorAll('text').forEach(t=>{ if(/Montserrat/.test(t.getAttribute('font-family')||'')) { if(t.getAttribute('fill')!==AZUL) t.setAttribute('fill',NAVY); }; });
}
function txt(ctx,x,y,t,cor,sz,w,anc,st){ const svg=ctx.svg, e=document.createElementNS('http://www.w3.org/2000/svg','text');
  e.setAttribute('x',x); e.setAttribute('y',y); e.setAttribute('text-anchor',anc||'middle'); if(st) e.setAttribute('font-style',st); e.setAttribute('font-family','Montserrat'); e.setAttribute('font-size',sz); e.setAttribute('font-weight',w); e.setAttribute('fill',cor);
  t.split(/([♯♭♮♩♪↑↓→←])/).forEach(part=>{ if(!part) return; const ts=document.createElementNS('http://www.w3.org/2000/svg','tspan'); ts.textContent=part;
    if(/[↑↓→←]/.test(part)){ ts.setAttribute('font-family','DejaVu Setas'); ts.setAttribute('font-weight',700); }
    if(/[♯♭♮♩♪]/.test(part)){ ts.setAttribute('font-family','Noto Music'); ts.setAttribute('font-size',sz*1.35); ts.setAttribute('font-weight',400);} e.appendChild(ts); });
  svg.appendChild(e); }
function idxMap(src){ const o={}; (src||'').split(/\s+/).filter(Boolean).forEach(t=>{ const i=t.indexOf(':'); o[+t.slice(0,i)]=t.slice(i+1); }); return o; }
function metaComp(src,i){ const o={}; if(!src) return o; src.split(/\s+/).forEach(tok=>{ const [k,v]=tok.split(':'); if(+k!==i) return; v.split(';').forEach(kv=>{ const [a,b]=kv.split('='); o[a]=b===undefined?true:b; }); }); return o; }
function keyW(k){ const n={C:0,Am:0,G:1,Em:1,F:1,Dm:1,D:2,Bm:2,Bb:2,Gm:2,A:3,'F#m':3,Eb:3,Cm:3,E:4,'C#m':4,Ab:4,Fm:4,B:5,Db:5,'F#':6,Gb:6,'C#':7,Cb:7,'G#m':5,Bbm:5,'D#m':6,Ebm:6,'A#m':7,Abm:7,'C#m':4,'F#m':3,Cm:3,Gm:2,Fm:4}[k]||0; return n*10+8; }
function grupos(ts){ const F=VF(); if(!ts) return [new F.Fraction(2,8)];
  const [a,b]=ts.split('/').map(Number); if(b===8&&a%3===0) return [new F.Fraction(3,8)]; return [new F.Fraction(1,b===2?2:4)]; }
/* parser simples: "C4/q, D4/8, E4/8, B4/qr, (C4 E4 G4)/h, C#4/q., Bb3/8" */
function el_force(k){ return /!$/.test(k); }
function parse(src,clave,ritmo,arm){
  const F=VF(); let dur='q'; const out=[]; const km=new F.KeyManager(arm||'C');
  const tup=[]; let tIni=null, tNum=3;
  src.split(',').map(s=>s.trim()).filter(Boolean).forEach(tok=>{
    let tm=tok.match(/^\[(?:(\d+):)?\s*/); if(tm){ tIni=out.length; tNum=+(tm[1]||3); tok=tok.slice(tm[0].length); }
    let fecha=/\]$/.test(tok); if(fecha) tok=tok.replace(/\s*\]$/,'');
    let m=tok.match(/^(\(.*\)|[^/]+)(?:\/(.+))?$/); let keys=m[1], d=m[2]||dur; dur=d.replace(/r$/,'').replace(/\.+$/,'');
    let rest=/r/.test(d), dots=(d.match(/\./g)||[]).length; let base=d.replace(/[r.]/g,'');
    keys=keys.replace(/[()]/g,'').trim().split(/\s+/);
    if(ritmo){ keys=['b/4']; }
    const vk=keys.map(k=>{ k=k.replace('!',''); const mm=k.match(/^([A-Ga-g])([#b]{0,2}|n)?(\d)$/); return mm?`${mm[1].toLowerCase()}${mm[2]||''}/${mm[3]}`:'b/4'; });
    const n=new F.StaveNote({keys:rest?[clave==='bass'?'d/3':'b/4']:vk,duration:base+(rest?'r':''),clef:ritmo?'percussion':clave,auto_stem:!ritmo,stem_direction:ritmo?1:undefined,dots});
    if(!rest&&!ritmo) keys.forEach((k,i)=>{ const mm=k.match(/^([A-Ga-g])([#b]{1,2}|n)?/); const nome=mm[1].toLowerCase()+(mm[2]&&mm[2]!=='n'?mm[2]:'');
      if(el_force(k)) { n.addModifier(new F.Accidental(mm[2]||'n'),i); return; }
      const r=km.selectNote(nome); if(r.change) n.addModifier(new F.Accidental(r.accidental||'n'),i); });
    for(let i=0;i<dots;i++) F.Dot.buildAndAttach([n],{all:true});
    n.setStyle({fillStyle:PRETO,strokeStyle:PRETO}); n.setLedgerLineStyle({strokeStyle:PRETO,fillStyle:PRETO,lineWidth:1.1});
    out.push(n);
    if(fecha&&tIni!==null){ tup.push([tIni,out.length-1,tNum]); tIni=null; }
  });
  out.tup=tup;
  return out;
}


/* ---------- Grande pauta ----------
 .gp data-sol="C5/q, ... | ..." data-fa="C3/h, ... | ..." data-compasso data-armadura data-cima (acima da pauta de Sol, por nota da Sol) data-nomes-fa (sob a pauta de Fá, por nota) data-final */
function gp(el){
  const F=VF(); const W=+(el.dataset.largura||680);
  const cs=el.dataset.sol.split('|').map(s=>s.trim()), cf=el.dataset.fa.split('|').map(s=>s.trim());
  const cima=(el.dataset.cima||'').split('|').map(s=>s.trim().split(/\s+/)), nf=(el.dataset.nomesFa||'').split('|').map(s=>s.trim().split(/\s+/));
  const temC=!!el.dataset.cima, temN=!!el.dataset.nomesFa;
  const y1=(temC?34:6), y2=y1+92, H=y2+86+(temN?30:0);
  const id='gp'+(uid++); el.innerHTML=`<div id="${id}"></div>`;
  const r=new F.Renderer(document.getElementById(id),F.Renderer.Backends.SVG); r.resize(W,H); const ctx=r.getContext(); ctx.setFont('Montserrat',10);
  const arm=el.dataset.armadura;
  const extra=50+(arm?keyW(arm):0)+(el.dataset.compasso?22:0);
  const pesos=cs.map((c,i)=>Math.max(2,c.split(',').length,(cf[i]||'').split(',').length)); const tot=pesos.reduce((a,b)=>a+b,0), util=W-2-extra;
  let x=1;
  cs.forEach((c,i)=>{
    const w=util*pesos[i]/tot+(i===0?extra:0);
    const s1=new F.Stave(x+(i===0?12:0),y1,w-(i===0?12:0)), s2=new F.Stave(x+(i===0?12:0),y2,w-(i===0?12:0));
    if(i===0){ s1.addClef('treble'); s2.addClef('bass'); if(arm){ s1.addKeySignature(arm); s2.addKeySignature(arm);} if(el.dataset.compasso){ s1.addTimeSignature(el.dataset.compasso); s2.addTimeSignature(el.dataset.compasso);} }
    if(i===cs.length-1&&el.dataset.final){ s1.setEndBarType(F.Barline.type.END); s2.setEndBarType(F.Barline.type.END); }
    [s1,s2].forEach(st=>{ st.setStyle({strokeStyle:PRETO,fillStyle:PRETO}); st.setContext(ctx).draw(); });
    if(i===0){ const b=new F.StaveConnector(s1,s2); b.setType(F.StaveConnector.type.BRACE); b.setContext(ctx).draw();
      const l=new F.StaveConnector(s1,s2); l.setType(F.StaveConnector.type.SINGLE_LEFT); l.setContext(ctx).draw(); }
    const r2=new F.StaveConnector(s1,s2); r2.setType(i===cs.length-1&&el.dataset.final?F.StaveConnector.type.BOLD_DOUBLE_RIGHT:F.StaveConnector.type.SINGLE_RIGHT); r2.setContext(ctx).draw();
    const n1=parse(c,'treble',false,arm), n2=parse(cf[i],'bass',false,arm);
    const gg=el.dataset.grupos?el.dataset.grupos.split(',').map(n=>new F.Fraction(+n,8)):grupos(el.dataset.compasso||el.dataset.grupo);
    const prep=ns=>{ const em=new Set(), bT=[]; const curto=g=>g.every(n=>['8','16','32'].includes(n.getDuration())&&!n.isRest());
      (ns.tup||[]).forEach(([a,b])=>{ const g=ns.slice(a,b+1); for(let k=a;k<=b;k++) em.add(k); if(curto(g)) bT.push(...F.Beam.generateBeams(g,{groups:[new F.Fraction(64,8)]})); });
      const tps=(ns.tup||[]).map(([a,b,nn])=>{ const g=ns.slice(a,b+1); return new F.Tuplet(g,{num_notes:nn,notes_occupied:nn===3?2:(nn===6?4:(nn===5?4:(nn===7?4:2))),ratioed:false,location:1,bracketed:!curto(g)}); });
      const liv=[]; let cc=[]; ns.forEach((n,k)=>{ if(em.has(k)){ if(cc.length) liv.push(cc); cc=[]; } else cc.push(n); }); if(cc.length) liv.push(cc);
      return [[].concat(...liv.map(g=>F.Beam.generateBeams(g,{groups:gg})),bT),tps]; };
    const [b1,t1]=prep(n1), [b2,t2]=prep(n2);
    const ts=(el.dataset.compasso||el.dataset.grupo||'4/4').split('/').map(Number);
    const v1=new F.Voice({num_beats:ts[0],beat_value:ts[1]}).setMode(F.Voice.Mode.SOFT).addTickables(n1);
    const v2=new F.Voice({num_beats:ts[0],beat_value:ts[1]}).setMode(F.Voice.Mode.SOFT).addTickables(n2);
    new F.Formatter().joinVoices([v1]).joinVoices([v2]).format([v1,v2], s1.getNoteEndX()-s1.getNoteStartX()-10);
    v1.draw(ctx,s1); v2.draw(ctx,s2); b1.concat(b2).forEach(b=>b.setContext(ctx).draw()); t1.concat(t2).forEach(t=>t.setContext(ctx).draw());
    n1.forEach((n,k)=>{ const t=(cima[i]||[])[k]; if(t&&t!=='.') txt(ctx,(n.getNoteHeadBeginX()+n.getNoteHeadEndX())/2,s1.getYForLine(0)-28,t.replace(/_/g,' '),NAVY,10.5,800); });
    n2.forEach((n,k)=>{ const t=(nf[i]||[])[k]; if(t&&t!=='.') txt(ctx,(n.getNoteHeadBeginX()+n.getNoteHeadEndX())/2,H-4,t.replace(/_/g,' '),AZUL,10.5,800); });
    x+=w;
  });
  const svg=el.querySelector('svg'); svg.setAttribute('viewBox',`0 0 ${W} ${H}`); svg.removeAttribute('width'); svg.removeAttribute('height'); svg.style.width='100%'; svg.style.height='auto';
}

/* ---------- Teclado ----------
 .teclado data-de="C4" data-oitavas="2" data-marcas="C4 E4 G4" data-rotulos="C4:1 E4:3" data-tonica="C4" data-st="E4-F4 B4-C5" (mostra S entre) */
const ORD=['C','C#','D','D#','E','F','F#','G','G#','A','A#','B'];
function teclado(el){
  const oit=+(el.dataset.oitavas||1), o0=+(el.dataset.de||'C4').slice(-1);
  const marcas=(el.dataset.marcas||'').split(/\s+/).filter(Boolean), rot={};
  (el.dataset.rotulos||'').split(/\s+/).filter(Boolean).forEach(s=>{const [k,v]=s.split(':'); rot[k]=v;});
  const ton=(el.dataset.tonica||'').split(/\s+/);
  const nW=el.dataset.largTeclas?+el.dataset.largTeclas:7*oit+(el.dataset.fim?1:0), kw=24, kh=88, W=nW*kw+2, H=kh+(el.dataset.nomes?18:4);
  let g='', brancas=[], pretas=[];
  let wi=0, ini=false; const de=el.dataset.de||'C4';
  for(let o=0;o<oit+2;o++) for(let s=0;s<12;s++){
    const nome=ORD[s]+(o0+o), preta=nome.includes('#');
    if(nome===de) ini=true; if(!ini) continue;
    if(!preta){ if(wi>=nW) break; brancas.push({nome,x:1+wi*kw}); wi++; }
    else if(wi>0 && wi<nW) pretas.push({nome,x:1+wi*kw-7.5});
  }
  const alias=n=>{const m=n.match(/^([A-G])(#|b)?(\d)$/); if(!m||m[2]!=='b')return n; const i=(ORD.indexOf(m[1])+11)%12; return ORD[i]+(+m[3]-(m[1]==='C'?1:0));};
  const M=new Set(marcas.map(alias)), T=new Set(ton.map(alias)), R={}; Object.keys(rot).forEach(k=>R[alias(k)]=rot[k]);
  brancas.forEach(b=>{ g+=`<rect x="${b.x}" y="1" width="${kw}" height="${kh}" rx="2" fill="#fff" stroke="${NAVY}" stroke-width="1"/>`;
    if(M.has(b.nome)) g+=`<circle cx="${b.x+kw/2}" cy="${kh-14}" r="8" fill="${T.has(b.nome)?NAVY:AZUL}"/>`+(R[b.nome]?`<text x="${b.x+kw/2}" y="${kh-10.5}" text-anchor="middle" font-family="Montserrat" font-weight="800" font-size="${R[b.nome].length>2?7.5:10}" fill="#fff">${R[b.nome]}</text>`:'');
    if(el.dataset.nomes) g+=`<text x="${b.x+kw/2}" y="${kh+14}" text-anchor="middle" font-family="Montserrat" font-weight="700" font-size="10" fill="${NAVY}">${b.nome.replace(/\d/,'')}</text>`; });
  pretas.forEach(p=>{ g+=`<rect x="${p.x}" y="1" width="15" height="${kh*.6}" rx="1.5" fill="${PRETO}"/>`;
    if(M.has(p.nome)) g+=`<circle cx="${p.x+7.5}" cy="${kh*.6-9}" r="6" fill="${T.has(p.nome)?NAVY:AZUL}" stroke="#fff" stroke-width="1"/>`+(R[p.nome]?`<text x="${p.x+7.5}" y="${kh*.6-6}" text-anchor="middle" font-family="Montserrat" font-weight="800" font-size="${R[p.nome].length>2?5.5:8}" fill="#fff">${R[p.nome]}</text>`:''); });
  el.innerHTML=`<svg viewBox="0 0 ${W} ${H}" style="width:${el.dataset.largTeclas?(nW*10.5)+'mm':'100%'};max-width:100%;height:auto;display:block;margin:0 auto">${g}</svg>`;
}

function dividir(el){
  const max=+(el.dataset.porLinha||4), comps=el.dataset.notas.split('|').map(x=>x.trim()).filter(Boolean);
  if(comps.length<=max) return;
  const sp=k=>(el.dataset[k]||'').split('|');
  const nomes=sp('nomes'), cima=sp('cima'); const cnt=comps.map(c=>c.split(',').filter(x=>x.trim()).length); const frag=document.createElement('div'); frag.className='vf-sis';
  for(let i=0;i<comps.length;i+=max){
    const d=document.createElement('div'); d.className='vf';
    Object.assign(d.dataset,el.dataset); delete d.dataset.porLinha;
    d.dataset.notas=comps.slice(i,i+max).join(' | ');
    if(el.dataset.nomes) d.dataset.nomes=nomes.slice(i,i+max).join(' | ');
    if(el.dataset.cima) d.dataset.cima=cima.slice(i,i+max).join(' | ');
    const n0=cnt.slice(0,i).reduce((a,b)=>a+b,0), n1=n0+cnt.slice(i,i+max).reduce((a,b)=>a+b,0);
    ['din','art'].forEach(k=>{ if(el.dataset[k]) d.dataset[k]=el.dataset[k].split(/\s+/).filter(Boolean).map(t=>{const j=t.indexOf(':'),v=+t.slice(0,j);return v>=n0&&v<n1?(v-n0)+t.slice(j):null}).filter(Boolean).join(' '); });
    ['cresc','dim','ligas','slurs'].forEach(k=>{ if(el.dataset[k]) d.dataset[k]=el.dataset[k].split(/\s+/).filter(Boolean).map(t=>{const [a,b]=t.split('-').map(Number);return a>=n0&&b<n1?(a-n0)+'-'+(b-n0):null}).filter(Boolean).join(' '); });
    if(el.dataset.meta) d.dataset.meta=el.dataset.meta.split(/\s+/).filter(Boolean).map(t=>{const j=t.indexOf(':'),v=+t.slice(0,j);return v>=i&&v<i+max?(v-i)+t.slice(j):null}).filter(Boolean).join(' ');
    ['din','art','cresc','dim','ligas','slurs','meta'].forEach(k=>{ if(d.dataset[k]==='') delete d.dataset[k]; });
    if(i>0){ if(el.dataset.compasso) d.dataset.grupo=el.dataset.compasso; delete d.dataset.compasso; d.dataset.cont='1'; }
    if(i+max<comps.length){ delete d.dataset.final; delete d.dataset.repete; }
    if(i>0) delete d.dataset.repeteIni;
    frag.appendChild(d);
  }
  el.replaceWith(frag);
}
/* ---------- Confira no instrumento ----------
 .confira data-notas="(mesmo formato da .vf)" -> TAB (posição aberta, altura escrita) + teclado */
const PC={C:0,D:2,E:4,F:5,G:7,A:9,B:11};
function midi(k){ k=k.replace('!',''); const m=k.match(/^([A-G])(#{1,2}|b{1,2}|n)?(\d)$/); if(!m) return null; let v=PC[m[1]]+12*(+m[3]+1);
  if(m[2]&&m[2][0]==='#') v+=m[2].length; if(m[2]&&m[2][0]==='b') v-=m[2].length; return v; }
const CORDAS=[[1,76],[2,71],[3,67],[4,62],[5,57],[6,52]];
function posicao(v,pos){ if(pos>1){ for(const [c,a] of CORDAS){ const f=v-a; if(f>=pos-1&&f<=pos+3) return c+':'+f; } } for(const [c,a] of CORDAS){ const f=v-a; if(f>=0&&f<=(c===1?8:4)) return c+':'+f; } return null; }
const NOMES_ORD=['C','C#','D','D#','E','F','F#','G','G#','A','A#','B'];
function confira(el){
  const comps=el.dataset.notas.split('|');
  const evs=[], todas=[];
  comps.forEach((c,i)=>{ if(i) evs.push('|');
    c.split(',').map(t=>t.trim()).filter(Boolean).forEach(tok=>{
      const m=tok.match(/^(\(.*\)|[^/]+)(?:\/(.+))?$/); if(m[2]&&/r/.test(m[2])){ evs.push('-'); return; }
      const ks=m[1].replace(/[()]/g,'').trim().split(/\s+/), ps=[];
      ks.forEach(k=>{ const v=midi(k); if(v==null) return; todas.push(v); const p=posicao(v,+(el.dataset.pos||0)); if(p) ps.push(p); });
      evs.push(ps.length?ps.join('+'):'-');
    }); });
  const mn=Math.min(...todas), mx=Math.max(...todas);
  let de=mn; while(NOMES_ORD[de%12].includes('#')) de--; const deN=NOMES_ORD[de%12]+(Math.floor(de/12)-1);
  let brancas=0; for(let v=de; v<=mx || NOMES_ORD[v%12].includes('#'); v++) if(!NOMES_ORD[v%12].includes('#')) brancas++;
  const marcas=[...new Set(todas)].map(v=>NOMES_ORD[v%12]+(Math.floor(v/12)-1));
  const rot=marcas.map(n=>n+':'+({C:'Dó',D:'Ré',E:'Mi',F:'Fá',G:'Sol',A:'Lá',B:'Si'}[n[0]]+(n[1]==='#'?'♯':''))).join(' ');
  el.innerHTML=`<div class="cf-t">Confira no instrumento</div><div class="cf-g"><div><div class="cf-l">Violão · guitarra (TAB, ${el.dataset.pos?el.dataset.pos+'ª posição':'posição aberta'})</div><div class="tab" data-tab="${evs.join(' ')}"></div></div>`+
    `<div><div class="cf-l">Teclado · piano</div><div class="teclado" data-de="${deN}" data-oitavas="${Math.ceil(brancas/7)}" data-marcas="${marcas.join(' ')}" data-rotulos="${rot}" data-larg-teclas="${brancas}"></div></div></div>`+
    `<div class="cf-n">Use só para conferir depois de ler a pauta. Instrumentos de sopro e voz: confira com o professor a região correta.</div>`;
}
window.NC={prep(){ document.querySelectorAll('.confira').forEach(confira); },
render(){
  document.querySelectorAll('.vf').forEach(dividir);
  document.querySelectorAll('.vf').forEach(el=>{ try{pauta(el);}catch(e){ el.innerHTML='<div class="pend">ERRO PAUTA: '+e.message+'</div>'; console.error(e); } });
  document.querySelectorAll('.gp').forEach(el=>{ try{gp(el);}catch(e){ el.innerHTML='<div class="pend">ERRO GP: '+e.message+'</div>'; console.error(e); } });
  document.querySelectorAll('.teclado').forEach(teclado);
}};
})();

;
/* IGL · Contrabaixo · componentes vetoriais
   .bx      pauta em clave de Fá (altura escrita, soa 8ª abaixo) + tablatura de 4 linhas, alinhadas nota a nota (VexFlow)
            data-notas="E2/q, A2, D3, G3 | C3/h, B2/qr, ..."  (compassos separados por |; 'r' = pausa)
            data-tab="4:0 3:0 2:0 1:0 | 3:3 - ..."  (opcional; corda:casa por evento, '-' = pausa; corda 1 = Sol, 4 = Mi)
            data-pos="5" (posição para a tab automática; padrão = posição aberta, casas 0–4)
            data-compasso="4/4" data-armadura="G" data-final="1" data-repete="1" data-por-linha="4"
            data-cima="1 . 4 | ..." dedos da ME sobre a pauta (por evento)
            data-nomes="Mi Lá | ..." nomes sob a tab · data-md="i m i m | ..." dedos da MD sob a tab
            data-tec="2-3:H 4-5:P 6-7:S" (índices globais de notas; H hammer-on, P pull-off, S slide)
            data-ligas="3-4" (ligadura de prolongamento)
   .braco4  braço de 4 cordas (Sol em cima, Mi embaixo, como na tab)
            data-casas="0-5" data-pontos="4:0:Mi:t 3:3:Dó" corda:casa:rótulo[:t tônica|:a azul-claro|:v vazio]
            data-largura="180" */
(function(){
const NAVY='#252756', AZUL='#6E86AF', PRETO='#1F2020', CINZA='#5B5F6B', LINHA='#9AA6BE', CLARO='#EEF1F7';
const VF=()=>Vex.Flow;
const PC={C:0,D:2,E:4,F:5,G:7,A:9,B:11};
const CORDAS=[[4,40],[3,45],[2,50],[1,55]]; // altura ESCRITA das cordas soltas (Mi2 Lá2 Ré3 Sol3)
function midi(k){ const m=k.match(/^([A-G])(##|bb|#|b|n)?(\d)$/); if(!m) return null; let v=PC[m[1]]+12*(+m[3]+1);
  if(m[2]==='#') v++; if(m[2]==='b') v--; if(m[2]==='##') v+=2; if(m[2]==='bb') v-=2; return v; }
function posicao(v,pos){
  if(pos>0){ for(const [c,a] of CORDAS){ const f=v-a; if(f>=pos-1&&f<=pos+3) return [c,f]; } }
  for(const [c,a] of CORDAS){ const f=v-a; if(f>=0&&f<=4) return [c,f]; }
  for(const [c,a] of CORDAS.slice().reverse()){ const f=v-a; if(f>=0&&f<=24) return [c,f]; }
  return [4,0];
}
function svgTxt(ctx,x,y,t,cor,sz,w,anc,st){ const e=document.createElementNS('http://www.w3.org/2000/svg','text');
  e.setAttribute('x',x); e.setAttribute('y',y); e.setAttribute('text-anchor',anc||'middle'); if(st) e.setAttribute('font-style',st);
  e.setAttribute('font-family','Montserrat'); e.setAttribute('font-size',sz); e.setAttribute('font-weight',w); e.setAttribute('fill',cor);
  t.split(/([♯♭♮])/).forEach(p=>{ if(!p) return; const ts=document.createElementNS('http://www.w3.org/2000/svg','tspan'); ts.textContent=p;
    if(/[♯♭♮]/.test(p)){ ts.setAttribute('font-family','Noto Music'); ts.setAttribute('font-size',sz*1.3); ts.setAttribute('font-weight',400);} e.appendChild(ts); });
  ctx.svg.appendChild(e); }
function grupos(ts){ const F=VF(); if(!ts) return [new F.Fraction(2,8)]; const [a,b]=ts.split('/').map(Number);
  if(b===8&&a%3===0) return [new F.Fraction(3,8)]; return [new F.Fraction(1,b===2?2:4)]; }
const sp=s=>(s||'').split('|').map(x=>x.trim().split(/\s+/).filter(Boolean));

let uid=0;
function dividir(el){
  const max=+(el.dataset.porLinha||4), comps=el.dataset.notas.split('|').map(x=>x.trim()).filter(Boolean);
  if(comps.length<=max) return [el];
  const out=[]; const frag=document.createElement('div'); frag.className='bx-sis';
  const cnt=comps.map(c=>c.split(',').filter(x=>x.trim()).length);
  for(let i=0;i<comps.length;i+=max){
    const d=document.createElement('div'); d.className='bx'; Object.assign(d.dataset,el.dataset); delete d.dataset.porLinha;
    d.dataset.notas=comps.slice(i,i+max).join(' | ');
    ['tab','cima','nomes','md'].forEach(k=>{ if(el.dataset[k]) d.dataset[k]=el.dataset[k].split('|').slice(i,i+max).join(' | '); });
    const n0=cnt.slice(0,i).reduce((a,b)=>a+b,0), n1=n0+cnt.slice(i,i+max).reduce((a,b)=>a+b,0);
    ['tec','ligas'].forEach(k=>{ if(el.dataset[k]){ d.dataset[k]=el.dataset[k].split(/\s+/).filter(Boolean).map(t=>{ const [ab,tp]=t.split(':'); const [a,b]=ab.split('-').map(Number);
      return a>=n0&&b<n1?(a-n0)+'-'+(b-n0)+(tp?':'+tp:''):null; }).filter(Boolean).join(' '); if(!d.dataset[k]) delete d.dataset[k]; } });
    if(i>0){ d.dataset.grupo=el.dataset.compasso||el.dataset.grupo||''; delete d.dataset.compasso; d.dataset.cont='1'; }
    if(i+max<comps.length){ delete d.dataset.final; delete d.dataset.repete; }
    frag.appendChild(d); out.push(d);
  }
  el.replaceWith(frag); return out;
}

function bx(el){
  const F=VF(), d=el.dataset, W=+(d.largura||680);
  const comps=d.notas.split('|').map(s=>s.trim()).filter(Boolean);
  const tabs=sp(d.tab), cima=sp(d.cima), nomes=sp(d.nomes), md=sp(d.md);
  const temCima=!!d.cima, temNomes=!!d.nomes, temMd=!!d.md;
  let smax=0; d.notas.replace(/\b([A-G])(?:##|bb|#|b|n)?(\d)x?\b/g,(m0,l,o)=>{ const st='CDEFGAB'.indexOf(l)+7*(+o); if(st>smax) smax=st; return m0; });
  const rows=(temNomes?1:0)+(temMd?1:0), y0=(/\/\d+\.?t/.test(d.notas)?16:0)+(temCima?14+Math.max(0,(smax-27)*5):2+Math.max(0,(smax-29)*5)), yCima=Math.min(y0+12,y0+15-(smax-26)*5), sT=13, yT=y0+61, yB=y0+152, H=yB+(rows?6+rows*14:8)+2;
  const id='bx'+(uid++); el.innerHTML=`<div id="${id}"></div>`;
  const r=new F.Renderer(document.getElementById(id),F.Renderer.Backends.SVG); r.resize(W,H);
  const ctx=r.getContext(); ctx.setFont('Montserrat',10);
  const pesos=comps.map(c=>Math.max(2,c.split(',').length));
  const extra=(d.cont?18:44)+(d.armadura?(({G:1,F:1,D:2,Bb:2,A:3,Eb:3,E:4,Ab:4}[d.armadura]||0)*10+6):0)+(d.compasso?24:0);
  const tot=pesos.reduce((a,b)=>a+b,0), util=W-2-extra;
  const km=new F.KeyManager(d.armadura||'C');
  let x=1, tbGlyph=false; const todasS=[], todasT=[];
  const ts=d.compasso||d.grupo;
  comps.forEach((c,i)=>{
    const w=util*pesos[i]/tot+(i===0?extra:0);
    const st=new F.Stave(x,y0,w,{space_above_staff_ln:2.5}), tb=new F.TabStave(x,yT,w,{num_lines:4,spacing_between_lines_px:sT});
    if(i===0){ if(!d.cont){ st.addClef('bass'); tbGlyph=true; } else st.addClef('bass','small');
      if(d.armadura) st.addKeySignature(d.armadura); if(d.compasso) st.addTimeSignature(d.compasso); }
    if(i===comps.length-1&&d.final){ st.setEndBarType(F.Barline.type.END); tb.setEndBarType(F.Barline.type.END); }
    if(i===comps.length-1&&d.repete){ st.setEndBarType(F.Barline.type.REPEAT_END); tb.setEndBarType(F.Barline.type.REPEAT_END); }
    if(i===0&&d.repeteIni){ st.setBegBarType(F.Barline.type.REPEAT_BEGIN); tb.setBegBarType(F.Barline.type.REPEAT_BEGIN); }
    [st,tb].forEach(s=>s.setStyle({strokeStyle:PRETO,fillStyle:PRETO}));
    const sx=Math.max(st.getNoteStartX(),tb.getNoteStartX()); st.setNoteStartX(sx); tb.setNoteStartX(sx);
    st.setContext(ctx).draw(); tb.setContext(ctx).draw();
    if(i===0&&tbGlyph){ ['T','A','B'].forEach((l,q)=>{ const t=document.createElementNS('http://www.w3.org/2000/svg','text'); t.setAttribute('x',x+12); t.setAttribute('y',tb.getYForLine(0)+11+q*13.5); t.setAttribute('font-family','Bebas Neue'); t.setAttribute('font-size','15'); t.setAttribute('fill',NAVY); t.setAttribute('text-anchor','middle'); t.textContent=l; ctx.svg.appendChild(t); }); }
    if(i===0){ const ln=document.createElementNS('http://www.w3.org/2000/svg','rect'); ln.setAttribute('x',x); ln.setAttribute('y',st.getYForLine(0)); ln.setAttribute('width',1); ln.setAttribute('height',tb.getYForLine(3)-st.getYForLine(0)); ln.setAttribute('fill',PRETO); ctx.svg.appendChild(ln); }
    // notas
    km.reset(); const sn=[], tn=[], trips=[]; let dur='q', k=0;
    c.split(',').map(s=>s.trim()).filter(Boolean).forEach(tok=>{
      const m=tok.match(/^(\(.*\)|[^/]+)(?:\/(.+))?$/); const dd=m[2]||dur; const trip=/t/.test(dd); const base=dd.replace(/[r.t]/g,''); dur=base+(trip?'t':''); trips.push(trip);
      const rest=/r/.test(dd), dots=(dd.match(/\./g)||[]).length;
      const keys=m[1].replace(/[()]/g,'').trim().split(/\s+/);
      const gh=keys.map(kk=>/x$/.test(kk)); keys.forEach((kk,j)=>{ keys[j]=kk.replace(/x$/,''); });
      const vk=keys.map((kk,j)=>{ const mm=kk.match(/^([A-G])([#b]{0,2}|n)?(\d)$/); return mm?`${mm[1].toLowerCase()}${mm[2]&&mm[2]!=='n'?mm[2]:''}/${mm[3]}`+(gh[j]?'/x2':''):'d/3'; });
      const n=new F.StaveNote({keys:rest?['d/3']:vk,duration:base+(rest?'r':''),clef:'bass',auto_stem:true,dots});
      if(!rest) keys.forEach((kk,j)=>{ if(gh[j]) return; const mm=kk.match(/^([A-G])([#b]{1,2}|n)?/); const nm=mm[1].toLowerCase()+(mm[2]&&mm[2]!=='n'?mm[2]:'');
        const rr=km.selectNote(nm); if(rr.change) n.addModifier(new F.Accidental(rr.accidental||'n'),j); });
      for(let q=0;q<dots;q++) F.Dot.buildAndAttach([n],{all:true});
      n.setStyle({fillStyle:PRETO,strokeStyle:PRETO}); n.setLedgerLineStyle({strokeStyle:PRETO,fillStyle:PRETO,lineWidth:1.1});
      sn.push(n);
      let t;
      if(rest) t=new F.GhostNote({duration:base,dots});
      else { const tt=(tabs[i]||[])[k]; let pos;
        if(tt&&tt!=='-'&&tt!=='.') pos=tt.split('+').map(p=>{ const [cc,ff]=p.split(':'); return {str:+cc,fret:ff}; });
        else pos=keys.map((kk,j)=>{ const [cc,ff]=posicao(midi(kk.replace('n','')),+(d.pos||0)); return {str:cc,fret:gh[j]?'x':ff}; });
        t=new F.TabNote({positions:pos,duration:base,dots}); t.render_options.draw_stem=false; t.setStyle({fillStyle:NAVY,strokeStyle:NAVY});
        if(dots) for(let q=0;q<dots;q++) F.Dot.buildAndAttach([t],{all:true}); }
      tn.push(t); k++;
    });
    const tupS=[], runs=[[]]; for(let q=0;q<sn.length;){ if(trips[q]){ const g=[q,q+1,q+2].filter(z=>z<sn.length); tupS.push(new F.Tuplet(g.map(z=>sn[z]),{num_notes:3,notes_occupied:2})); new F.Tuplet(g.map(z=>tn[z]),{num_notes:3,notes_occupied:2}); runs.push(g.map(z=>sn[z])); runs.push([]); q+=3; } else { runs[runs.length-1].push(sn[q]); q++; } }
    const mk=(arr)=>{ const v=new F.Voice({num_beats:4,beat_value:4}).setMode(F.Voice.Mode.SOFT); v.addTickables(arr); return v; };
    const vs=mk(sn), vt=mk(tn);
    const fmt=new F.Formatter(); fmt.joinVoices([vs]); fmt.joinVoices([vt]);
    fmt.format([vs,vt], x+w-sx-10);
    const beams=[]; runs.forEach(r=>{ if(!r.length) return; if(tupS.some(t=>t.notes&&t.notes[0]===r[0])){ if(r.length>1&&r.every(n=>!n.isRest()&&['8','16'].includes(n.getDuration()))) beams.push(new F.Beam(r)); } else beams.push(...F.Beam.generateBeams(r,{groups:grupos(ts)})); });
    vs.draw(ctx,st); vt.draw(ctx,tb); beams.forEach(b=>b.setContext(ctx).draw()); tupS.forEach(t=>{ t.setContext(ctx).draw(); });
    // dígitos da tab: fundo branco + Montserrat
    sn.forEach((n,j)=>{ const cx=(n.getNoteHeadBeginX()+n.getNoteHeadEndX())/2;
      const cm=(cima[i]||[])[j]; if(cm&&cm!=='.') svgTxt(ctx,cx,yCima,cm.replace(/_/g,' '),AZUL,10.5,800);
      let yy=yB+20; const nm=(nomes[i]||[])[j]; if(nm&&nm!=='.') svgTxt(ctx,cx,yy,nm.replace(/_/g,' '),NAVY,10,700); if(temNomes) yy+=14;
      const mm=(md[i]||[])[j]; if(mm&&mm!=='.') svgTxt(ctx,cx,yy,mm,AZUL,10,800,'middle','italic'); });
    todasS.push(...sn); todasT.push(...tn);
    x+=w;
  });
  (d.ligas||'').split(/\s+/).filter(Boolean).forEach(p=>{ const [a,b]=p.split('-').map(Number);
    new F.StaveTie({first_note:todasS[a],last_note:todasS[b],first_indices:[0],last_indices:[0]}).setContext(ctx).draw(); });
  (d.tec||'').split(/\s+/).filter(Boolean).forEach(p=>{ const [ab,tp]=p.split(':'); const [a,b]=ab.split('-').map(Number);
    const fa=todasT[a], fb=todasT[b]; if(!fa||!fb) return;
    if(tp==='S'){ new F.TabSlide({first_note:fa,last_note:fb,first_indices:[0],last_indices:[0]}).setContext(ctx).draw();
      new F.Curve(todasS[a],todasS[b],{cps:[{x:0,y:10},{x:0,y:10}]}).setContext(ctx).draw(); }
    else { const tie=tp==='H'?F.TabTie.createHammeron({first_note:fa,last_note:fb,first_indices:[0],last_indices:[0]}):F.TabTie.createPulloff({first_note:fa,last_note:fb,first_indices:[0],last_indices:[0]});
      tie.setContext(ctx).draw(); new F.Curve(todasS[a],todasS[b],{cps:[{x:0,y:10},{x:0,y:10}]}).setContext(ctx).draw(); } });
  const svg=el.querySelector('svg'); svg.setAttribute('viewBox',`0 0 ${W} ${H}`); svg.removeAttribute('width'); svg.removeAttribute('height');
  svg.style.width='100%'; svg.style.height='auto';
  // estilo da tab: números em Montserrat marinho, com fundo branco do tamanho do número
  svg.querySelectorAll('.vf-tabnote').forEach(g=>{ const rs=[...g.querySelectorAll('rect')], ts=[...g.querySelectorAll('text')];
    ts.forEach((t,q)=>{ const r=rs[q]; if(!r) return; const cx=+r.getAttribute('x')+(+r.getAttribute('width'))/2, cy=+r.getAttribute('y')+(+r.getAttribute('height'))/2;
      const n=t.textContent.trim().length, w=7.6*n+3.5;
      r.setAttribute('x',cx-w/2); r.setAttribute('width',w); r.setAttribute('y',cy-6.5); r.setAttribute('height',13); r.setAttribute('fill','#fff');
      t.setAttribute('x',cx); t.setAttribute('y',cy+4.4); t.setAttribute('text-anchor','middle'); t.setAttribute('font-family','Montserrat'); t.setAttribute('font-weight','700'); t.setAttribute('font-size','12.5'); t.setAttribute('fill',NAVY); t.removeAttribute('dominant-baseline'); }); });
}

/* ---------- braço de 4 cordas ---------- */
const S=(tag,a,inner='')=>`<${tag} ${Object.entries(a).map(([k,v])=>`${k}="${v}"`).join(' ')}>${inner}</${tag}>`;
function braco4(el){
  const d=el.dataset, [a,b]=(d.casas||'0-5').split('-').map(Number), pts=(d.pontos||'').trim().split(/\s+/).filter(Boolean);
  const nf=b-Math.max(a,1)+1, W=+(d.largura||180), padL=a===0?26:14, padR=4, sp=9, top=6, H=top+3*sp+12, fw=(W-padL-padR)/nf;
  let g=S('rect',{x:padL,y:top-2,width:W-padL-padR,height:3*sp+4,fill:CLARO});
  const marc=[3,5,7,9,15,17,19,21];
  for(let f=Math.max(a,1);f<=b;f++){ const cx=padL+(f-Math.max(a,1)+.5)*fw;
    if(marc.includes(f)) g+=S('circle',{cx,cy:top+1.5*sp,r:1.5,fill:LINHA});
    if(f===12||f===24){ g+=S('circle',{cx,cy:top+.5*sp,r:1.5,fill:LINHA}); g+=S('circle',{cx,cy:top+2.5*sp,r:1.5,fill:LINHA}); }
    g+=S('text',{x:cx,y:H-1.5,'text-anchor':'middle','font-family':'Bebas Neue','font-size':6,fill:CINZA},f); }
  for(let f=0;f<=nf;f++){ const x=padL+f*fw, pest=f===0&&a<=1; g+=S('line',{x1:x,y1:top-2,x2:x,y2:top+3*sp+2,stroke:pest?NAVY:LINHA,'stroke-width':pest?2.4:.8}); }
  ['G','D','A','E'].forEach((n,s)=>{ g+=S('line',{x1:a===0?padL-14:padL,y1:top+s*sp,x2:W-padR,y2:top+s*sp,stroke:CINZA,'stroke-width':.5+s*.28});
    g+=S('text',{x:1.5,y:top+s*sp+1.6,'font-family':'Montserrat','font-weight':800,'font-size':4.6,fill:NAVY},({G:'Sol',D:'Ré',A:'Lá',E:'Mi'})[n]); });
  pts.forEach(p=>{ const [c,f,l,t]=p.split(':'); const y=top+(+c-1)*sp;
    const x=(+f===0)? padL-8 : padL+(+f-Math.max(a,1)+.5)*fw; const lab=(l||'').replace(/_/g,' ');
    const r=lab.length>2?4.1:3.7, vazio=t==='v', aberto=+f===0&&t!=='t';
    const fill=vazio?'#fff':(t==='t'?NAVY:(aberto?'#fff':AZUL));
    g+=S('circle',{cx:x,cy:y,r,fill,stroke:NAVY,'stroke-width':(vazio||aberto)?.7:0});
    if(lab) g+=S('text',{x,y:y+1.3,'text-anchor':'middle','font-family':'Montserrat','font-weight':800,'font-size':lab.length>2?2.9:3.7,fill:(vazio||aberto)?NAVY:'#fff'},lab); });
  el.innerHTML=S('svg',{viewBox:`0 0 ${W} ${H}`,style:'width:100%;height:auto;display:block'},g);
}

window.BX={render(){
  let lista=[]; document.querySelectorAll('.bx').forEach(el=>{ lista.push(...dividir(el)); });
  lista.forEach(el=>{ try{ bx(el); }catch(e){ el.innerHTML='<div class="pend">ERRO BX: '+e.message+'</div>'; console.error(e); } });
  document.querySelectorAll('.braco4').forEach(braco4);
}};
})();

;
/* IGL · Canto · componentes vetoriais
   .vx    pauta em clave de Sol (vozes graves cantam 8ª abaixo) + LETRA + VOZ-GUIA embaixo de cada nota:
          linha de contorno (sobe/desce), sinal de mão do grau (manossolfa de Curwen), número do grau e nome da nota
          data-notas="C4/q, D4, E4/h | ..." ('r' = pausa) · data-compasso · data-armadura · data-tom (tônica p/ graus; padrão = armadura maior)
          data-letra="Hot cross buns_ | ..." (sílaba com '-' no fim = hífen; '_' = sem sílaba) · data-sil (sílabas/vogais sobre a pauta)
          data-cif · data-resp · data-slur · data-ligas · data-guia="0" · data-maos="0" (sem os sinais de mão) · data-nomes
   .sinal cartão grande do grau: data-grau="1" [data-tom="C"] [data-obs]
   .vleg  legenda da voz-guia */
(function(){
const NAVY='#252756', AZUL='#6E86AF', PRETO='#1F2020', CINZA='#5B5F6B', LINHA='#9AA6BE', CLARO='#EEF1F7';
const NOMES={C:'Dó',D:'Ré',E:'Mi',F:'Fá',G:'Sol',A:'Lá',B:'Si'};
const VF=()=>Vex.Flow;
const NS='http://www.w3.org/2000/svg';
function el(tag,a,par){ const e=document.createElementNS(NS,tag); for(const k in a) e.setAttribute(k,a[k]); if(par) par.appendChild(e); return e; }
function txt(par,x,y,t,o={}){ const e=el('text',{x,y,'text-anchor':o.anc||'middle','font-family':o.f||'Montserrat','font-size':o.sz||9,'font-weight':o.w||700,fill:o.c||NAVY,stroke:'none'},par);
  String(t).split(/([♯♭])/).forEach(p=>{ if(!p) return; const ts=el('tspan',{},e); ts.textContent=p; if(/[♯♭]/.test(p)){ ts.setAttribute('font-family','Noto Music'); ts.setAttribute('font-weight',400);} }); return e; }
function nomePt(k){ const m=k.match(/^([A-G])(#|b)?/); return NOMES[m[1]]+(m[2]==='#'?'♯':m[2]==='b'?'♭':''); }
const PCS={C:0,D:2,E:4,F:5,G:7,A:9,B:11}, MAIOR=[0,2,4,5,7,9,11];
function stepOf(k){ const m=k.match(/^([A-G])(#|b)?(\d)$/); return 'CDEFGAB'.indexOf(m[1])+7*(+m[3]); }
function pcOf(k){ const m=k.match(/^([A-G])(#|b)?/); return (PCS[m[1]]+(m[2]==='#'?1:m[2]==='b'?-1:0)+12)%12; }
/* grau de uma nota real numa tonalidade maior; oit = -1 abaixo da tônica central (Dó4..Si4 p/ Dó), +1 acima */
function grau(k,tom,base){ const t=tom.match(/^([A-G])(b|#)?/); const ti='CDEFGAB'.indexOf(t[1]); const tpc=(PCS[t[1]]+(t[2]==='#'?1:t[2]==='b'?-1:0)+12)%12;
  const st=stepOf(k), n=(((st%7)-ti)+7)%7; const tonStep=base?stepOf(base):ti+7*4; // tônica central (data-base, padrão oitava 4)
  const oit=Math.floor((st-tonStep)/7); let diff=((pcOf(k)-tpc-MAIOR[n])%12+12)%12; if(diff>6) diff-=12;
  const alt=diff>0?'♯':diff<0?'♭':''; let num=n+1, o=oit; if(num===1&&oit===1){ num=8; o=0; }
  return {n:num,oit:o,alt,mao:alt?null:num}; }
/* ---------- sinais de mão (manossolfa de Curwen), caixa 100x100 ---------- */
const ST={fill:'#fff',stroke:NAVY,'stroke-width':3.2,'stroke-linejoin':'round'}, PU={fill:CLARO,stroke:NAVY,'stroke-width':3.2};
function A(o,x){ return Object.assign({},o,x); }
function punho(g,pol){ el('rect',A(PU,{x:4,y:42,width:26,height:20,rx:3}),g);
  el('rect',A(ST,{x:26,y:30,width:46,height:42,rx:13}),g);
  el('path',{d:'M50 34 L50 68 M50 42 L71 42 M50 51 L72 51 M50 60 L71 60',stroke:NAVY,'stroke-width':2.2,fill:'none'},g);
  if(pol) el('rect',A(ST,{x:30,y:23,width:32,height:12,rx:6}),g); }
function plana(g){ el('rect',A(PU,{x:4,y:44,width:24,height:16,rx:3}),g);
  el('path',A(ST,{d:'M30 58 Q36 72 50 68 L58 60'}),g);
  el('path',A(ST,{d:'M24 42 L84 42 Q95 42 95 51 Q95 60 84 60 L24 61 Z'}),g);
  el('path',{d:'M58 46.5 L90 46.5 M58 51 L93 51 M58 55.5 L90 55.5',stroke:NAVY,'stroke-width':1.8,fill:'none'},g); }
function mao(par,cx,cy,s,n){ const g=el('g',{transform:`translate(${cx-s/2} ${cy-s/2}) scale(${s/100})`},par);
  if(n===1||n===8) punho(g,true);
  else if(n===2){ const r=el('g',{transform:'rotate(-35 30 52)'},g); plana(r); }
  else if(n===3) plana(g);
  else if(n===4){ punho(g,false); el('rect',A(ST,{x:32,y:62,width:13,height:32,rx:6.5}),g); }
  else if(n===5){ el('rect',A(PU,{x:4,y:40,width:24,height:24,rx:3}),g); el('rect',A(ST,{x:24,y:26,width:32,height:50,rx:9}),g);
    for(let i=0;i<4;i++) el('rect',A(ST,{x:48,y:24+i*13,width:42-(i===3?8:0)+(i===1?4:0),height:13,rx:6.5}),g);
    el('rect',A(ST,{x:28,y:12,width:22,height:12,rx:6,transform:'rotate(-18 39 18)'}),g); }
  else if(n===6){ el('rect',A(PU,{x:4,y:36,width:24,height:18,rx:3}),g);
    el('path',A(ST,{d:'M24 33 Q62 22 80 40 Q91 52 88 80 Q87 90 79 90 Q71 90 71 81 Q72 60 60 54 L24 54 Z'}),g);
    el('path',{d:'M54 34 Q72 34 80 52 M56 44 Q70 46 76 62',stroke:NAVY,'stroke-width':1.8,fill:'none'},g); }
  else if(n===7){ punho(g,false); el('rect',A(ST,{x:58,y:2,width:13,height:40,rx:6.5,transform:'rotate(32 64 40)'}),g); }
  return g; }
function punho_frente(g){ el('path',{d:'M50 42 L71 42',stroke:NAVY,'stroke-width':2.2},g); }
const FUNC=['','Tônica','Supertônica','Mediante','Subdominante','Dominante','Superdominante','Sensível','Tônica aguda'];
const COMO=['','Mão fechada, como um punho firme. É a casa: tudo volta para ela.','Mão aberta, inclinada para cima. A nota "pede" para subir ou voltar ao 1.',
 'Mão aberta e reta, na horizontal. Uma nota calma e estável.','Punho com o polegar para baixo. O 4 gosta de descer para o 3.',
 'Mão aberta na vertical, palma para você. Uma nota forte e firme.','Mão relaxada, dedos caídos para baixo. Uma nota suave.',
 'Punho com o indicador apontando para cima. O 7 puxa para o 8.','Mão fechada, mais alta que o 1. É a mesma "casa", uma oitava acima.'];
const sp=s=>(s||'').split('|').map(x=>x.trim().split(/\s+/).filter(Boolean));
let uid=0;
function dividir(e){
  const max=+(e.dataset.porLinha||4), comps=e.dataset.notas.split('|').map(x=>x.trim()).filter(Boolean);
  if(comps.length<=max) return [e];
  const out=[], frag=document.createElement('div'); frag.className='fx-sis';
  const cnt=comps.map(c=>c.split(',').filter(x=>x.trim()).length);
  for(let i=0;i<comps.length;i+=max){
    const d=document.createElement('div'); d.className='vx'; Object.assign(d.dataset,e.dataset); delete d.dataset.porLinha;
    d.dataset.notas=comps.slice(i,i+max).join(' | ');
    ['sil','nomes','cif','letra'].forEach(k=>{ if(e.dataset[k]&&e.dataset[k]!=='auto'&&e.dataset[k]!=='0') d.dataset[k]=e.dataset[k].split('|').slice(i,i+max).join(' | '); });
    const n0=cnt.slice(0,i).reduce((a,b)=>a+b,0), n1=n0+cnt.slice(i,i+max).reduce((a,b)=>a+b,0);
    ['resp','ligas','slur'].forEach(k=>{ if(e.dataset[k]){ d.dataset[k]=e.dataset[k].split(/\s+/).filter(Boolean).map(t=>{ const ab=t.split('-').map(Number);
      return ab.every(v=>v>=n0&&v<n1)?ab.map(v=>v-n0).join('-'):null; }).filter(Boolean).join(' '); if(!d.dataset[k]) delete d.dataset[k]; } });
    if(i>0){ d.dataset.grupo=e.dataset.compasso||e.dataset.grupo||''; delete d.dataset.compasso; d.dataset.cont='1'; }
    if(i+max<comps.length){ delete d.dataset.final; delete d.dataset.repete; }
    frag.appendChild(d); out.push(d);
  }
  e.replaceWith(frag); return out;
}
function grupos(ts){ const F=VF(); if(!ts) return [new F.Fraction(2,8)]; const [a,b]=ts.split('/').map(Number);
  if(b===8&&a%3===0) return [new F.Fraction(3,8)]; return [new F.Fraction(1,b===2?2:4)]; }

function vx(e){
  const F=VF(), d=e.dataset, W=+(d.largura||680), comGuia=d.guia!=='0', germ=!!d.germ;
  const comps=d.notas.split('|').map(s=>s.trim()).filter(Boolean), sil=sp(d.sil), cif=sp(d.cif), let_=sp(d.letra);
  const nomesAuto=!d.nomes||d.nomes==='auto', semNomes=d.nomes==='0', nomesM=nomesAuto||semNomes?[]:sp(d.nomes);
  let smax=0; d.notas.replace(/\b([A-G])(?:#|b|n)?(\d)\b/g,(m0,l,o)=>{ const st='CDEFGAB'.indexOf(l)+7*(+o); if(st>smax) smax=st; return m0; });
  const BX=!!d.baixo, CLF=BX?'bass':'treble', REF=BX?24:36;
  const LET=!!d.letra, MAOS=d.maos!=='0'; const y0=(d.sil?16:4)+(d.cif?16:0)+Math.max(0,(smax-REF)*5), yL=y0+114, yD=y0+(LET?124:104), H=comGuia?yD+(MAOS?96:62)+(semNomes?2:16):(LET?yL+10:y0+112);
  const id='fx'+(uid++); e.innerHTML=`<div id="${id}"></div>`;
  const r=new F.Renderer(document.getElementById(id),F.Renderer.Backends.SVG); r.resize(W,H);
  const ctx=r.getContext(); ctx.setFont('Montserrat',10);
  const pesos=comps.map((c,i)=>Math.max(2,c.split(',').length,(let_[i]||[]).join('').length/4.2));
  const extra=(d.cont?18:44)+(d.armadura?(({G:1,F:1,D:2,Bb:2,A:3,Eb:3,E:4,Ab:4}[d.armadura]||0)*10+6):0)+(d.compasso?24:0);
  const tot=pesos.reduce((a,b)=>a+b,0), util=W-2-extra, ts=d.compasso||d.grupo;
  const km=new F.KeyManager(d.armadura||'C'); const sig={}; // acidentes da armadura
  if(d.armadura){ const S={G:['F#'],D:['F#','C#'],A:['F#','C#','G#'],F:['Bb'],Bb:['Bb','Eb'],Eb:['Bb','Eb','Ab'],E:['F#','C#','G#','D#'],Ab:['Bb','Eb','Ab','Db']}[d.armadura]||[]; S.forEach(a=>sig[a[0]]=a.slice(1)); }
  const svg=ctx.svg; let x=1; const todas=[], glob=[], pend=[], hif=[];
  comps.forEach((c,i)=>{
    const w=util*pesos[i]/tot+(i===0?extra:0);
    const st=new F.Stave(x,y0,w);
    if(i===0){ if(BX) st.addClef('bass',d.cont?'small':'default'); else if(!d.cont) st.addClef('treble'); else st.addClef('treble','small'); if(d.armadura) st.addKeySignature(d.armadura); if(d.compasso) st.addTimeSignature(d.compasso); }
    if(i===comps.length-1&&d.final) st.setEndBarType(F.Barline.type.END);
    if(i===comps.length-1&&d.repete) st.setEndBarType(F.Barline.type.REPEAT_END);
    if(i===0&&d.repeteIni) st.setBegBarType(F.Barline.type.REPEAT_BEGIN);
    st.setStyle({strokeStyle:PRETO,fillStyle:PRETO}); st.setContext(ctx).draw();
    if(BX&&i===0) txt(svg,x+(d.cont?16:21),st.getYForLine(0)-5,'8',{f:'Georgia',sz:d.cont?8:10,w:700,c:PRETO});
    km.reset(); const loc={...sig}; const sn=[], info=[]; let dur='q';
    c.split(',').map(s=>s.trim()).filter(Boolean).forEach(tok=>{
      const m=tok.match(/^([^/]+)(?:\/(.+))?$/); const dd=m[2]||dur; const base=dd.replace(/[r.]/g,''); dur=base;
      const rest=/r/.test(dd), dots=(dd.match(/\./g)||[]).length; const k=m[1].trim();
      const mm=k.match(/^([A-G])(#|b|n)?(\d)$/);
      const n=new F.StaveNote({keys:rest?[BX?'d/3':'b/4']:[`${mm[1].toLowerCase()}${mm[2]&&mm[2]!=='n'?mm[2]:''}/${mm[3]}`],duration:base+(rest?'r':''),clef:CLF,auto_stem:true,dots});
      let real=null;
      if(!rest){ const nm=mm[1].toLowerCase()+(mm[2]&&mm[2]!=='n'?mm[2]:''); const rr=km.selectNote(nm); if(rr.change) n.addModifier(new F.Accidental(rr.accidental||'n'),0); if(rr.change&&!mm[2]) loc[mm[1]]='';
        let acc=mm[2]; if(acc==='n') { loc[mm[1]]=''; acc=''; } else if(acc) loc[mm[1]]=acc; else acc=loc[mm[1]]||'';
        real=mm[1]+acc+mm[3]; }
      for(let q=0;q<dots;q++) F.Dot.buildAndAttach([n],{all:true});
      n.setStyle({fillStyle:PRETO,strokeStyle:PRETO}); n.setLedgerLineStyle({strokeStyle:PRETO,fillStyle:PRETO,lineWidth:1.1});
      sn.push(n); info.push(real);
    });
    const v=new F.Voice({num_beats:4,beat_value:4}).setMode(F.Voice.Mode.SOFT); v.addTickables(sn);
    new F.Formatter().joinVoices([v]).format([v],x+w-st.getNoteStartX()-12);
    const beams=F.Beam.generateBeams(sn,{groups:grupos(ts)});
    v.draw(ctx,st); beams.forEach(b=>b.setContext(ctx).draw());
    const g=el('g',{},svg);
    sn.forEach((n,j)=>{ const cx=(n.getNoteHeadBeginX()+n.getNoteHeadEndX())/2; glob.push({n,cx,real:info[j]});
      const cf=(cif[i]||[])[j]; if(cf&&cf!=='.') txt(g,cx-4,y0-(d.sil?2:-4),cf,{anc:'start',c:NAVY,sz:11,w:800});
      const s=(sil[i]||[])[j]; if(s&&s!=='.') txt(g,cx,y0+16-((smax-36)>0?0:0),s,{c:AZUL,sz:9.5,w:800,f:'Montserrat'});
      const lt=(let_[i]||[])[j]; if(lt&&lt!=='_'){ const hy=lt.endsWith('-'); txt(g,cx,yL,lt.replace(/-$/,'').replace(/_/g,' '),{sz:9.2,w:600,c:PRETO}); if(hy) hif.push(glob.length-1); }
      if(comGuia&&info[j]) pend.push({cx,real:info[j],j,i}); });
    todas.push(...sn); x+=w;
  });
  hif.forEach(a=>{ const g1=glob[a], g2=glob[a+1]; if(g1&&g2) txt(svg,(g1.cx+g2.cx)/2,yL,'-',{sz:9.2,w:600,c:PRETO}); });
  (d.ligas||'').split(/\s+/).filter(Boolean).forEach(p=>{ const [a,b]=p.split('-').map(Number);
    new F.StaveTie({first_note:todas[a],last_note:todas[b],first_indices:[0],last_indices:[0]}).setContext(ctx).draw(); });
  (d.slur||'').split(/\s+/).filter(Boolean).forEach(p=>{ const [a,b]=p.split('-').map(Number); if(!todas[a]||!todas[b]) return;
    const up=todas[a].getStemDirection()===-1; new F.Curve(todas[a],todas[b],{cps:[{x:0,y:12},{x:0,y:12}],invert:false,position:up?F.Curve.Position.NEAR_TOP:F.Curve.Position.NEAR_HEAD}).setContext(ctx).draw(); });
  (d.resp||'').split(/\s+/).filter(Boolean).forEach(p=>{ const a=+p, g1=glob[a], g2=glob[a+1]; if(!g1) return;
    const rx=g2?(g1.cx+g2.cx)/2+4:g1.cx+16; txt(svg,rx,y0+38,'’',{f:'Georgia',sz:30,w:700,c:NAVY}); });
  if(comGuia&&pend.length){ const tom=d.tom||({G:'G',D:'D',A:'A',F:'F',Bb:'Bb',Eb:'Eb',E:'E'}[d.armadura]||'C');
    const gl=el('line',{x1:1,y1:yD-6,x2:W-1,y2:yD-6,stroke:CLARO,'stroke-width':1},svg); svg.insertBefore(gl,svg.firstChild);
    const stps=pend.map(p=>stepOf(p.real)), mx=Math.max(...stps), mn=Math.min(...stps), k=Math.min(3.2,22/Math.max(1,mx-mn));
    const cy0=yD+2; const pts=pend.map((p,q)=>[p.cx, cy0+(mx-stps[q])*k+ (mx-mn<7? (22-(mx-mn)*k)/2:0)]);
    el('polyline',{points:pts.map(a=>a.join(',')).join(' '),fill:'none',stroke:AZUL,'stroke-width':1.6,'stroke-linejoin':'round'},svg);
    pts.forEach(a=>el('circle',{cx:a[0],cy:a[1],r:2.6,fill:NAVY},svg));
    const yG=yD+(MAOS?62:36);
    pend.forEach((p,q)=>{ const gr=grau(p.real,tom,d.base);
      if(MAOS&&gr.mao) mao(svg,p.cx,yD+44,30,gr.mao);
      el('circle',{cx:p.cx,cy:yG,r:8.2,fill:gr.alt?'#fff':NAVY,stroke:NAVY,'stroke-width':1.2},svg);
      txt(svg,p.cx,yG+3.6,(gr.alt||'')+gr.n,{sz:gr.alt?8.5:10.5,w:800,c:gr.alt?NAVY:'#fff'});
      if(gr.oit>0) el('circle',{cx:p.cx,cy:yG-11.5,r:1.6,fill:NAVY},svg);
      if(gr.oit<0) el('circle',{cx:p.cx,cy:yG+11.5,r:1.6,fill:NAVY},svg);
      if(!semNomes){ const nm=nomesAuto?nomePt(p.real):(nomesM[p.i]||[])[p.j]; if(nm&&nm!=='.') txt(svg,p.cx,yG+(gr.oit<0?26:23),nm.replace(/_/g,' '),{sz:9.5,w:800}); } }); }
  const s=e.querySelector('svg'); s.setAttribute('viewBox',`0 0 ${W} ${H}`); s.removeAttribute('width'); s.removeAttribute('height'); s.style.width='100%'; s.style.height='auto';
}


/* ---------- cartão grande do grau ---------- */
function sinal(e){
  const d=e.dataset, n=+d.grau, tom=d.tom||'C';
  const svg=el('svg',{viewBox:'0 0 190 200',style:'width:100%;height:auto;display:block'});
  el('rect',{x:6,y:6,width:118,height:118,rx:10,fill:CLARO},svg);
  mao(svg,65,65,104,n);
  // escada 1..8
  for(let i=1;i<=8;i++){ const y=180-i*20; const on=i===n;
    el('rect',{x:140,y:y-8,width:40,height:16,rx:8,fill:on?NAVY:'#fff',stroke:on?NAVY:LINHA,'stroke-width':1},svg);
    txt(svg,160,y+4,i,{sz:9,w:800,c:on?'#fff':LINHA}); }
  // mini pauta
  const ti='CDEFGAB'.indexOf(tom[0]); const L='CDEFGAB'[(ti+n-1)%7]; const oc=4+Math.floor((ti+n-1)/7); const k=L+oc;
  const px=10, py=150, gap=5;
  for(let l=0;l<5;l++) el('line',{x1:px,y1:py+l*gap,x2:px+76,y2:py+l*gap,stroke:PRETO,'stroke-width':.7},svg);
  txt(svg,px+9,py+17.5,'𝄞',{f:'Noto Music',sz:27,w:400,c:PRETO});
  const stp=stepOf(k)-(2+7*4), ny=py+4*gap-stp*gap/2, nx=px+50;
  for(let l=-2; l>=stp; l-=2) el('line',{x1:nx-8,y1:py+4*gap-l*gap/2,x2:nx+8,y2:py+4*gap-l*gap/2,stroke:PRETO,'stroke-width':.8},svg);
  el('ellipse',{cx:nx,cy:ny,rx:4.2,ry:3.1,transform:`rotate(-20 ${nx} ${ny})`,fill:PRETO},svg);
  txt(svg,px+84,py+14,nomePt(k),{sz:12,w:800,anc:'start'});
  e.innerHTML=`<div class="dig-h"><span class="n">Grau ${n}</span><span class="c">${FUNC[n]}</span></div>`;
  e.appendChild(svg);
  const o=document.createElement('div'); o.className='dig-o'; o.innerHTML=(d.obs||COMO[n])+(tom==='C'?'':'')+` <b>Em ${nomePt(tom+'4')} maior:</b> ${nomePt(k)}.`; e.appendChild(o);
}
function legenda(e){
  const ex=e.dataset.ex||'E4';
  const svg=el('svg',{viewBox:'0 0 60 112',style:'width:19mm;height:auto;display:block;flex:none'});
  el('polyline',{points:'4,14 30,6 56,14',fill:'none',stroke:AZUL,'stroke-width':1.6},svg); [4,30,56].forEach((x,i)=>el('circle',{cx:x,cy:i===1?6:14,r:2.6,fill:NAVY},svg));
  mao(svg,30,44,34,3); el('circle',{cx:30,cy:76,r:8.2,fill:NAVY},svg); txt(svg,30,79.6,'3',{sz:10.5,w:800,c:'#fff'}); txt(svg,30,100,'Mi',{sz:9.5,w:800});
  e.innerHTML='<div class="fl-g"></div><div class="fl-t">'+
   '<div class="fl-i"><b style="color:#6E86AF;min-width:21mm">Contorno</b><span>A linha sobe quando a nota fica mais aguda e desce quando fica mais grave. Siga com o dedo enquanto canta.</span></div>'+
   '<div class="fl-i"><b style="color:#6E86AF;min-width:21mm">Sinal de mão</b><span>O gesto do grau (manossolfa). Faça com a mão enquanto canta: ele ajuda o ouvido a "sentir" a nota.</span></div>'+
   '<div class="fl-i"><b style="color:#6E86AF;min-width:21mm">Grau</b><span>A posição da nota na escala: 1 é a tônica (a "casa"). Um ponto em cima = oitava acima; embaixo = oitava abaixo.</span></div>'+
   '<div class="fl-i"><b style="color:#6E86AF;min-width:21mm">Nome</b><span>O nome da nota que você canta. No exemplo ao lado: Mi, grau 3 em Dó maior.</span></div></div>';
  e.querySelector('.fl-g').appendChild(svg);
}
window.VX={render(){
  let lista=[]; document.querySelectorAll('.vx').forEach(e=>{ lista.push(...dividir(e)); });
  lista.forEach(e=>{ try{ vx(e); }catch(err){ e.innerHTML='<div class="pend">ERRO VX: '+err.message+'</div>'; console.error(err); } });
  document.querySelectorAll('.sinal').forEach(e=>{ try{ sinal(e); }catch(err){ console.error(err); } });
  document.querySelectorAll('.vleg').forEach(legenda);
}};
})();

;window.IGL_LIVRO_RENDER=window.IGL_LIVRO_RENDER||{};window.IGL_LIVRO_RENDER["LEI"]=function(){ try{NC.prep();}catch(e){} IGL.render(); NC.render(); BX.render(); VX.render(); };
