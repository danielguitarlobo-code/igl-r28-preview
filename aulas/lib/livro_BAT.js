/* IGL · desenhos do livro de Bateria (scripts do próprio livro: book.js, nc.js, bateria.js) */
window.IGL_LIVRO_CSS=window.IGL_LIVRO_CSS||{};window.IGL_LIVRO_CSS["BAT"]=".ig-livro h3,.ig-livro h4,.ig-livro .h-pag{hyphens:none}\n.ig-livro p{margin:0 0 2.6mm;text-align:justify;orphans:2;widows:2}\n.ig-livro b,.ig-livro strong{color:var(--navy);font-weight:700}\n.ig-livro img{max-width:100%}\n.ig-livro .tag-n{display:inline-block;font-size:8pt;letter-spacing:.2em;text-transform:uppercase;font-weight:700;color:#fff;background:var(--azul);padding:1.5mm 4mm;border-radius:1mm}\n.ig-livro .chips{display:flex;gap:2mm}\n.ig-livro .chips span{font-family:\"Bebas Neue\";font-size:11pt;letter-spacing:.06em;border:.35mm solid var(--azul);color:#fff;padding:.5mm 2.5mm;border-radius:1mm}\n.ig-livro .ab-mod{background:var(--navy);color:#fff}\n.ig-livro .ab-mod .grande{position:absolute;right:-10mm;top:16mm;font-family:\"Bebas Neue\";font-size:330pt;line-height:.8;color:var(--navy-80)}\n.ig-livro .ab-mod .txt{position:absolute;top:32mm;left:22mm;right:24mm}\n.ig-livro .ab-mod .eb{font-size:7.5pt;font-weight:700;letter-spacing:.18em;text-transform:uppercase;color:var(--claro)}\n.ig-livro .ab-mod h1{font-family:\"Bebas Neue\";font-weight:400;font-size:70pt;line-height:.9;margin:2mm 0 6mm}\n.ig-livro .ab-mod .lead{font-size:11pt;color:var(--azul-20);max-width:110mm;text-align:left}\n.ig-livro .ab-mod .card{position:absolute;right:22mm;bottom:24mm;width:96mm;background:#fff;color:var(--preto);border-radius:3mm;padding:6mm}\n.ig-livro .ab-mod .card ol{margin:2mm 0 0;padding-left:0;list-style:none;counter-reset:a}\n.ig-livro .ab-mod .card li{display:flex;gap:2.5mm;font-size:8.4pt;margin-bottom:1.3mm;line-height:1.35}\n.ig-livro .ab-mod .card li span{font-family:\"Bebas Neue\";font-size:11pt;color:var(--azul);width:6mm;flex:none}\n.ig-livro .aula{break-before:page}\n.ig-livro .ab-aula{background:var(--preto);color:#fff;border-radius:3mm;padding:9mm 9mm 8mm;position:relative;overflow:hidden;margin-bottom:6mm}\n.ig-livro .ab-aula .num{font-family:\"Bebas Neue\";font-size:78pt;line-height:.8;color:var(--azul)}\n.ig-livro .ab-aula .eb{font-size:7pt;font-weight:700;letter-spacing:.18em;text-transform:uppercase;color:var(--claro);margin-bottom:2mm}\n.ig-livro .ab-aula h2{font-family:\"Bebas Neue\";font-weight:400;font-size:34pt;line-height:.95;margin:3mm 0 0;max-width:120mm}\n.ig-livro .ab-aula h2,.ig-livro .run{string-set:aula attr(data-run)}\n.ig-livro .ab-aula .pk{position:absolute;right:-14mm;top:-16mm;width:70mm;opacity:1}\n.ig-livro .ab-aula .obj{margin-top:5mm;background:rgba(255,255,255,.08);border-left:1.4mm solid var(--azul);padding:3mm 4mm;font-size:9.4pt;color:#E6EAF2;border-radius:0 2mm 2mm 0}\n.ig-livro .ab-aula .obj b{color:#fff;font-size:7pt;letter-spacing:.16em;text-transform:uppercase;display:block;margin-bottom:.5mm}\n.ig-livro .str-mod{string-set:modulo content(text);height:0;overflow:hidden;margin:0;font-size:0}\n.ig-livro h3{font-family:\"Bebas Neue\";font-weight:400;font-size:20pt;line-height:1;color:var(--navy);margin:7mm 0 3mm;display:flex;align-items:center;gap:3mm;break-after:avoid}\n.ig-livro h3::after{content:\"\";flex:1;height:.3mm;background:var(--azul-20)}\n.ig-livro h4{font-size:10pt;font-weight:700;color:var(--navy);margin:5mm 0 2mm;break-after:avoid}\n.ig-livro .eyebrow{font-size:7.5pt;font-weight:700;letter-spacing:.18em;text-transform:uppercase;color:var(--azul)}\n.ig-livro .lead{font-size:10.6pt;line-height:1.55;color:var(--navy-80);font-weight:500}\n.ig-livro ul.l{list-style:none;margin:1mm 0 3mm;padding:0}\n.ig-livro ul.l li{padding-left:5mm;position:relative;margin-bottom:1.2mm}\n.ig-livro ul.l li::before{content:\"\";position:absolute;left:0;top:1.9mm;width:2mm;height:2mm;background:var(--azul);border-radius:50% 50% 50% 0;transform:rotate(-45deg)}\n.ig-livro ol.n{margin:1mm 0 3mm;padding-left:6mm}\n.ig-livro ol.n li{margin-bottom:1.2mm}\n.ig-livro .q{border-radius:2.5mm;padding:4mm 5mm;margin:4mm 0;break-inside:avoid}\n.ig-livro .q .qt{font-size:7.3pt;font-weight:800;letter-spacing:.16em;text-transform:uppercase;margin-bottom:1.5mm}\n.ig-livro .q p:last-child,.ig-livro .q ul:last-child{margin-bottom:0}\n.ig-livro .q-conceito{background:var(--navy);color:#fff}\n.ig-livro .q-conceito .qt{color:var(--claro)}\n.ig-livro .q-conceito b{color:#fff}\n.ig-livro .q-dica{background:var(--azul-10);border-left:1.6mm solid var(--azul)}\n.ig-livro .q-dica .qt{color:var(--navy)}\n.ig-livro .q-atencao{border:.5mm solid var(--navy)}\n.ig-livro .q-atencao .qt{color:var(--navy)}\n.ig-livro .q-saiba{background:var(--azul-10)}\n.ig-livro .q-saiba .qt{color:var(--azul)}\n.ig-livro .q-hist{background:#F6F7FA;border-top:1.2mm solid var(--navy)}\n.ig-livro .q-hist .qt{color:var(--navy)}\n.ig-livro .linha-tempo{display:grid;grid-template-columns:16mm 1fr;gap:1.5mm 3mm;font-size:8.6pt}\n.ig-livro .linha-tempo b{font-family:\"Bebas Neue\";font-size:13pt;font-weight:400;color:var(--azul);line-height:1.1}\n.ig-livro figure{margin:4mm 0;break-inside:avoid;text-align:center}\n.ig-livro figure img{display:block;margin:0 auto}\n.ig-livro figcaption{font-size:7pt;color:var(--cinza);margin-top:1.5mm;letter-spacing:.02em}\n.ig-livro .svg-tab,.ig-livro .svg-pauta,.ig-livro .svg-braco,.ig-livro .svg-levada{width:100%;display:block}\n.ig-livro .acordes{display:flex;gap:6mm;justify-content:center;flex-wrap:wrap;margin:3mm 0;break-inside:avoid}\n.ig-livro .acorde{width:30mm;text-align:center}\n.ig-livro .acorde .leg{font-size:7pt;color:var(--cinza)}\n.ig-livro .svg-acorde{width:100%}\n.ig-livro .lado{display:grid;grid-template-columns:1fr 1fr;gap:5mm;align-items:start}\n.ig-livro .tabela{width:100%;border-collapse:collapse;font-size:8.6pt;margin:3mm 0;break-inside:avoid}\n.ig-livro .tabela th{background:var(--navy);color:#fff;font-size:7pt;letter-spacing:.1em;text-transform:uppercase;padding:2mm;text-align:left}\n.ig-livro .tabela td{padding:1.8mm 2mm;border-bottom:.3mm solid var(--azul-20)}\n.ig-livro .tabela tr:nth-child(even) td{background:#F7F8FB}\n.ig-livro .tabela.c td,.ig-livro .tabela.c th{text-align:center}\n.ig-livro .ex{border:.4mm solid var(--linha);border-radius:2.5mm;margin:3.5mm 0;break-inside:avoid;overflow:hidden}\n.ig-livro .ex-h{display:flex;align-items:center;gap:3mm;background:var(--azul-10);padding:2.2mm 4mm;border-bottom:.4mm solid var(--linha)}\n.ig-livro .ex-h .cod{font-family:\"Bebas Neue\";font-size:13pt;color:#fff;background:var(--navy);padding:.2mm 2.5mm;border-radius:1mm;flex:none}\n.ig-livro .ex-h .t{font-weight:700;color:var(--navy);font-size:9.2pt;flex:1}\n.ig-livro .ex-h .meta{font-size:7pt;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--cinza);white-space:nowrap}\n.ig-livro .ex-b{padding:3mm 4mm}\n.ig-livro .ex-b p{font-size:9pt}\n.ig-livro .ex-b p:last-child{margin-bottom:0}\n.ig-livro .resp{border-bottom:.35mm solid var(--linha);display:inline-block;min-width:16mm;height:5mm}\n.ig-livro .linhas{background:repeating-linear-gradient(transparent 0 7.4mm,var(--linha) 7.4mm 7.7mm);height:15.4mm}\n.ig-livro .check{width:100%;border-collapse:collapse;font-size:8.6pt;break-inside:avoid;margin:3mm 0}\n.ig-livro .check th{background:var(--navy);color:#fff;font-size:7pt;font-weight:700;letter-spacing:.1em;text-transform:uppercase;padding:2mm 3mm;text-align:left}\n.ig-livro .check td{padding:2mm 3mm;border-bottom:.3mm solid var(--azul-20)}\n.ig-livro .check td.c,.ig-livro .check th.c{text-align:center;width:16mm}\n.ig-livro .cx{display:inline-block;width:3.6mm;height:3.6mm;border:.4mm solid var(--navy);border-radius:.8mm;vertical-align:middle}\n.ig-livro .revisao{break-before:page}\n.ig-livro .selo-rev{display:inline-block;font-family:\"Bebas Neue\";font-size:12pt;color:#fff;background:var(--azul);padding:.5mm 3mm;border-radius:1mm;margin-bottom:2mm;letter-spacing:.04em}\n.ig-livro .h-pag{font-family:\"Bebas Neue\";font-weight:400;font-size:40pt;line-height:1;color:var(--navy);margin:1mm 0 5mm}\n.ig-livro .toc a{color:inherit;text-decoration:none}\n.ig-livro .toc .mod{font-family:\"Bebas Neue\";font-size:15pt;color:var(--azul);margin:5mm 0 1mm;letter-spacing:.03em}\n.ig-livro .toc .it{display:grid;grid-template-columns:13mm 1fr auto;align-items:baseline;gap:3mm;padding:2.2mm 0;border-bottom:.3mm solid var(--azul-20)}\n.ig-livro .toc .it .n{font-family:\"Bebas Neue\";font-size:18pt;color:var(--azul);line-height:1}\n.ig-livro .toc .it .t{font-weight:700;color:var(--navy);font-size:9.6pt}\n.ig-livro .toc .it a::after{content:target-counter(attr(href),page);font-family:\"Bebas Neue\";font-size:13pt;color:var(--navy)}\n.ig-livro .pend{background:#FFF4D6;border:.4mm dashed #B8860B;color:#6B4E00;font-size:7.5pt;padding:1.5mm 3mm;border-radius:1mm;margin:2mm 0;break-inside:avoid}\n.ig-livro .quebra{break-before:page}\n.ig-livro .mapa-mus{display:flex;flex-wrap:wrap;gap:1.5mm;margin:3mm 0 4mm}\n.ig-livro .mapa-mus span{font-family:\"Bebas Neue\";font-size:12pt;letter-spacing:.03em;padding:1.6mm 3mm;border-radius:1.2mm;background:var(--azul-10);color:var(--navy)}\n.ig-livro .mapa-mus span.r{background:var(--navy);color:#fff}\n.ig-livro .mapa-mus span.i{background:var(--claro)}\n.ig-livro .mapa-mus span.p{background:var(--azul);color:#fff}\n.ig-livro .mapa-mus span.s{background:var(--preto);color:#fff}\n.ig-livro .processo{display:flex;gap:1mm;margin:3mm 0}\n.ig-livro .processo span{flex:1;text-align:center;font-family:\"Bebas Neue\";font-size:11.5pt;color:#fff;background:var(--navy);padding:2mm 0;clip-path:polygon(0 0,88% 0,100% 50%,88% 100%,0 100%,12% 50%)}\n.ig-livro .processo span:first-child{clip-path:polygon(0 0,88% 0,100% 50%,88% 100%,0 100%)}\n.ig-livro .processo span:nth-child(even){background:var(--azul)}\n.ig-livro .musica{display:grid;grid-template-columns:1fr 30mm;gap:5mm;align-items:center;border:.4mm solid var(--linha);border-radius:2.5mm;padding:3mm 4mm;margin:3mm 0;break-inside:avoid}\n.ig-livro .musica .m-t{font-family:\"Bebas Neue\";font-size:17pt;color:var(--navy);line-height:1}\n.ig-livro .musica .m-a{font-size:8pt;color:var(--cinza);margin:.5mm 0 1mm;font-weight:600}\n.ig-livro .musica .tabela{margin:1mm 0 0;font-size:8pt}\n.ig-livro .musica .tabela td{padding:1.1mm 1.5mm}\n.ig-livro .musica .qr{text-align:center}\n.ig-livro .musica .qr svg{width:26mm;height:26mm;display:block;margin:0 auto}\n.ig-livro .musica .qr span{display:block;font-size:6.5pt;color:var(--cinza);margin-top:1mm;letter-spacing:.08em;text-transform:uppercase}\n.ig-livro .selo-n1{border:.6mm solid var(--navy);border-radius:3mm;padding:4mm 6mm;margin-top:5mm;break-inside:avoid;background:var(--azul-10)}\n.ig-livro .selo-n1 .sn-t{font-family:\"Bebas Neue\";font-size:20pt;color:var(--navy);margin-bottom:2mm}\n.ig-livro .ouvir{display:grid;grid-template-columns:1fr 1fr;gap:3mm}\n.ig-livro .ouvir div{border-left:1.2mm solid var(--azul);background:#F6F7FA;padding:2.5mm 3.5mm;break-inside:avoid;font-size:8.4pt}\n.ig-livro .ouvir b.n{font-family:\"Bebas Neue\";font-weight:400;font-size:14pt;color:var(--navy);display:block;line-height:1}\n.ig-livro .dic .acordes{gap:2.5mm;margin:1.5mm 0}\n.ig-livro .dic h4{margin-top:2mm}\n.ig-livro .mais-pratica{margin-top:6mm;padding-top:1mm;border-top:.8mm solid var(--azul)}\n.ig-livro h3.mp{color:var(--azul)}\n.ig-livro h3.mp::before{content:\"+ \";color:var(--navy)}\n.ig-livro p.mp-i{font-size:8.8pt;color:var(--cinza);margin-top:0}\n.ig-livro .perm td{font-size:8pt;padding:1.4mm 1mm;white-space:nowrap}\n.ig-livro .mp-ab{break-inside:avoid}\n.ig-livro .mus{font-family:\"Noto Music\";font-size:15pt;line-height:0;vertical-align:-1mm;font-weight:400}\n.ig-livro .cromatica td,.ig-livro .cromatica th{padding:1.4mm .8mm;font-size:8pt}\n.ig-livro .so-imp{display:none}\n.ig-livro .dd{break-inside:avoid;margin-bottom:1mm}\n.ig-livro .dd>b{display:block;font-size:8pt;color:var(--navy);margin-bottom:.5mm}\n.ig-livro .ab-aula .cod-nc{position:absolute;right:8mm;bottom:7mm;font-family:\"Bebas Neue\";font-size:12pt;letter-spacing:.08em;color:#fff;border:.35mm solid var(--azul);padding:.3mm 2.5mm;border-radius:1mm}\n.ig-livro .ab-aula .area{display:inline-block;font-size:6.8pt;font-weight:800;letter-spacing:.18em;text-transform:uppercase;padding:1mm 2.6mm;border-radius:1mm;margin-bottom:2mm;background:var(--azul);color:#fff}\n.ig-livro .ab-aula.TEO .area{background:#fff;color:var(--navy)}\n.ig-livro .ab-aula.LME .area{background:var(--azul)}\n.ig-livro .ab-aula.LRI .area{background:var(--navy);border:.3mm solid var(--azul)}\n.ig-livro .ab-aula.PER .area{background:var(--claro);color:var(--preto)}\n.ig-livro .ab-aula.TEO{background:var(--preto)}\n.ig-livro .ab-aula.LME{background:var(--navy)}\n.ig-livro .ab-aula.LRI{background:#2F3140}\n.ig-livro .ab-aula.PER{background:#1E2B45}\n.ig-livro .ab-aula .num{font-size:64pt}\n.ig-livro .ab-aula h2{font-size:30pt}\n.ig-livro .vf{margin:2mm 0;break-inside:avoid}\n.ig-livro .vf svg{display:block}\n.ig-livro figure .vf{margin:0}\n.ig-livro .teclado{max-width:110mm;margin:0 auto}\n.ig-livro .teclado.p{max-width:80mm}\n.ig-livro .duas{display:grid;grid-template-columns:1fr 1fr;gap:5mm;align-items:start}\n.ig-livro .tres{display:grid;grid-template-columns:1fr 1fr 1fr;gap:4mm;align-items:start}\n.ig-livro .formula{display:flex;justify-content:center;gap:1.2mm;margin:3mm 0;flex-wrap:wrap}\n.ig-livro .formula span{font-family:\"Bebas Neue\";font-size:15pt;min-width:9mm;text-align:center;padding:1mm 2mm;border-radius:1.2mm;background:var(--navy);color:#fff}\n.ig-livro .formula span.s{background:var(--azul)}\n.ig-livro .formula span.n{background:var(--azul-10);color:var(--navy)}\n.ig-livro .aud{display:grid;grid-template-columns:24mm 1fr;gap:4mm;align-items:center;border:.4mm solid var(--azul);border-radius:2.5mm;padding:3mm 4mm;margin:3mm 0;break-inside:avoid;background:#F8F9FC}\n.ig-livro .aud .qrph{width:22mm;height:22mm;border:.4mm dashed var(--azul);border-radius:1.5mm;display:flex;align-items:center;justify-content:center;text-align:center;font-size:6pt;color:var(--cinza);font-weight:700;letter-spacing:.06em;text-transform:uppercase;line-height:1.3}\n.ig-livro .aud .qrph svg{width:22mm;height:22mm}\n.ig-livro .aud .at{font-weight:800;font-size:7.3pt;letter-spacing:.14em;text-transform:uppercase;color:var(--navy);margin-bottom:1mm}\n.ig-livro .aud p{font-size:8.6pt;margin:0}\n.ig-livro .grade-resp{display:grid;gap:1.5mm}\n.ig-livro .grade-resp .lin{display:grid;grid-template-columns:8mm 1fr;align-items:center;gap:2mm;font-size:8.6pt}\n.ig-livro .grade-resp .lin b.k{font-family:\"Bebas Neue\";font-size:12pt;color:var(--azul);font-weight:400}\n.ig-livro .opts{display:flex;gap:2mm;flex-wrap:wrap}\n.ig-livro .opts>span{border:.35mm solid var(--linha);border-radius:1mm;padding:.3mm 2.4mm;font-size:8pt;font-weight:600;color:var(--navy)}\n.ig-livro .ver{font-size:8pt;color:var(--cinza);border-top:.3mm dashed var(--linha);padding-top:2mm;margin-top:3mm}\n.ig-livro .ver b{color:var(--azul)}\n.ig-livro .resumo{background:var(--azul-10);border-radius:2.5mm;padding:3.5mm 5mm;margin:4mm 0;break-inside:avoid}\n.ig-livro .resumo .qt{font-size:7.3pt;font-weight:800;letter-spacing:.16em;text-transform:uppercase;color:var(--navy);margin-bottom:1.5mm}\n.ig-livro .resumo ul{margin:0;padding-left:4.5mm;font-size:8.8pt}\n.ig-livro .pauta-branca{height:22mm;background:repeating-linear-gradient(transparent 0 2.6mm,var(--preto) 2.6mm 2.85mm);background-size:100% 2.85mm;background-repeat:repeat-y;margin:3mm 0;clip-path:inset(0 0 calc(100% - 12.6mm) 0)}\n.ig-livro .pb{position:relative;height:13mm;margin:9mm 0 6mm}\n.ig-livro .pb::before{content:\"\";position:absolute;left:0;right:0;top:0;height:11.4mm;background:linear-gradient(var(--preto),var(--preto)) 0 0/100% .25mm no-repeat,linear-gradient(var(--preto),var(--preto)) 0 2.8mm/100% .25mm no-repeat,linear-gradient(var(--preto),var(--preto)) 0 5.6mm/100% .25mm no-repeat,linear-gradient(var(--preto),var(--preto)) 0 8.4mm/100% .25mm no-repeat,linear-gradient(var(--preto),var(--preto)) 0 11.2mm/100% .25mm no-repeat}\n.ig-livro .pb.sol::after{content:\"𝄞\";font-family:\"Noto Music\";position:absolute;left:.5mm;top:-4.4mm;font-size:27pt;line-height:1;color:var(--preto)}\n.ig-livro .pb.fa::after{content:\"𝄢\";font-family:\"Noto Music\";position:absolute;left:.5mm;top:-3.2mm;font-size:22pt;line-height:1;color:var(--preto)}\n.ig-livro .niv-card{position:absolute;right:22mm;left:22mm;bottom:24mm;display:grid;grid-template-columns:1fr 1fr;gap:4mm}\n.ig-livro .niv-card .c{background:#fff;color:var(--preto);border-radius:3mm;padding:4.5mm 5mm}\n.ig-livro .niv-card .c .eyebrow{margin-bottom:1mm}\n.ig-livro .niv-card .c ol{margin:0;padding:0;list-style:none}\n.ig-livro .niv-card .c li{display:flex;gap:2mm;font-size:7.6pt;line-height:1.3;margin-bottom:.9mm}\n.ig-livro .niv-card .c li span{font-family:\"Bebas Neue\";font-size:10pt;color:var(--azul);width:5mm;flex:none}\n.ig-livro .toc .area-t{font-size:7.5pt;font-weight:800;letter-spacing:.16em;text-transform:uppercase;color:var(--navy);margin:3mm 0 0}\n.ig-livro .toc .it{padding:1.4mm 0}\n.ig-livro .toc .it .n{font-size:13pt}\n.ig-livro .toc .it .t{font-size:8.8pt}\n.ig-livro .toc .it .t small{font-weight:600;color:var(--azul);margin-left:1.5mm;font-size:7pt;letter-spacing:.06em}\n.ig-livro .cxs{display:grid;grid-template-columns:repeat(4,1fr);gap:2mm}\n.ig-livro .cxs div{border:.35mm solid var(--linha);border-radius:1.5mm;padding:1.5mm 2mm;font-size:8pt;text-align:center}\n.ig-livro .cxs.w{grid-template-columns:repeat(8,1fr);gap:1.5mm}\n.ig-livro .cxs.w div{padding:1.2mm .8mm}\n.ig-livro .cxs.w .opts{justify-content:center;gap:1mm}\n.ig-livro .cxs.w .opts>span{padding:.3mm 1.4mm}\n.ig-livro .cxs div b{display:block;font-family:\"Bebas Neue\";font-weight:400;font-size:12pt;color:var(--azul)}\n.ig-livro .ac{font-family:'Noto Music';font-size:1.3em;line-height:0;font-weight:400;vertical-align:-.02em;margin:0 .02em}\n.ig-livro .tabela .mus{font-size:18pt}\n.ig-livro .gab p{font-size:8.4pt;text-align:left;margin-bottom:1.6mm}\n.ig-livro .gab h4{margin-top:4mm}\n.ig-livro .confira{border:.4mm solid var(--azul);border-radius:2.5mm;padding:3mm 4mm;margin:3mm 0 4mm;break-inside:avoid;background:#F8F9FC}\n.ig-livro .confira .cf-t{font-size:7.3pt;font-weight:800;letter-spacing:.16em;text-transform:uppercase;color:var(--azul);margin-bottom:1.5mm}\n.ig-livro .confira .cf-t::before{content:\"✓ \";color:var(--navy)}\n.ig-livro .confira .cf-g{display:grid;grid-template-columns:1fr;gap:3mm}\n.ig-livro .confira .cf-l{font-size:6.8pt;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--cinza);margin-bottom:1mm}\n.ig-livro .confira .teclado{max-width:none}\n.ig-livro .confira .cf-n{font-size:7.4pt;color:var(--cinza);margin-top:2mm}\n.ig-livro h3 .ac,.ig-livro .h-pag .ac{font-size:1.05em;line-height:1;vertical-align:.3em;margin:0 .08em 0 .12em}\n.ig-livro .pr{position:relative;height:12mm;margin:3mm 0 3mm 6mm;border-left:.3mm solid var(--preto);border-right:.8mm solid var(--preto);background:linear-gradient(var(--preto),var(--preto)) 0 50%/100% .3mm no-repeat}\n.ig-livro .pr::after{content:\"\";position:absolute;left:50%;top:0;bottom:0;border-left:.3mm solid var(--preto)}\n.ig-livro .pr b{position:absolute;left:-6mm;top:3mm;font-size:9pt;color:var(--navy)}\n.ig-livro .seta{font-family:\"DejaVu Setas\";font-weight:700;font-size:1.05em;line-height:0}\n.ig-livro .check th.c{width:22mm;white-space:nowrap}\n.ig-livro .gp{margin:2mm 0;break-inside:avoid}\n.ig-livro .poli{border-collapse:collapse;margin:3mm auto;break-inside:avoid;font-size:8.5pt}\n.ig-livro .poli th{font-weight:700;color:var(--navy);padding:1mm 3mm;text-align:right;white-space:nowrap}\n.ig-livro .poli td{width:9mm;height:8mm;border:.35mm solid var(--linha);text-align:center;font-size:12pt;color:var(--navy)}\n.ig-livro .poli tr.n td{border:none;height:5mm;font-size:7.5pt;color:var(--cinza)}\n.ig-livro .poli.grid td{width:8.6mm;height:7mm;font-size:11pt}\n.ig-livro .poli.grid td.b{border-left:.6mm solid var(--navy)}\n.ig-livro .poli.grid tr.n td{font-weight:700}\n.ig-livro .tec{margin:3mm auto;break-inside:avoid}\n.ig-livro .tec.g{max-width:150mm}\n.ig-livro .tec.m{max-width:118mm}\n.ig-livro .tec.p{max-width:78mm}\n.ig-livro .maos{max-width:120mm;margin:2mm auto}\n.ig-livro .acordes-t{display:grid;grid-template-columns:repeat(4,1fr);gap:3mm;margin:3mm 0;break-inside:avoid}\n.ig-livro .acordes-t.c3{grid-template-columns:repeat(3,1fr)}\n.ig-livro .acordes-t.c2{grid-template-columns:1fr 1fr}\n.ig-livro .acorde-t{border:.35mm solid var(--linha);border-radius:2.5mm;padding:2.2mm 2.5mm 2mm;background:#fff;break-inside:avoid}\n.ig-livro .acorde-t .ac-h{display:flex;align-items:baseline;gap:2mm;margin-bottom:1mm}\n.ig-livro .acorde-t .cif{font-family:\"Bebas Neue\";font-size:19pt;line-height:1;color:var(--navy)}\n.ig-livro .acorde-t .nm{font-size:7pt;font-weight:700;color:var(--azul);letter-spacing:.06em;text-transform:uppercase}\n.ig-livro .acorde-t .tec{margin:0}\n.ig-livro .acorde-t .ac-n{font-size:7.4pt;font-weight:700;color:var(--cinza);text-align:center;margin-top:1mm}\n.ig-livro .mec{border-radius:2.5mm;margin:4mm 0;break-inside:auto;border:.5mm solid var(--navy)}\n.ig-livro .mec-h{background:var(--navy);color:#fff;display:flex;align-items:center;gap:3mm;padding:2.4mm 4mm;border-radius:2mm 2mm 0 0;break-after:avoid}\n.ig-livro .mec-h .tag{font-family:\"Bebas Neue\";font-size:15pt;letter-spacing:.04em;line-height:1}\n.ig-livro .mec-h .t{font-weight:700;font-size:9pt;flex:1}\n.ig-livro .mec-h .meta{font-size:7pt;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--claro)}\n.ig-livro .mec-b{padding:3mm 4mm}\n.ig-livro .mec-b p{font-size:9pt}\n.ig-livro .bpm{display:flex;gap:2mm;align-items:center;margin-top:2mm;flex-wrap:wrap}\n.ig-livro .bpm .l{font-size:7pt;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:var(--navy);margin-right:1mm}\n.ig-livro .bpm span:not(.l){display:flex;align-items:center;gap:1.2mm;border:.35mm solid var(--linha);border-radius:1.2mm;padding:.8mm 2.2mm;font-family:\"Bebas Neue\";font-size:12pt;color:var(--navy)}\n.ig-livro .bpm span:not(.l)::after{content:\"\";width:3.2mm;height:3.2mm;border:.35mm solid var(--azul);border-radius:.6mm}\n.ig-livro .bpm span small{font-family:Montserrat;font-size:6pt;font-weight:700;color:var(--cinza)}\n.ig-livro .q-piano{background:#F4F5FA;border-left:1.6mm solid var(--navy)}\n.ig-livro .q-piano .qt{color:var(--navy)}\n.ig-livro .q-teclado{background:var(--azul-10);border-left:1.6mm solid var(--azul)}\n.ig-livro .q-teclado .qt{color:var(--azul)}\n.ig-livro .q-piano .qt::before{content:\"♪ \";}\n.ig-livro .q-teclado .qt::before{content:\"♪ \";}\n.ig-livro .partes{display:grid;grid-template-columns:1fr 1fr;gap:1.2mm 6mm;font-size:8.3pt;margin:2mm 0}\n.ig-livro .partes div{display:flex;gap:2mm;align-items:baseline;line-height:1.35}\n.ig-livro .partes b.k{font-family:\"Bebas Neue\";font-weight:400;font-size:12.5pt;color:#fff;background:var(--navy);border-radius:50%;width:5.6mm;height:5.6mm;display:inline-flex;align-items:center;justify-content:center;flex:none;line-height:1}\n.ig-livro .fig-num circle.k{fill:#252756}\n.ig-livro .tipos{display:grid;grid-template-columns:repeat(3,1fr);gap:3mm;margin:3mm 0}\n.ig-livro .tipos .c{border:.35mm solid var(--linha);border-radius:2.5mm;padding:3mm;break-inside:avoid;background:#fff}\n.ig-livro .tipos .c svg{width:100%;height:auto;display:block;margin-bottom:2mm}\n.ig-livro .tipos .c h4{margin:0 0 1mm;font-size:9pt;color:var(--navy)}\n.ig-livro .tipos .c p{font-size:7.8pt;margin:0;line-height:1.4}\n.ig-livro .tipos .c .tag{display:inline-block;font-size:6.2pt;font-weight:800;letter-spacing:.1em;text-transform:uppercase;color:#fff;background:var(--azul);border-radius:.8mm;padding:.3mm 1.6mm;margin-top:1.5mm}\n.ig-livro .semana{width:100%;border-collapse:collapse;font-size:7.8pt;margin:2mm 0}\n.ig-livro .semana th{background:var(--navy);color:#fff;font-size:7pt;letter-spacing:.06em;text-transform:uppercase;padding:1.4mm 1mm}\n.ig-livro .semana td{border:.3mm solid var(--linha);padding:1.6mm 1.4mm;text-align:center;height:8mm}\n.ig-livro .semana td:first-child{text-align:left;font-weight:700;color:var(--navy);width:34mm}\n.ig-livro .regras{counter-reset:r;display:grid;grid-template-columns:1fr 1fr;gap:2.5mm 5mm;margin:3mm 0}\n.ig-livro .regras>div{counter-increment:r;position:relative;padding-left:10mm;font-size:8.4pt;line-height:1.4;break-inside:avoid}\n.ig-livro .regras>div::before{content:counter(r,decimal-leading-zero);position:absolute;left:0;top:-.6mm;font-family:\"Bebas Neue\";font-size:16pt;color:var(--azul)}\n.ig-livro .regras>div b{display:block;color:var(--navy);font-size:8.8pt;margin-bottom:.4mm}\n.ig-livro .medidas{display:grid;grid-template-columns:70mm 1fr;gap:5mm;align-items:center}\n.ig-livro .ab-aula{background:var(--navy)}\n.ig-livro .dinam{display:grid;grid-template-columns:repeat(6,1fr);gap:2mm;margin:3mm 0;break-inside:avoid}\n.ig-livro .dinam.c3{grid-template-columns:repeat(3,1fr)}\n.ig-livro .dinam>div{border:.35mm solid var(--linha);border-top:1.2mm solid var(--navy);border-radius:2mm;padding:2mm 2mm 2.2mm;text-align:center;background:#fff}\n.ig-livro .dinam>div>b{display:block;font-family:Georgia,\"Times New Roman\",serif;font-weight:700;font-style:italic;font-size:17pt;line-height:1.1;color:var(--navy)}\n.ig-livro .dinam.c3>div>b{font-family:\"Bebas Neue\";font-style:normal;font-weight:400;font-size:22pt;color:#fff;background:var(--navy);width:9mm;height:9mm;border-radius:50%;margin:0 auto 1.5mm;display:flex;align-items:center;justify-content:center}\n.ig-livro .dinam>div>span{display:block;font-size:7.4pt;line-height:1.3;color:var(--preto);margin-top:.8mm}\n.ig-livro .dinam.c3>div>span{font-size:8.2pt;text-align:left}\n.ig-livro .ab-aula .obj{padding-right:32mm}\n.ig-livro .acorde-t .cif{font-family:Montserrat;font-weight:800;font-size:14pt;letter-spacing:-.01em}\n.ig-livro .tabela.compacta td{padding-top:.9mm;padding-bottom:.9mm}\n.ig-livro .mus-aula{border:.45mm solid var(--azul);border-radius:2.5mm;margin:4mm 0;background:#fff;}\n.ig-livro .mus-aula .mu-h{display:flex;align-items:baseline;gap:3mm;background:var(--azul);color:#fff;padding:2mm 4mm;break-after:avoid;border-radius:2mm 2mm 0 0}\n.ig-livro .mus-aula .mu-h .tag{white-space:nowrap;font-family:\"Bebas Neue\";font-size:13pt;letter-spacing:.04em}\n.ig-livro .mus-aula .mu-h .t{font-weight:800;font-size:9.4pt}\n.ig-livro .mus-aula .mu-h .meta{margin-left:auto;text-align:right;font-size:6.4pt;font-weight:700;letter-spacing:.08em;text-transform:uppercase;opacity:.9}\n.ig-livro .mus-aula .mu-b{padding:2.5mm 4mm 3mm}\n.ig-livro .mus-aula .mu-b>p{font-size:8.6pt;margin:1mm 0}\n.ig-livro .mus-aula .mu-f{color:var(--navy)}\n.ig-livro .mus-aula .gp,.ig-livro .mus-aula .vf{break-inside:avoid}\n.ig-livro .mu-pop{display:grid;grid-template-columns:22mm 1fr;gap:3.5mm;align-items:center;border-top:.3mm dashed var(--azul);margin-top:2.5mm;padding-top:2.5mm;break-inside:avoid}\n.ig-livro .mu-pop .qrph{width:20mm;height:20mm;border:.4mm dashed var(--azul);border-radius:1.5mm;display:flex;align-items:center;justify-content:center;text-align:center;font-size:5.8pt;color:var(--cinza);font-weight:700;letter-spacing:.06em;text-transform:uppercase;line-height:1.3}\n.ig-livro .mu-pop .at{font-weight:800;font-size:7pt;letter-spacing:.14em;text-transform:uppercase;color:var(--azul);margin-bottom:.6mm}\n.ig-livro .mu-pop p{font-size:8.4pt;margin:.4mm 0}\n.ig-livro .mus-aula.so-pop .mu-pop{border-top:none;margin-top:0;padding-top:0}\n.ig-livro .notas-seq{display:grid;grid-template-columns:repeat(4,1fr);gap:1.2mm;margin:2mm 0}\n.ig-livro .notas-seq div{border:.3mm solid var(--linha);border-radius:1.5mm;padding:1.2mm 2mm;font-size:8.2pt;font-weight:700;color:var(--navy);text-align:center;background:#F8F9FC}\n.ig-livro .notas-seq div span{display:block;font-size:6.4pt;font-weight:700;color:var(--azul);letter-spacing:.1em;text-transform:uppercase}\n.ig-livro .mapa{display:flex;flex-wrap:wrap;gap:1.2mm;margin:3mm 0 1mm}\n.ig-livro .mapa span{font-family:\"Bebas Neue\";font-size:12.5pt;letter-spacing:.02em;padding:1.2mm 2.6mm;border-radius:1.2mm;background:var(--navy);color:#fff}\n.ig-livro .mapa span.i{background:var(--azul)}\n.ig-livro .mapa span.p{background:var(--azul-10);color:var(--navy)}\n.ig-livro .formula.etapas span{font-size:12pt}\n.ig-livro .esc-grid{display:grid;grid-template-columns:1fr 1fr;gap:3mm 6mm;margin:3mm 0}\n.ig-livro .esc-grid>div{break-inside:avoid;border:.3mm solid var(--azul-20);border-radius:2mm;padding:2mm}\n.ig-livro .esc-grid .tec{margin:1mm 0}\n.ig-livro .esc-grid .esc-l{margin:1mm 0 0;font-size:9pt;color:var(--navy);text-align:center}\n.ig-livro .ded{border-radius:2.5mm;margin:4mm 0;break-inside:auto;border:.5mm solid var(--azul)}\n.ig-livro .ded-h{background:var(--azul);color:#fff;display:flex;align-items:center;gap:3mm;padding:2.4mm 4mm;border-radius:2mm 2mm 0 0;break-after:avoid}\n.ig-livro .ded-h .tag{font-family:\"Bebas Neue\";font-size:15pt;letter-spacing:.04em;line-height:1}\n.ig-livro .ded-h .t{font-weight:700;font-size:9pt;flex:1}\n.ig-livro .ded-h .meta{font-size:7pt;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#fff;opacity:.85}\n.ig-livro .ded-b{padding:3mm 4mm}\n.ig-livro .ded-b p{font-size:9pt}\n.ig-livro .ded-b figure{margin:2mm 0}\n.ig-livro .passos{display:grid;grid-template-columns:repeat(4,1fr);gap:1.5mm;margin:2mm 0}\n.ig-livro .passos div{background:var(--azul-10);border-radius:1.2mm;padding:1.6mm 2mm;font-size:8pt;line-height:1.35}\n.ig-livro .passos div b{display:block;font-family:\"Bebas Neue\";font-size:11pt;color:var(--navy);font-weight:400}\n.ig-livro .guia{margin:1.5mm 0 3mm;padding:1.8mm 2.2mm 1.5mm;border:.3mm solid var(--linha,#DCE3EE);border-radius:2mm;background:#FAFBFD;break-inside:avoid}\n.ig-livro .guia-h{font-size:6.6pt;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:var(--azul);margin-bottom:1.2mm}\n.ig-livro .guia-g{display:grid;gap:2.2mm 3mm}\n.ig-livro .guia-g.c1{grid-template-columns:1fr}\n.ig-livro .guia-g.c2{grid-template-columns:1fr 1fr}\n.ig-livro .guia-g.c3{grid-template-columns:repeat(3,1fr)}\n.ig-livro .guia-g.c4{grid-template-columns:repeat(4,1fr)}\n.ig-livro .guia-c .tec{margin:0}\n.ig-livro .guia-t{font-family:Montserrat;font-weight:800;font-size:8.5pt;color:var(--navy);margin-bottom:.6mm}\n.ig-livro .guia-n{font-size:7pt;color:var(--cinza);margin-top:1mm}\n.ig-livro .guia-m{display:flex;gap:2.5mm;align-items:flex-end}\n.ig-livro .guia-k{min-width:0}\n.ig-livro .guia-l{font-size:6.2pt;font-weight:800;letter-spacing:.12em;margin-bottom:.4mm}\n.ig-livro .guia-k.me .guia-l{color:var(--azul)}\n.ig-livro .guia-k.md .guia-l{color:var(--navy)}\n.ig-livro .guia-w{break-inside:avoid}\n.ig-livro .guia-g.c1 .guia-k .tec svg{max-height:24mm;width:auto;max-width:100%;display:block}\n.ig-livro .bt,.ig-livro .bt-sis{margin:2.5mm 0 3mm;break-inside:avoid}\n.ig-livro .bt-sis{break-inside:auto}\n.ig-livro .bt-sis .bt{margin:0 0 1.5mm}\n.ig-livro .kit{margin:2mm auto;break-inside:avoid}\n.ig-livro .kit.g{max-width:120mm}\n.ig-livro .kit.m{max-width:90mm}\n.ig-livro .kit.p{max-width:62mm}\n.ig-livro .q-ele{background:var(--azul-10);border-left:1.6mm solid var(--azul)}\n.ig-livro .q-ele .qt{color:var(--azul)}\n.ig-livro .q-casa{background:#F4F6FA;border-left:1.6mm solid var(--navy)}\n.ig-livro .q-casa .qt{color:var(--navy)}\n.ig-livro .rud{border-radius:2.5mm;margin:4mm 0;break-inside:avoid;overflow:hidden;border:.5mm solid var(--azul)}\n.ig-livro .rud-h{background:var(--azul);color:#fff;display:flex;align-items:center;gap:3mm;padding:2.4mm 4mm}\n.ig-livro .rud-h .tag{font-family:\"Bebas Neue\";font-size:15pt;letter-spacing:.04em;line-height:1}\n.ig-livro .rud-h .t{font-weight:700;font-size:9pt;flex:1}\n.ig-livro .rud-h .meta{font-size:7pt;font-weight:700;letter-spacing:.08em;text-transform:uppercase;opacity:.9}\n.ig-livro .rud-b{padding:3mm 4mm}\n.ig-livro .rud-b p{font-size:9pt}\n.ig-livro .legenda-grade{display:flex;gap:5mm;flex-wrap:wrap;font-size:7.6pt;color:var(--cinza);margin:1mm 0 3mm}\n.ig-livro .legenda-grade span{display:inline-flex;align-items:center;gap:1.4mm}\n.ig-livro .legenda-grade i{display:inline-block;width:3.2mm;height:3.2mm;border-radius:50%;background:var(--navy)}\n.ig-livro .legenda-grade i.g{background:var(--azul);width:2.2mm;height:2.2mm}\n.ig-livro .legenda-grade i.o{background:#fff;border:.45mm solid var(--navy)}\n.ig-livro .pegadas{display:grid;grid-template-columns:repeat(3,1fr);gap:3mm;margin:3mm 0}\n.ig-livro .pegadas div{border:.35mm solid var(--linha);border-top:1.2mm solid var(--navy);border-radius:2mm;padding:2.4mm;background:#fff;font-size:8pt;line-height:1.4}\n.ig-livro .pegadas div b{display:block;font-family:\"Bebas Neue\";font-size:15pt;line-height:1;color:var(--navy);margin-bottom:1mm}\n.ig-livro .mus-aula{break-inside:avoid}\n.ig-livro .mec,.ig-livro .rud{break-inside:avoid}\n.ig-livro .bt-com-kit{display:grid;grid-template-columns:1fr 40mm;gap:3mm;align-items:center;break-inside:avoid}\n.ig-livro .bt-com-kit .kit{margin:0;max-width:40mm}\n.ig-livro .bt-com-kit .kit-leg{font-size:6.6pt;color:var(--cinza);text-align:center;line-height:1.3;margin-top:1mm}\n.ig-livro .mus-aula.mfluxo{break-inside:auto}\n.ig-livro .mus-aula.mfluxo .mu-f{break-after:avoid}\n.ig-livro .mus-aula.mfluxo .mu-pop{break-inside:avoid}\n.ig-livro .bt-mista{display:flex;align-items:flex-start;gap:0;break-inside:avoid}\n.ig-livro .bt-mista>.bt{flex:none;margin:0}\n.ig-livro .cam{border:.5mm solid var(--navy);border-radius:2.5mm;margin:4mm 0;break-inside:avoid;overflow:hidden}\n.ig-livro .cam-h{background:var(--azul-10);color:var(--navy);padding:2mm 4mm;font-family:\"Bebas Neue\";font-size:14pt;letter-spacing:.04em;line-height:1.1}\n.ig-livro .cam-h small{font-family:Montserrat;font-size:7pt;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--azul);margin-left:2mm}\n.ig-livro .cam table{width:100%;border-collapse:collapse;font-size:8.2pt}\n.ig-livro .cam td{padding:1.3mm 4mm;border-top:.25mm solid var(--azul-20);vertical-align:top;line-height:1.45}\n.ig-livro .cam td:first-child{width:30mm;font-weight:700;color:var(--navy);white-space:nowrap}\n.ig-livro .tesp{border-radius:2.5mm;margin:4mm 0;break-inside:avoid;overflow:hidden;border:.5mm solid var(--navy)}\n.ig-livro .tesp-h{background:var(--navy);color:#fff;display:flex;align-items:center;gap:3mm;padding:2.4mm 4mm}\n.ig-livro .tesp-h .tag{font-family:\"Bebas Neue\";font-size:15pt;letter-spacing:.04em;line-height:1}\n.ig-livro .tesp-h .t{font-weight:700;font-size:9pt;flex:1}\n.ig-livro .tesp-h .meta{font-size:7pt;font-weight:700;letter-spacing:.08em;text-transform:uppercase;opacity:.9}\n.ig-livro .tesp-b{padding:3mm 4mm}\n.ig-livro .tesp-b p{font-size:9pt}\n@font-face{font-family:\"Noto Music\";src:url(aulas/lib/fonts/noto-music.woff2) format(\"woff2\")}";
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
      if(g.every(n=>['8','16','32'].includes(n.getDuration())&&!n.isRest())) beamsT.push(new F.Beam(g)); });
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
function keyW(k){ const n={C:0,Am:0,G:1,Em:1,F:1,Dm:1,D:2,Bm:2,Bb:2,Gm:2,A:3,'F#m':3,Eb:3,Cm:3,E:4,'C#m':4,Ab:4,Fm:4,B:5,Db:5,'F#':6,Gb:6}[k]||0; return n*10+8; }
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
    const ts=(el.dataset.compasso||el.dataset.grupo||'4/4').split('/').map(Number);
    const v1=new F.Voice({num_beats:ts[0],beat_value:ts[1]}).setMode(F.Voice.Mode.SOFT).addTickables(n1);
    const v2=new F.Voice({num_beats:ts[0],beat_value:ts[1]}).setMode(F.Voice.Mode.SOFT).addTickables(n2);
    const b1=F.Beam.generateBeams(n1,{groups:grupos(el.dataset.compasso||el.dataset.grupo)}), b2=F.Beam.generateBeams(n2,{groups:grupos(el.dataset.compasso||el.dataset.grupo)});
    new F.Formatter().joinVoices([v1]).joinVoices([v2]).format([v1,v2], s1.getNoteEndX()-s1.getNoteStartX()-10);
    v1.draw(ctx,s1); v2.draw(ctx,s2); b1.concat(b2).forEach(b=>b.setContext(ctx).draw());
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
/* IGL · Bateria · componentes vetoriais
   .bt   pauta de percussão (VexFlow) + Grade IGL de contagem logo abaixo, alinhadas passo a passo.
         Uma linha por peça, um caractere por passo, compassos separados por |
           data-cr ataque · data-cd condução · data-ch chimbal · data-t1 tom 1 · data-t2 tom 2
           data-cx caixa · data-sd surdo · data-bb bumbo · data-pc pé de chimbal
         caracteres: . vazio · x toque · > acento · g fantasma · o chimbal aberto · f flam · d drag
         data-div="2" passos por tempo (1 semínimas, 2 colcheias, 4 semicolcheias) · data-compasso="4/4"
         data-mao="DEDE.... | ..." manulação por passo · data-max="1" duração máxima da nota em tempos
         data-guia="q q h | ..." ritmo da melodia numa linha acima · data-secoes="Intro | . | Verso"
         data-nomes="Bumbo . Caixa ." rótulo sob a pauta por passo · data-por-linha · data-final · data-repete
         data-grade="0" sem grade (raro) · data-largura
   .kit  mapa do kit visto de cima · data-destaque="cx bb ch" (peças em azul-marinho) · data-numeros="1"
*/
(function(){
const NAVY='#252756', AZUL='#6E86AF', PRETO='#1F2020', CINZA='#5B5F6B', LINHA='#9AA6BE', CLARO='#EEF1F7', CLARO2='#DCE3EF';
const VF=()=>Vex.Flow;
const PECAS=[ // ordem da pauta (de cima para baixo) e da grade
  ['cb','Cowbell','b/5/t2',1],['cr','Ataque','a/5/x2',1],['cd','Condução','f/5/x2',1],['ch','Chimbal','g/5/x2',1],['t1','Tom 1','e/5',1],['t2','Tom 2','d/5',1],
  ['cx','Caixa','c/5',1],['sd','Surdo','a/4',1],['bb','Bumbo','f/4',-1],['pc','Pé chimbal','d/4/x2',-1]];
const LEG={1:[1],2:[2],3:[3],4:[4],6:[6],8:[8],12:[12],16:[16]};
const SVGNS='http://www.w3.org/2000/svg';
function el(tag,a,txt){ const e=document.createElementNS(SVGNS,tag); for(const k in a) e.setAttribute(k,a[k]); if(txt!=null) e.textContent=txt; return e; }
function txt(svg,x,y,t,o={}){ svg.appendChild(el('text',{x,y,'text-anchor':o.anc||'middle','font-family':o.f||'Montserrat','font-size':o.sz||9,'font-weight':o.w||700,fill:o.c||NAVY,...(o.st?{'font-style':o.st}:{})},t)); }
const comp=s=>(s||'').split('|').map(x=>x.replace(/\s+/g,''));

// durações legais em passos, para div passos por tempo
function legais(div){ const q=div; const L=[[q/8,'32',0],[q*3/8,'16',1],[q/4,'16',0],[q/2,'8',0],[q*3/4,'8',1],[q,'q',0],[q*1.5,'q',1],[q*2,'h',0],[q*3,'h',1],[q*4,'w',0]];
  return L.filter(([n])=>Number.isInteger(n)&&n>=1).sort((a,b)=>b[0]-a[0]); }
let COMP=false; // compasso composto (6/8, 12/8): cada passo = colcheia, grupos de 3
function partir3(s,L,cap){ // div=3: tercinas (simples) ou colcheias do composto. devolve [[passos,dur,dots,inicio,tercina]]
  const out=[]; let pos=s, rest=L, first=true;
  const inteiro=COMP?{12:['w',1],9:['h',1],6:['h',1],3:['q',1]}:{12:['w',0],9:['h',1],6:['h',0],3:['q',0]};
  while(rest>0){ let n;
    if(pos%3===0&&rest>=3){ n=[12,9,6,3].find(k=>k<=rest&&(!first||k<=cap*3)&&(k<6||(k===6?(pos/3)%2===0:pos===0))&&!(COMP&&k===9)); }
    if(n){ const [du,dt]=inteiro[n]; out.push([n,du,dt,pos,false]); }
    else { n=Math.min(rest,3-pos%3); out.push([n,n===2?'q':'8',0,pos,!COMP]); }
    pos+=n; rest-=n; first=false; }
  return out;
}
function partir6(s,L,cap){ // div=6: sextinas. passo = semicolcheia de sextina; 2 passos = colcheia de tercina
  const out=[]; let pos=s, rest=L, first=true;
  while(rest>0){ let n=null;
    if(pos%6===0){ n=[24,12,6].find(k=>k<=rest&&(!first||k<=cap*6)&&(k===6||(k===12?(pos/6)%2===0:pos===0))); if(n){ out.push([n,{6:'q',12:'h',24:'w'}[n],0,pos,false]); pos+=n; rest-=n; first=false; continue; } }
    if(pos%2===0&&rest>=2&&(6-pos%6)>=2) n=2; else n=1;
    out.push([n,n===2?'8':'16',0,pos,true]); pos+=n; rest-=n; first=false; }
  return out;
}
function partir(s,L,div,cap,beats,semPonto){ // devolve [[passos,dur,dots,inicio]]
  if(div===3) return partir3(s,L,cap);
  if(div===6) return partir6(s,L,cap);
  const out=[], lg=legais(div); let pos=s, rest=L, first=true;
  while(rest>0){ const noIni=pos%div===0; const limite=noIni?rest:Math.min(rest,div-pos%div);
    let pick=lg.find(([n,,dt])=>!(semPonto&&dt)&&n<=limite && (first?n<=cap*div:true) && (noIni||n<=div-pos%div) && !(dt&&!noIni) && !(n>div&&((pos/div)%(n/div>=2?2:1)!==0)&&beats!==3));
    if(!pick) pick=lg[lg.length-1];
    out.push([pick[0],pick[1],pick[2],pos]); pos+=pick[0]; rest-=pick[0]; first=false; }
  return out;
}

function sistemas(elm){
  const d=elm.dataset; const compsN=Math.max(...PECAS.map(([k])=>d[k]?comp(d[k]).length:0), d.guia?d.guia.split('|').length:0);
  const div=+(d.div||2); const _cb=+((d.compasso||'4/4').split('/')[0]); const def=(div>=4&&_cb>2)?1:(div>=2?2:4); const max=div>=2?Math.min(+(d.porLinha||def),2):+(d.porLinha||def);
  if(compsN<=max) return [elm];
  const frag=document.createElement('div'); frag.className='bt-sis'; const out=[];
  for(let i=0;i<compsN;i+=max){ const n=document.createElement('div'); n.className='bt'; Object.assign(n.dataset,d); delete n.dataset.porLinha;
    [...PECAS.map(p=>p[0]),'mao','pes','guia','secoes','nomes','clave'].forEach(k=>{ if(d[k]) n.dataset[k]=d[k].split('|').slice(i,i+max).join('|'); });
    if(i>0){ n.dataset.cont='1'; }
    if(i+max<compsN){ delete n.dataset.final; delete n.dataset.repete; }
    if(i>0) delete n.dataset.repeteIni;
    n.dataset.compIni=String(i);
    frag.appendChild(n); out.push(n); }
  elm.replaceWith(frag); return out;
}

let uid=0;
function bt(elm){
  const F=VF(), d=elm.dataset, W=+(d.largura||(elm.closest('.bt-com-kit')?580:680)), div=+(d.div||2);
  const [beats,bv]=(d.compasso||'4/4').split('/').map(Number);
  const IMP8=bv===8&&(![6,9,12].includes(beats)||(!!d.grupos&&d.grupos.split('+').some(g=>g==='2'))); // 5/8, 7/8...: passo = colcheia (div=1) ou semicolcheia (div=2)
  COMP=bv===8&&!IMP8; const sub=IMP8?+(d.div||1):1; const dv=IMP8?2*sub:div; // dv = passos por semínima (para partir)
  const steps=COMP?beats:(IMP8?beats*sub:beats*div);
  const bU=IMP8?sub:div; // passos por unidade de contagem
  const GR=d.grupos?d.grupos.split('+').map(Number):(IMP8?(beats===7?[2,2,3]:beats===5?[3,2]:[beats]):null); // grupos em unidades
  const gIni=[]; if(GR){ let a=0; GR.forEach(g=>{ gIni.push(a*bU); a+=g; }); }
  const usadas=PECAS.filter(([k])=>d[k]);
  const nComp=Math.max(...usadas.map(([k])=>comp(d[k]).length), d.guia?d.guia.split('|').length:1);
  const cap=+(d.max||1);
  const temGuia=!!d.guia, temSec=!!d.secoes, temNomes=!!d.nomes, grade=d.grade!=='0';
  const temMao=!!d.mao;
  // alturas
  const TER=(div===3||div===6)&&!COMP&&!IMP8; const ALTO=['cb','cr','cd','ch'].some(k=>d[k]&&/[^.|\s-]/.test(d[k])); const ySec=(temSec?14:0)+(TER?(ALTO?30:12):0), yG=ySec+(temGuia?22:0), hG=temGuia?40:0;
  const y0=yG+hG+(temGuia?0:6);       // topo da pauta (stave y)
  const yLinha1=y0+30;                  // 1ª linha da pauta aprox. (space_above 3)
  const yFimPauta=y0+30+40;
  const yNomes=yFimPauta+(usadas.some(p=>p[3]<0)?46:30);
  const rowH=15, cabH=14;
  const temFale=d.fale==='1'||(d.fale!=='0'&&usadas.length>=2);
  const linhas=[...(d.clave?['clave']:[]),...usadas.map(p=>p[0])]; if(temMao) linhas.push('mao'); if(d.pes) linhas.push('pes'); if(temFale) linhas.push('fale');
  const temPes=usadas.some(p=>p[3]<0);
  const gTop=(temNomes?yNomes+8:yFimPauta+(temPes?34:20))+(TER&&temPes?12:0);
  const H=grade?gTop+cabH+linhas.length*rowH+4:(temNomes?yNomes+8:yFimPauta+24);
  const id='bt'+(uid++); elm.innerHTML=`<div id="${id}"></div>`;
  const r=new F.Renderer(document.getElementById(id),F.Renderer.Backends.SVG); r.resize(W,H);
  const ctx=r.getContext(); const svg=ctx.svg;
  const ESQ=d.semrot?30:(d.cont?84:92); // espaço inicial (clave/fórmula + rótulos da grade)
  const util=W-ESQ-2, wComp=util/nComp, colW=(wComp-10)/steps;
  const xCol=(m,s)=>ESQ+m*wComp+6+(s+.5)*colW; // centro da coluna
  // ----- grade (desenhada primeiro, fica atrás) -----
  if(grade){
    const gy=gTop, gh=cabH+linhas.length*rowH;
    for(let m=0;m<nComp;m++){ const x0=ESQ+m*wComp+6;
      if(GR){ let a=0; GR.forEach((g,gi)=>{ if(gi%2===0) svg.appendChild(el('rect',{x:x0+a*bU*colW,y:gy+cabH,width:g*bU*colW,height:linhas.length*rowH,fill:CLARO})); a+=g; }); }
      else for(let b=0;b<steps/div;b++) if(b%2===0) svg.appendChild(el('rect',{x:x0+b*div*colW,y:gy+cabH,width:div*colW,height:linhas.length*rowH,fill:CLARO}));
      for(let s=0;s<=steps;s++){ const x=x0+s*colW; const forte=s%bU===0; if(GR&&gIni.includes(s)&&s>0) svg.appendChild(el('line',{x1:x,y1:gy+cabH-3,x2:x,y2:gy+gh,stroke:AZUL,'stroke-width':1.6}));
        svg.appendChild(el('line',{x1:x,y1:gy+cabH,x2:x,y2:gy+gh,stroke:forte?LINHA:CLARO2,'stroke-width':forte?.9:.6})); }
      // contagem
      for(let s=0;s<steps;s++){ const sub=s%bU, bnum=Math.floor(s/bU)+1; let t, c=NAVY, w=800;
        if(IMP8){ if(sub===0){ t=String(bnum); if(!gIni.includes(s)){c=AZUL;w=700;} } else {t='e';c=AZUL;w=700;} }
        else if(sub===0) t=String(bnum); else if(div===2) {t='e';c=AZUL;w=700;} else if(div===4){t=['','e','&','a'][sub];c=AZUL;w=700;} else if(div===3){t=['','e','a'][sub];c=AZUL;w=700;}
        else if(div===6){t=['','la','li','e','la','li'][sub];c=AZUL;w=700;} else if(div===8){t=['','','e','','&','','a',''][sub]||'·';c=AZUL;w=700;}
        txt(svg,x0+(s+.5)*colW,gy+10,t,{c,w,sz:9.5}); }
    }
    linhas.forEach((k,i)=>{ const y=gy+cabH+i*rowH; svg.appendChild(el('line',{x1:d.semrot?ESQ+6:6,y1:y,x2:ESQ+nComp*wComp-4,y2:y,stroke:LINHA,'stroke-width':.6}));
      const nome=k==='mao'?'Mão':(k==='pes'?'Pés':(k==='fale'?'Fale':(k==='clave'?'Clave':PECAS.find(p=>p[0]===k)[1]))); const cy=y+rowH/2;
      if(!d.semrot){ icone(svg,k,13,cy);
      txt(svg,24,cy+3.2,nome,{anc:'start',sz:k==='pc'?7.2:8.4,w:700,c:(k==='mao'||k==='pes'||k==='fale'||k==='clave')?AZUL:NAVY}); } });
    svg.appendChild(el('line',{x1:d.semrot?ESQ+6:6,y1:gy+gh,x2:ESQ+nComp*wComp-4,y2:gy+gh,stroke:LINHA,'stroke-width':.6}));
    for(let m=0;m<=nComp;m++){ const x=m===nComp?ESQ+nComp*wComp-4:ESQ+m*wComp+6; svg.appendChild(el('line',{x1:x,y1:gy+cabH-2,x2:x,y2:gy+gh,stroke:NAVY,'stroke-width':1.3})); }
    // células
    linhas.forEach((k,i)=>{ const cy=gy+cabH+i*rowH+rowH/2;
      if(k==='fale'){ for(let m=0;m<nComp;m++) for(let s=0;s<steps;s++){ const at=q=>{ const c=(comp(d[q]||'')[m]||'')[s]; return c&&c!=='.'&&c!=='-'; };
          const gh=(comp(d.cx||'')[m]||'')[s]==='g'; let t=null, forte=true; if(at('cx')&&at('bb')&&!gh) t='TUM-PÁ'; else if(at('cx')&&gh&&!at('bb')) {t='pá';forte=false;} else if(at('cx')) t='PÁ'; else if(at('bb')) t='TUM'; else if(at('t1')||at('t2')||at('sd')) t='TOM'; else if(at('cr')) t='CRASH'; else if(at('cb')) {t='tin';forte=false;} else if(at('ch')||at('cd')) {t='tsi';forte=false;} else if(at('pc')) {t='tch';forte=false;}
          if(t==='TUM-PÁ'&&colW<40){ txt(svg,xCol(m,s),cy-0.6,'TUM',{c:NAVY,w:800,sz:6.2}); txt(svg,xCol(m,s),cy+6,'PÁ',{c:NAVY,w:800,sz:6.2}); }
          else if(t) txt(svg,xCol(m,s),cy+3.2,t,{c:forte?NAVY:AZUL,w:forte?800:600,sz:Math.min(t.length>4?7.4:(forte?9:8.4),colW/(t.length*.72))}); } return; }
      if(k==='clave'){ comp(d.clave).forEach((ms,m)=>[...ms].forEach((ch,s)=>{ if(s<steps&&ch!=='.'&&ch!=='-'){ const cx=xCol(m,s), r=Math.min(5,colW*.34); svg.appendChild(el('path',{d:`M${cx} ${cy-r} L${cx+r} ${cy} L${cx} ${cy+r} L${cx-r} ${cy} Z`,fill:AZUL})); } })); return; }
      if(k==='pes'){ comp(d.pes).forEach((ms,m)=>[...ms].forEach((ch,s)=>{ if(ch!=='.'&&ch!=='-') txt(svg,xCol(m,s),cy+3.4,ch,{c:NAVY,w:800,sz:9.5}); })); return; }
      if(k==='mao'){ comp(d.mao).forEach((ms,m)=>[...ms].forEach((ch,s)=>{ if(ch!=='.'&&ch!=='-') txt(svg,xCol(m,s),cy+3.4,ch,{c:AZUL,w:800,sz:9.5,st:'italic'}); })); return; }
      comp(d[k]).forEach((ms,m)=>[...ms].forEach((ch,s)=>{ if(s>=steps) return; const cx=xCol(m,s), R=Math.min(5.2,colW*.36);
        if(ch==='x'||ch==='f'||ch==='d'){ svg.appendChild(el('circle',{cx,cy,r:R,fill:NAVY})); }
        if(ch==='>'){ svg.appendChild(el('circle',{cx,cy,r:R+.6,fill:NAVY})); svg.appendChild(el('path',{d:`M${cx-2} ${cy-2.4} L${cx+2.2} ${cy} L${cx-2} ${cy+2.4}`,stroke:'#fff','stroke-width':1.4,fill:'none'})); }
        if(ch==='g'){ svg.appendChild(el('circle',{cx,cy,r:R*.62,fill:AZUL})); }
        if(ch==='o'){ svg.appendChild(el('circle',{cx,cy,r:R-.5,fill:'#fff',stroke:NAVY,'stroke-width':1.5})); }
        if(ch==='f') svg.appendChild(el('circle',{cx:cx-R-2.2,cy:cy-1.5,r:1.9,fill:AZUL}));
        if(ch==='d'){ svg.appendChild(el('circle',{cx:cx-R-2.2,cy:cy-1.8,r:1.7,fill:AZUL})); svg.appendChild(el('circle',{cx:cx-R-6,cy:cy-1.8,r:1.7,fill:AZUL})); }
      })); });
  }
  // ----- pauta -----
  const todasNotas=[];
  for(let m=0;m<nComp;m++){
    const x=m===0?1:ESQ+m*wComp+6-6, w=m===0?ESQ+wComp-1:wComp;
    const st=new F.Stave(x,y0,w,{space_above_staff_ln:3});
    if(m===0){ if(d.semrot) st.addTimeSignature(d.compasso||'4/4'); else { st.addClef('percussion'); if(!d.cont) st.addTimeSignature(d.compasso||'4/4'); } }
    if(m===nComp-1&&d.final) st.setEndBarType(F.Barline.type.END);
    if(m===nComp-1&&d.repete) st.setEndBarType(F.Barline.type.REPEAT_END);
    if(m===0&&d.repeteIni) st.setBegBarType(F.Barline.type.REPEAT_BEGIN);
    st.setStyle({strokeStyle:PRETO,fillStyle:PRETO});
    st.setContext(ctx).draw();
    st.setNoteStartX(ESQ+m*wComp+6);
    // vozes
    const vozes=[]; const tuplets=[];
    const duas=usadas.some(p=>p[3]>0)&&usadas.some(p=>p[3]<0); const rk=dir=>duas?(dir>0?'e/5':'d/4'):'b/4';
    [1,-1].forEach(dir=>{
      const pecas=usadas.filter(p=>p[3]===dir); if(!pecas.length) return;
      const ev=[]; for(let s=0;s<steps;s++){ const ks=[]; pecas.forEach(([k,,key])=>{ const ch=(comp(d[k])[m]||'')[s]; if(ch&&ch!=='.'&&ch!=='-') ks.push([k,key,ch]); }); if(ks.length) ev.push([s,ks]); }
      const notas=[];
      const pausa=(s,L)=>partir(s,L,dv,99,beats,true).forEach(([n,du,dt,p,tp])=>{ const nt=new F.StaveNote({keys:[rk(dir)],duration:du+'r',dots:dt,stem_direction:dir,clef:'percussion'}); if(dt) F.Dot.buildAndAttach([nt],{all:true}); nt.__s=p; nt.__n=(typeof n==='number'?n:0); nt.__tup=tp; nt.setStyle({fillStyle:PRETO,strokeStyle:PRETO}); notas.push(nt); });
      if(!ev.length){ if(dir===-1) return; pausa(0,steps); }
      else {
        if(ev[0][0]>0) pausa(0,ev[0][0]);
        ev.forEach(([s,ks],i)=>{ const prox=i+1<ev.length?ev[i+1][0]:steps; const L=prox-s; const p0=partir(s,L,dv,cap,beats); const ps=p0.length>1?[p0[0],...partir(s+p0[0][0],L-p0[0][0],dv,99,beats,true)]:p0;
          ps.forEach(([n,du,dt,p,tp],j)=>{
            if(j===0){ const keys=ks.map(q=>q[1]); const nt=new F.StaveNote({keys,duration:du,dots:dt,stem_direction:dir,clef:'percussion'});
              if(dt) F.Dot.buildAndAttach([nt],{all:true});
              ks.forEach(([k,,ch],ki)=>{
                if(ch==='>') nt.addModifier(new F.Articulation('a>').setPosition(dir>0?3:4),ki);
                if(ch==='o') nt.addModifier(new F.Annotation('o').setFont('Montserrat',9,'bold').setVerticalJustification(F.Annotation.VerticalJustify.TOP),ki);
                if(ch==='g'&&F.Parenthesis) F.Parenthesis.buildAndAttach([nt]);
                if(ch==='f'||ch==='d'){ const gs=(ch==='f'?[1]:[1,2]).map(()=>new F.GraceNote({keys:[ks[ki][1]],duration:ch==='f'?'8':'16',slash:ch==='f',stem_direction:1}));
                  const gg=new F.GraceNoteGroup(gs,ch==='d'); if(ch==='d') gg.beamNotes(); nt.addModifier(gg,0); }
              });
              nt.setStyle({fillStyle:PRETO,strokeStyle:PRETO}); nt.setLedgerLineStyle({strokeStyle:PRETO,lineWidth:1.1}); nt.__s=p; nt.__n=n; nt.__tup=tp; notas.push(nt);
            } else { const nt=new F.StaveNote({keys:[rk(dir)],duration:du+'r',dots:dt,stem_direction:dir,clef:'percussion'}); if(dt) F.Dot.buildAndAttach([nt],{all:true}); nt.__s=p; nt.__n=(typeof n==='number'?n:0); nt.__tup=tp; nt.setStyle({fillStyle:PRETO,strokeStyle:PRETO}); notas.push(nt); }
          }); });
      }
      // posição vertical das pausas quando há duas vozes
      if(div===3&&!COMP){ const g={}; notas.forEach(n=>{ if(n.__tup){ const b=Math.floor(n.__s/3); (g[b]=g[b]||[]).push(n); } }); Object.values(g).forEach(gr=>tuplets.push(new F.Tuplet(gr,{num_notes:3,notes_occupied:2,location:dir>0?1:-1}))); }
      if(div===6){ const g={}; notas.forEach(n=>{ if(n.__tup){ const b=Math.floor(n.__s/6); (g[b]=g[b]||[]).push(n); } }); Object.values(g).forEach(gr=>{ const tres=gr.every(n=>n.__n===2); tuplets.push(new F.Tuplet(gr,tres?{num_notes:3,notes_occupied:2,location:dir>0?1:-1}:{num_notes:6,notes_occupied:4,ratioed:false,location:dir>0?1:-1})); }); }
      const v=new F.Voice({num_beats:beats,beat_value:bv}).setMode(F.Voice.Mode.SOFT); v.addTickables(notas); vozes.push([v,notas,dir]);
    });
    if(!vozes.length){ const notas=[]; partir(0,steps,dv,99,beats,true).forEach(([n,du,dt,p])=>{ const nt=new F.StaveNote({keys:['b/4'],duration:du+'r',dots:dt,clef:'percussion'}); if(dt) F.Dot.buildAndAttach([nt],{all:true}); nt.__s=p; nt.setStyle({fillStyle:PRETO,strokeStyle:PRETO}); notas.push(nt); }); const v=new F.Voice({num_beats:beats,beat_value:bv}).setMode(F.Voice.Mode.SOFT); v.addTickables(notas); vozes.push([v,notas,1]); }
    if(vozes.length===2){ vozes.forEach(([,ns,dir])=>ns.forEach(n=>{ if(n.isRest()){ n.keyProps&&n.keyProps.forEach(kp=>{ kp.line=dir>0?5:-.5; }); } })); }
    const fmt=new F.Formatter(); vozes.forEach(([v])=>fmt.joinVoices([v]));
    fmt.format(vozes.map(v=>v[0]),wComp-14);
    vozes.forEach(([,ns])=>ns.forEach(n=>{ const tc=n.getTickContext(); tc.setX((n.__s+.5)*colW-5.6); if(n.setXShift) n.setXShift(0); }));
    const beams=[]; vozes.forEach(([,ns,dir])=>{ beams.push(...F.Beam.generateBeams(ns,{groups:IMP8?GR.map(g=>new F.Fraction(g,8)):(d.grupos&&bv===4?GR.map(g=>new F.Fraction(g,4)):[new F.Fraction(1,bv===8?8:4)].map(f=>bv===8?new F.Fraction(3,8):f)),stem_direction:dir,beam_rests:false})); });
    vozes.forEach(([v])=>v.draw(ctx,st)); beams.forEach(b=>b.setContext(ctx).draw()); tuplets.forEach(t=>t.setContext(ctx).draw());
    vozes.forEach(([,ns])=>todasNotas.push(...ns));
    // guia da melodia
    if(temGuia){ const gs=(d.guia.split('|')[m]||'').trim().split(/\s+/).filter(Boolean);
      const g=new F.Stave(ESQ+m*wComp, yG, wComp,{num_lines:1,space_above_staff_ln:1.6}); g.setStyle({strokeStyle:AZUL,fillStyle:AZUL}); if(m===nComp-1&&(d.final||d.repete)) g.setEndBarType(F.Barline.type.SINGLE);
      g.setContext(ctx).draw(); g.setNoteStartX(ESQ+m*wComp+6);
      if(m===0){ txt(svg,ESQ-6,yG+19,d.guiaRotulo||'Melodia',{anc:'end',sz:8,c:AZUL,w:800}); }
      let pos=0; const gn=gs.map(tk=>{ const rest=/r/.test(tk), dots=(tk.match(/\./g)||[]).length, du=tk.replace(/[r.]/g,'');
        const n=new F.StaveNote({keys:[rest?'f/5':'f/5'],duration:du+(rest?'r':''),dots,stem_direction:1,clef:'percussion'}); if(dots) F.Dot.buildAndAttach([n],{all:true});
        n.setStyle({fillStyle:AZUL,strokeStyle:AZUL}); n.__s=pos*(COMP?2:div); const val={w:4,h:2,q:1,'8':.5,'16':.25}[du]; pos+=val*(dots?1.5:1); return n; });
      if(gn.length){ const vg=new F.Voice({num_beats:beats,beat_value:bv}).setMode(F.Voice.Mode.SOFT); vg.addTickables(gn);
        new F.Formatter().joinVoices([vg]).format([vg],wComp-14); gn.forEach(n=>n.getTickContext().setX((n.__s+.5)*colW-5.6));
        const bg=F.Beam.generateBeams(gn,{groups:[new F.Fraction(1,4)],stem_direction:1}); vg.draw(ctx,g); bg.forEach(b=>b.setContext(ctx).draw());
        svg.querySelectorAll('.vf-stavenote').forEach(()=>{}); }
    }
    if(temSec){ const sc=(d.secoes.split('|')[m]||'').trim(); if(sc&&sc!=='.') txt(svg,ESQ+m*wComp+8,9,sc.replace(/_/g,' '),{anc:'start',sz:8.5,w:800,c:NAVY}); const lt=svg.lastChild; lt.setAttribute('stroke','#fff'); lt.setAttribute('stroke-width','3.2'); lt.setAttribute('paint-order','stroke'); lt.setAttribute('stroke-linejoin','round'); }
    if(temNomes){ const ns=(d.nomes.split('|')[m]||'').trim().split(/\s+/); ns.forEach((t,s)=>{ if(t&&t!=='.') txt(svg,xCol(m,s),yNomes,t.replace(/_/g,' '),{sz:8.6,w:700,c:NAVY}); }); }
  }
  if(!d.cont){}
  const s=elm.querySelector('svg'); s.setAttribute('viewBox',`0 0 ${W} ${H}`); s.removeAttribute('width'); s.removeAttribute('height'); s.style.width='100%'; s.style.height='auto';
}

function icone(svg,k,x,y){
  if(k==='cb'){ svg.appendChild(el('path',{d:`M${x-3} ${y-5} L${x+3} ${y-5} L${x+5.5} ${y+5} L${x-5.5} ${y+5} Z`,fill:'#fff',stroke:NAVY,'stroke-width':1.3})); return; }
  if(k==='clave'){ svg.appendChild(el('line',{x1:x-6,y1:y+3,x2:x+6,y2:y-1,stroke:AZUL,'stroke-width':2.4,'stroke-linecap':'round'})); svg.appendChild(el('line',{x1:x-4,y1:y-5,x2:x+5,y2:y+5,stroke:AZUL,'stroke-width':2.4,'stroke-linecap':'round'})); return; }
  if(['cr','cd','ch'].includes(k)){ svg.appendChild(el('ellipse',{cx:x,cy:y,rx:7,ry:3.4,fill:CLARO2,stroke:AZUL,'stroke-width':1})); svg.appendChild(el('circle',{cx:x,cy:y,r:1.2,fill:NAVY})); if(k==='ch') svg.appendChild(el('ellipse',{cx:x,cy:y-2.2,rx:7,ry:2.6,fill:'none',stroke:AZUL,'stroke-width':.9})); }
  else if(['cx','t1','t2','sd'].includes(k)){ const r=k==='sd'?5.6:(k==='cx'?5.2:4.6); svg.appendChild(el('circle',{cx:x,cy:y,r,fill:'#fff',stroke:NAVY,'stroke-width':1.6})); }
  else if(k==='bb'){ svg.appendChild(el('circle',{cx:x,cy:y,r:6,fill:NAVY})); svg.appendChild(el('circle',{cx:x,cy:y,r:2.4,fill:'#fff'})); }
  else if(k==='pc'){ svg.appendChild(el('rect',{x:x-3.2,y:y-5.5,width:6.4,height:11,rx:1.6,fill:'#fff',stroke:NAVY,'stroke-width':1.3})); }
  else if(k==='mao'){ svg.appendChild(el('path',{d:`M${x-4} ${y+5} L${x-4} ${y-1} L${x-2} ${y-5} L${x} ${y-1} L${x+1.5} ${y-5} L${x+3} ${y-1} L${x+4.5} ${y-3} L${x+4.5} ${y+5} Z`,fill:'none',stroke:AZUL,'stroke-width':1.1})); }
  else if(k==='pes'){ svg.appendChild(el('path',{d:`M${x-5} ${y+5} c-1 -4 0 -9 2 -10 c2 0 2 4 1 10 z M${x+1} ${y+5} c-1 -4 0 -9 2 -10 c2 0 2 4 1 10 z`,fill:NAVY})); }
  else if(k==='fale'){ svg.appendChild(el('path',{d:`M${x-6} ${y-4} h11 a1.5 1.5 0 0 1 1.5 1.5 v5 a1.5 1.5 0 0 1 -1.5 1.5 h-6 l-3 3 v-3 h-2 a1.5 1.5 0 0 1 -1.5 -1.5 v-5 a1.5 1.5 0 0 1 1.5 -1.5z`,fill:'none',stroke:AZUL,'stroke-width':1.1})); }
}
/* ---------- mapa do kit (vista de cima) ---------- */
function kit(elm){
  const d=elm.dataset, dest=(d.destaque||'').split(/\s+/), num=d.numeros==='1';
  const P=[ // id, nome, cx, cy, r, tipo
    ['cr','Prato de ataque',70,62,38,'p'],['ch','Chimbal',44,150,28,'p'],['t1','Tom 1',150,92,26,'t'],['t2','Tom 2',222,92,28,'t'],
    ['cd','Prato de condução',306,78,42,'p'],['cx','Caixa',112,186,30,'t'],['sd','Surdo',286,186,36,'t'],['bb','Bumbo',196,160,42,'b'],['pc','Pedal do chimbal',60,232,0,'pe']];
  let g='';
  const on=k=>dest.includes(k)||dest.includes('todos');
  P.forEach(([k,n,cx,cy,r,t],i)=>{
    if(t==='b'){ g+=`<rect x="${cx-r}" y="${cy-24}" width="${2*r}" height="74" rx="10" fill="${on(k)?NAVY:'#fff'}" stroke="${NAVY}" stroke-width="2"/>`; }
    else if(t==='pe'){ g+=`<rect x="${cx-10}" y="${cy-16}" width="20" height="34" rx="5" fill="${on(k)?NAVY:'#fff'}" stroke="${NAVY}" stroke-width="1.6"/>`; }
    else { g+=`<circle cx="${cx}" cy="${cy}" r="${r}" fill="${t==='p'?(on(k)?AZUL:CLARO):(on(k)?NAVY:'#fff')}" stroke="${t==='p'?AZUL:NAVY}" stroke-width="${t==='p'?1.6:2.2}"/>`;
      if(t==='p'&&d.mini!=='1') g+=`<circle cx="${cx}" cy="${cy}" r="4" fill="${NAVY}"/>`; }
  });
  // pedal do bumbo e banco
  g+=`<rect x="${d.duplo?204:176}" y="204" width="20" height="34" rx="5" fill="${on('bb')?NAVY:'#fff'}" stroke="${NAVY}" stroke-width="1.6"/>`;
  if(d.duplo){ g+=`<line x1="160" y1="214" x2="204" y2="214" stroke="${NAVY}" stroke-width="3"/><rect x="140" y="204" width="20" height="34" rx="5" fill="${on('bb')?NAVY:'#fff'}" stroke="${NAVY}" stroke-width="1.6"/>`; }
  g+=`<circle cx="150" cy="298" r="26" fill="#fff" stroke="${LINHA}" stroke-width="1.6" stroke-dasharray="4 3"/><text x="150" y="302" text-anchor="middle" font-family="Montserrat" font-size="10" font-weight="700" fill="${CINZA}">banco</text>`;
  P.forEach(([k,n,cx,cy,r,t],i)=>{ const lx=cx, ly=t==='b'?cy+8:(t==='pe'?cy+32:cy+(t==='p'?r+14:4)); const cor=(t!=='p'&&on(k)&&t!=='pe')||(t==='b'&&on(k))?'#fff':NAVY;
    const lab=num?String(i+1):n; const yl=t==='pe'?cy+34:ly;
    g+=`<text x="${lx}" y="${yl}" text-anchor="middle" font-family="Montserrat" font-size="${num?13:10}" font-weight="800" fill="${t==='pe'?NAVY:cor}">${t==='p'&&!num?'':lab}</text>`;
    if(t==='p'&&!num) g+=`<text x="${lx}" y="${cy+r+13}" text-anchor="middle" font-family="Montserrat" font-size="10" font-weight="800" fill="${NAVY}">${n}</text>`; });
  g+=`<text x="186" y="252" text-anchor="middle" font-family="Montserrat" font-size="9" font-weight="700" fill="${NAVY}">pedal do bumbo</text>`;
  if(d.mini==='1'){ g=g.replace(/<text[^>]*>[^<]*<\/text>/g,'');
    const AB={cr:'AT',cd:'CD',ch:'CH',t1:'T1',t2:'T2',cx:'CX',sd:'SD',bb:'BB',pc:'PC'};
    P.forEach(([k,n,cx,cy,r,t])=>{ const o=on(k); const cor=(t==='p')?NAVY:(o?'#fff':NAVY); const yy=t==='pe'?cy+7:(t==='b'?cy+20:cy+8);
      g+=`<text x="${cx}" y="${yy}" text-anchor="middle" font-family="Montserrat" font-size="22" font-weight="800" fill="${cor}" opacity="${o?1:.45}">${AB[k]}</text>`; }); }
  elm.innerHTML=`<svg viewBox="0 0 370 330" style="width:100%;height:auto;display:block">${g}</svg>`;
}

window.BT={render(){
  const lista=[]; document.querySelectorAll('.bt').forEach(e=>lista.push(...sistemas(e)));
  document.querySelectorAll('.bt-com-kit').forEach(w=>{ const ks=new Set(); w.querySelectorAll('.bt').forEach(b=>PECAS.forEach(([k])=>{ if(b.dataset[k]&&/[^.\-|\s]/.test(b.dataset[k])) ks.add(k); })); const kd=w.querySelector('.kit'); if(kd&&!kd.dataset.destaque) kd.dataset.destaque=[...ks].join(' '); if(kd&&[...w.querySelectorAll('.bt')].some(b=>/E/.test(b.dataset.pes||''))) kd.dataset.duplo='1'; });
  lista.forEach(e=>{ try{ bt(e); }catch(err){ e.innerHTML='<div class="pend">ERRO BT: '+err.message+'</div>'; console.error(err); } });
  document.querySelectorAll('.kit').forEach(kit);
}};
})();

;window.IGL_LIVRO_RENDER=window.IGL_LIVRO_RENDER||{};window.IGL_LIVRO_RENDER["BAT"]=function(){ try{NC.prep();}catch(e){} IGL.render(); NC.render(); BT.render(); };
