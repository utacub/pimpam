# Pim Pam 0.79.2 · Encercament auditiu: «Mar» amb accent català

Base: 0.79.1 (d773f11). Respon a en Marc (18 de desembre de 2026, 11:56–11:59): el «Mar» de la veu d'en Jordi sonava «amb una fonètica anglesa estranya» (només aquesta paraula).

- **«Mar»** (On anem? i Pinta el món): la veu llegeix una frase catalana sencera («Anem cap al mar, a la platja. Mar.») i se'n fa servir només la paraula final, retallada en el silenci. Així la veu ja parla en català quan diu la paraula. En Marc va donar per bones tres preses fetes així (3, 4 i 5); s'ha posat la 4. Té el mateix tractament que les altres locucions.

# Pim Pam 0.79.1 · Encercament auditiu: veu catalana nova i «Mar»

Base: 0.79 (7f4eb02). Respon a en Marc (17 de desembre de 2026, 23:29): «En català no es diu escombratge, es diu encercament»; canviar totes les locucions catalanes a la veu «Jordi – Patient Barcelona Narrator»; a On anem?, «Mar» semblava «Moll».

- **Nom.** A l’aplicació, als documents i al pla, «escombratge» ara és «encercament» a tot arreu: l’apartat dels ajustos és «Encercament auditiu».
- **Veu catalana.** Les 223 locucions catalanes (229 fitxers) s’han tornat a generar amb ElevenLabs eleven_v4 i la veu Jordi – Patient Barcelona Narrator (2s13xENeADFYQZE8bg3a), una per paraula, amb el mateix tractament (silenci retallat, −18 LUFS, mono 64 kbps). Els altres cinc idiomes no canvien.
- **«Mar».** S’han fet tres preses de «Mar.» amb la veu nova i s’ha triat la que té la vocal més oberta (primer formant ≈ 700 Hz durant tota la vocal, típic de /a/; la presa anterior baixava a ≈ 400–530 Hz, més a prop de /o/). La transcripció automàtica (ElevenLabs Scribe) la llegeix «Mar». El mateix fitxer serveix per a Pinta el món.

## Pendent
- Escoltar-ho: la comprovació de «Mar» és acústica i per transcripció automàtica, no d’oïda.

# Pim Pam 0.79 · Encercament auditiu: tic i veu a cada opció

Base: 0.78.1 (c996981). Respon a en Marc (17 de desembre de 2026, 18:15): «implementa-ho a Pim Pam i publica-ho», segons el pla «Encercament auditiu a Pim Pam: evidència, anàlisi i pla» i les locucions generades el mateix dia.

## Què canvia

- **Tic a cada salt del focus** (ajust nou, actiu per defecte): cada vegada que el focus d’encercament passa a una altra opció sona un tic suau de rellotge. Es pot triar **Tic 1** (per defecte), **Tic 2**, **Tic 3**, **Tic 4** o **Cap**, i el **volum del tic** (50 % per defecte). En canviar-lo a la configuració, se sent. Són els candidats 3, 7, 9 i 10 de les propostes, renumerats (`dist/sons/tic/`). Sona a totes les activitats d’encercament, amb un o dos commutadors, també sense la veu.
- **Encercament auditiu amb veu gravada.** L’ajust que abans era «Locució de les opcions» ara es diu «Encercament auditiu: una veu diu cada opció» (desactivat per defecte). Quan el focus arriba a una opció, primer sona el tic i després una veu diu el nom de l’opció, sense article. El temps de l’opció compta quan la veu acaba i ha passat l’«Espera després de la locució», com abans. Una pulsació mentre parla tria l’opció que s’està dient. Un nou salt talla la veu anterior amb una fosa de 80 ms.
- **1.374 locucions** (`dist/veus/<idioma>/<activitat>/<id>.mp3`). Hi ha 229 locucions per idioma en català, castellà, basc, gallec, francès i anglès, generades amb ElevenLabs eleven_v4, una per paraula, amb una veu masculina per idioma (Jordi des de la 0.79.1, Jaime, Javier Rojas, Ignacio, Julian i Jacob L.). S’ha retallat el silenci, s’ha igualat la sonoritat a −18 LUFS i són MP3 mono de 64 kbps (14 MB en total). Cobreixen les 12 activitats d’idoneïtat alta: On anem?, El vestidor fantàstic, El taller de vehicles, Detectius de sons, D’on ve aquest so?, La cassola de Glupòcrates, La fàbrica dels disbarats, Pinta el món, Estiu a la masia, Munta el teu robot, Tria el teu conte i Escolta i tria. També cobreixen les dues ordres comunes: «Comencem?» quan cal prémer per començar i «Torna a escoltar.» a les activitats amb pista. La veu és la de l’idioma de l’aplicació.
- **Veu.** Es pot triar «Veu gravada (si l’opció en té)», que és el valor per defecte, o «Sempre la veu del navegador». Les opcions sense gravació (les altres activitats d’encercament i les activitats personalitzades) continuen amb la veu del navegador, com fins ara.
- **Mira i Juga 2.** `pont.js` dona el nom estable de cada opció (`l-rodes`, `palanca`, `zebra`…). A Munta el teu robot, Tria el teu conte i Escolta i tria el focus fa sonar el tic i la veu, i amb la veu activada el temps d’encercament espera que acabi.
- **Idiomes.** Hi ha 14 textos nous de la configuració (u2205–u2218) en els sis idiomes.

## Proves

- Suite completa: 484 de 484. Hi ha `tests/locucions.test.mjs` nou, que comprova:
  - que els sis idiomes tenen els mateixos 229 fitxers;
  - que totes les opcions que surten jugant les nou activitats de tauler, amb tots els racons, passos i nombres d’opcions, tenen la seva locució;
  - que les peces i solapes de Mira i Juga 2 també la tenen;
  - que els quatre tics existeixen.
- Navegador (Chromium, SwiftShader, `tools/veus-app.mjs`):
  - On anem?, Detectius de sons, Munta el teu robot, Escolta i tria, El taller de vehicles, El vestidor fantàstic i Pinta el món, en català, castellà i basc.
  - A totes s’han demanat el tic i les veus de les opcions que tenien el focus, i el so s’ha iniciat.
  - Cap error.
- No s’ha escoltat el resultat ni s’ha provat en una GPU real, en pantalla tàctil ni a Safari. Les veus en basc i gallec no les ha revisat cap persona nativa.
- No implementat encara del pla:
  - pregunta en començar el torn;
  - confirmació amb el nom;
  - avís amb veu després d’una volta;
  - posició estèreo;
  - volum propi de la veu i atenuació de la música;
  - veu al menú principal.

# Pim Pam 0.78.1 · Sense l’opció de mida a les activitats de Mira i Juga 2

Base: 0.78 (5ea7884). Respon a en Marc (21 de novembre de 2026, 17:37): en l’encercament no té sentit parlar de mides; cal treure l’opció i deixar-ho tot com la mida «petita» de Mira i Juga 2, la que té més elements per triar.

## Què canvia

- **Sense «Mida».** Les sis activitats de Mira i Juga 2 (EN27–EN32) ja no tenen l’ajust «Mida» a «Aquesta activitat»; només hi queden «Velocitat de l’escena» i «Música de fons».
- **Sempre el màxim d’opcions.** L’escena rep sempre la mida petita de Mira i Juga 2: 4 peces per triar al robot, 4 ous, més files de nenúfars i més salts a l’estany, i les solapes del conte tal com les dona aquesta mida.
- **Perfils.** Un perfil desat o exportat amb la 0.78 que porti `mjSize` es pot continuar important: el valor s’ignora.
- **Idiomes.** Fora els quatre textos de l’ajust (u2192–u2195) als sis idiomes.

## Proves

- Suite completa: 480 de 480.
- Navegador (Chromium, SwiftShader): Segueix l’ou, Munta el teu robot, Escolta i tria i El camí dels nenúfars, 8 tries cadascuna amb un commutador, cap error; 4 ous i 4 peces a cada tria.
- No s’ha escoltat el so ni s’ha provat en una GPU real, en pantalla tàctil ni a Safari.

# Pim Pam 0.78 · Sis activitats de Mira i Juga 2

Base: 0.77.2 (35808b5). Respon a en Marc (21 de novembre de 2026, 16:34): importar «Segueix l’ou», «El camí dels nenúfars», «Munta el teu robot», «Igual que el plànol», «Tria el teu conte» i «Escolta i tria» de Mira i Juga 2, amb les formes d’accés de Pim Pam, a «Encercament: triar i crear» o «Encercament: relacionar».

## Què canvia

- **Sis activitats noves d’encercament** (EN27–EN32). Són modes de quatre escenes de Mira i Juga 2 1.2 (github.com/utacub/miraijuga2, 286eee3):
  - «Encercament: triar i crear»: **Munta el teu robot** (EN27, robots mode 1), **Tria el teu conte** (EN28, conte mode 1), **El camí dels nenúfars** (EN29, estany mode 1).
  - «Encercament: relacionar»: **Igual que el plànol** (EN30, robots mode 2), **Escolta i tria** (EN31, conte mode 2), **Segueix l’ou** (EN32, ous mode 2).
- **El contingut és el de Mira i Juga 2**, sense tocar: l’escena corre sencera dins d’un iframe (`dist/mj2/`), amb els seus models 3D, fons, sons, veus i música. `tools/mj2-import.py` agafa l’`index.html` publicat de Mira i Juga 2 i en treu només el que és de l’app: el service worker i el manifest, la portada amb vídeos i la càrrega anticipada del bosc; hi afegeix `dist/mj2/pont.js` i copia els fitxers de les quatre escenes (55,6 MB).
- **Forma d’accés de Pim Pam.** A l’escena no s’activa res amb la mirada, el ratolí ni el tacte. `pont.js` diu quines coses es poden triar en cada moment (les peces del prestatge i la palanca, les solapes, els nenúfars a l’abast, els ous quan s’aturen), amb la seva posició a la pantalla; Pim Pam hi fa córrer el seu focus (marc i capa de color dels ajustos d’encercament, un commutador automàtic o dos pas a pas, «Inici» manual i «Voltes») i tria amb la pulsació. Mentre l’escena es mou no hi ha res per triar ni cap marc; quan torna a preguntar, el focus comença per la primera opció, d’esquerra a dreta. Si passa una volta sencera sense pulsació, surt l’avís del commutador.
- **Gestió de Pim Pam.** No hi ha la barra, els botons de mode, el menú ni la finestra d’opcions de Mira i Juga 2: la capçalera, la pausa, la configuració i la sortida són les de Pim Pam. A «Aquesta activitat» (els mateixos ajustos per a les sis): **Velocitat de l’escena** (lenta, normal, ràpida) i **Música de fons**. El so i el volum són els de Pim Pam (al volum per defecte, 40 %, sona com a Mira i Juga 2). L’idioma de Pim Pam passa a l’escena (les veus de Mira i Juga 2 són als sis idiomes).
- **Sense rètols escrits** durant l’activitat (norma de l’encercament de Pim Pam): les preguntes d’en Biel i d’en Lluc ja no surten escrites; les veus es mantenen.
- La pausa, un diàleg obert, una altra pestanya o la coberta de càrrega aturen l’escena i la fan callar.
- Targetes: una imatge de cada escena quan pregunta (`dist/mj2/cartes/`, `tools/mj2-app.mjs cartes` + `tools/mj2-cartes.py`).
- Textos nous als sis idiomes (u2180–u2204) i descripcions de les dues carpetes ampliades (u0042, u2023).

## Proves

- Suite completa: 480 de 480.
- `tools/mj2-app.mjs app`: les sis activitats obertes des de la seva carpeta, vuit tries cadascuna amb un commutador (Espai), sense cap error de pàgina ni cap fitxer que falti.

## No verificat

- No s’ha escoltat el so (és el de Mira i Juga 2 tal com és). El volum relatiu amb les altres activitats de Pim Pam és una estimació.
- Proves amb SwiftShader (Chromium sense targeta gràfica); no provat a Windows/Chrome amb la targeta d’en Marc, ni a Safari, ni amb pantalla tàctil.
- El fitxer únic (`build_standalone.py`) no inclou aquestes sis activitats: necessiten la carpeta `dist/mj2/` del web.
- L’auditoria de flaixos no s’ha fet (en Marc la fa ell).

# Pim Pam 0.77.2 · Sabana de paper: escena 20 sense excés de flaixos i sense aturades

Base: 0.77.1 (8bd5675). Respon a en Marc (12 de novembre de 2026, 10:15): «Un cop corregida l’escena, fes-ne també el vídeo i publica-ho tot arreglat».

## Què canvia

- **Error a la versió WebGL2.** A l’escena 20 de la Sabana de paper, `dist/sabana-gl.js` cridava `SBsmooth`, una funció de `sabana.js` que no importava: en arribar al final de la pujada, el dibuix fallava a cada fotograma i l’activitat s’aturava. Ara té la seva pròpia funció (`SGsmooth`). Una revisió d’ESLint (`no-undef`) dels 180 mòduls de `dist/` no troba cap altre nom sense definir.
- **Flaixos.** Les boires de paper de seda que passen just davant de la càmera quan travessa els núvols (`production/sabana/near.glsl`) eren massa opaques i contrastades: a la pujada final (cap als 17 s) feien 3,5–4,5 flaixos per segon. Ara són més transparents (opacitat 0,85 → 0,40) i de vora més suau. Resultat: 1,5 flaixos per segon. Les mateixes boires surten al primer segon de les escenes 1 i 2.
- **Vídeos nous** de les escenes 1, 2 i 20 (`dist/videos/sabana/`), renderitzats fotograma a fotograma amb el codi corregit (1920×1080, 30 fps, x264 veryslow, tune animation, CRF 21, High 4.0, GOP 60, bt709) i amb el mateix so que els anteriors (pista copiada sense recodificar).

## Proves

- Flaixos (`tools/flash-analyze.py`): vídeos nous de les escenes 1, 2 i 20 a 1,5 flaixos per segon o menys; cap flaix vermell.
- Suite completa.

## No verificat

- Els vídeos nous s’han renderitzat per programari (SwiftShader), no amb la targeta gràfica d’en Marc com els anteriors; fora dels núvols la imatge és la mateixa (PSNR Y 38,6 dB respecte de l’anterior entre els segons 3 i 12, diferències de gra del paper).

# Pim Pam 0.77.1 · Etiqueta «Requereix WebGL2»

Base: 0.77 (00808c7). Respon a en Marc (12 de novembre de 2026, 08:14): «a les fitxes que correspongui hi posarem una etiqueta que digui que requereix WebGL2».

## Què canvia

- Les targetes de Pluja de colors, Laboratori de matèria i Fractals a la natura (`NEEDS_WEBGL2` a `dist/app.js`) mostren l’etiqueta «Requereix WebGL2» sota la línia de nivell i tipus. Sense WebGL2 aquestes tres activitats queden en negre (el text d’ajuda del costat ja ho explicava). No canvia res més.
- Text nou als sis idiomes (u2179).

## Proves

- Suite completa. Captura a 1280 px (català) i 390 px (anglès): l’etiqueta surt a les tres targetes i a cap altra, sense errors.

# Pim Pam 0.77 · Auditoria completa abans de la presentació

Base: 0.76.1 (a6e5480). Respon a en Marc (11 de novembre de 2026, 23:32 i 23:34): auditoria completa de tota l’aplicació, amb les proves de flaixos, i comprovació en totes les plataformes.

## Què canvia

- **Tauletes (651–1240 px d’amplada).** Els botons de la capçalera mostraven el nom i sortien per la dreta («Configuració» i «Instal·la» no es podien prémer sense desplaçar la pàgina). Ara, en aquesta amplada, mostren només la icona, com als mòbils; el nom es manté a `aria-label`. Comprovat sense desplaçament horitzontal de 360 a 1920 px.
- **Accessibilitat (axe-core).** El número de versió tenia un contrast de 4,05:1 (ara #5d6f87, 4,94:1). Les il·lustracions de la portada tenen `role="img"` per a la seva etiqueta.
- **Instal·lació (PWA).** Un text visible deia «Deixeu aquesta pw_finestra oberta»; ara diu «finestra».
- **Idiomes.** La frase de crèdits «La llista completa, so per so…» i dues frases noves de la Informació (codi de l’aplicació, logotips) no tenien traducció: ara són als cinc idiomes.
- **Proves.** Tres límits de mida desfasats (masia 1,8 MB, natura 4,6 MB, detectius 7 MB) s’ajusten a les mides reals.
- **Eines noves.** `tools/flash-audit-app.mjs`, `tools/flash-analyze.py`, `tools/flash-audit-videos.sh` (auditoria de flaixos WCAG 2.3.1 de totes les activitats i de tots els vídeos) i `tools/i18n-crawl.mjs` (textos que queden en català en un altre idioma). Resultats a `AUDITORIA_FLAIXOS.md`.

## Proves

- Suite completa: 476 de 476.
- Flaixos: 46 de 46 pantalles en directe superen el criteri (El vestidor fantàstic, al límit); vídeos, 120 de 121 (no supera `sabana_escena_20.mp4`; `pou_escena_20.mp4` al límit).
- WebKitGTK (motor de la família de Safari): les 45 activitats s’obren sense errors de JavaScript. Mòbils i tauletes emulats (iPhone 13, Pixel 7, iPad Mini, iPad Pro 11, Galaxy Tab S4). PWA: instal·lació completa i funcionament sense connexió.

## No verificat

- Firefox (no es pot descarregar en aquest entorn), Safari real a iOS i macOS, i targetes gràfiques reals. Sense WebGL2, Pluja de colors, Laboratori de matèria i Fractals a la natura queden en negre sense cap avís (decisió de disseny pendent).

# Pim Pam 0.76.1 · Informació: «Un petit «pim» genera un gran «pam».» com a frase pròpia

Base: 0.76 (8a7cddf). Respon a en Marc (11 de novembre de 2026, 23:30). Al primer paràgraf d’«Informació», la frase va després d’un punt: «…cada pulsació té una resposta clara, visual i sonora. Un petit «pim» genera un gran «pam».» Canviat als sis idiomes.

# Pim Pam 0.76 · Instal·lar Pim Pam com una aplicació (PWA)

Base: 0.75.3 (ecc6aa3). Respon a en Marc (11 de novembre de 2026, 23:05): «vull que Pim Pam tingui instal·lació PWA, i que hi hagi un botó a dalt a la dreta a la pàgina principal per iniciar-la, i que quan es premi aquest botó adverteixi de l’espai total que ocupa instal·lada», amb les icones del kit de marca complet que va enviar a les 23:24, i el canvi de text de «Informació» (23:23).

## Què canvia

- **Botó «Instal·la»**, l’últim de la capçalera de la pàgina principal (a dalt a la dreta). No forma part de l’encercament amb commutador. S’amaga quan el navegador no pot instal·lar (el fitxer únic, file://) i dins de l’aplicació instal·lada quan ja ho té tot.
- **Avís d’espai abans d’instal·lar.** La finestra diu l’espai total que ocuparà Pim Pam instal·lat (ara 496 MB: vídeos 433, sons i música 32, imatges 17, programa i textos 14) i l’espai que el navegador pot fer servir en aquell dispositiu; si no n’hi ha prou, ho diu. La xifra és la suma real dels 1.527 fitxers que es descarreguen (MB com els compta Windows, 1.048.576 bytes). Comprovat a Chromium: després d’instal·lar, l’ús d’emmagatzematge del lloc és de 520.439.176 bytes, és a dir, 496 MB.
- **Instal·lació.** En prémer «Instal·la (496 MB)», Chrome i Edge mostren el seu quadre d’instal·lació; si s’accepta, es descarreguen tots els fitxers amb una barra de progrés i es pot aturar i continuar més tard sense tornar a baixar el que ja hi és. Als navegadors sense quadre (Safari, Firefox) es descarrega igualment i s’explica com afegir-lo a la pantalla d’inici. Quan està instal·lat, la finestra ho diu i permet esborrar les activitats del dispositiu.
- **Sense connexió.** `dist/sw.js` (service worker) serveix els fitxers descarregats, també els vídeos amb peticions parcials (206). Qui només visita el web no descarrega res de més: el service worker no intervé fins que s’ha instal·lat.
- **Actualitzacions.** `tools/pwa-build.mjs` escriu `dist/pwa-fitxers.json` (camí, mida i hash de cada fitxer); el flux de GitHub Pages l’executa abans de publicar, de manera que la llista sempre coincideix amb el que es publica. L’aplicació instal·lada, en obrir-se amb connexió, baixa només els fitxers que han canviat i esborra els vells.
- **Icones** del kit de marca complet (04_Icones_PWA): app_clara 192 i 512, maskable 512, apple-touch-icon, favicon.ico i SVG. Manifest `dist/manifest.webmanifest` (fons de la pantalla d’inici: blanc càlid del kit).
- **Informació.** Primer paràgraf: «Pim Pam és un recull d’activitats per jugar amb un o dos commutadors. Està pensat per aprendre a fer servir commutadors: cada pulsació té una resposta clara, visual i sonora, un petit «pim» genera un gran «pam».» El paràgraf del navegador explica que es pot instal·lar.
- **Textos** nous i canviats als sis idiomes (i18n/ui-*.tsv, pat-*.tsv).

## Proves

- `tests/pwa.test.mjs` (3): mides, llista de fitxers (mides reals, tots els mòduls d’app.js hi són), manifest, icones, service worker i flux de Pages. Suite completa: 476 + 3; fallen les 3 proves de mides d’enregistraments de sempre (masia, instruments, detectius).
- Chromium (Playwright): Chrome declara l’aplicació instal·lable sense errors (`Page.getInstallabilityErrors` buit); descàrrega completa; sense connexió s’obre la portada, sonen els sons i els vídeos es reprodueixen (1920 px, peticions 206); una versió nova amb un fitxer canviat només baixa aquell fitxer.

## No verificat

- El quadre d’instal·lació real de Chrome a Windows (Playwright no el pot mostrar): l’ha de provar en Marc. Traduccions dels textos nous sense revisió de parlants nadius.

# Pim Pam 0.75.3 · Fractals a la natura: el riu baixa de les fonts al mar

Base: 0.75.2 (81d77a9; la 0.75.2 és el barret de cuiner de la Pipa d’«El vestidor fantàstic», més avall). Respon al comentari d’en Marc de l’11 de novembre de 2026 (22:45): «la única cosa que canviaria és la del rius, que per lògica hauria de començar en els afluent i acabar en el riu principal, ara ho fa al revés, és com si l'aigua pugés del riu cap als afluents».

## Què canvia

- **«Riu i afluents» creix com corre l’aigua.** Primer apareixen alhora els rierols més fins, que baixen fins on s’ajunten; després cada ordre d’afluents més grans, i al final el riu principal, que arriba a la desembocadura (a baix). La xarxa és la mateixa d’abans i continua creixent ordre a ordre (ara del més petit al més gran); el que canvia és el sentit: cada línia creix des de la seva punta de dalt cap avall, i les línies que abans naixien les últimes ara neixen les primeres. Les ones de llum també baixen, de les fonts a la desembocadura, i el punt blanc del front de l’aigua va riu avall.
- **La marxa enrere del riu no puja.** Fer-la al revés del creixement nou tornaria a fer pujar l’aigua, i per això el riu, en lloc de desfer-se al revés, es buida en el sentit de l’aigua: les línies s’esborren des de dalt cap avall, primer els rierols i al final el riu principal, fins a la desembocadura. Dura el mateix que la marxa enrere de les altres formes. Les altres 19 formes no canvien.
- **Textos.** La descripció del creixement («baixen els rierols, s’ajunten en afluents i acaben en el riu principal») i la de la marxa enrere del riu («l’aigua baixa fins al mar i la xarxa s’apaga»), als sis idiomes. Les notes dels esdeveniments segueixen el mateix ordre (primer les fulles, al final el tronc).

## Proves

- `tests/fractals.test.mjs` (12): una de nova per al riu (el riu principal creix cap avall i la desembocadura és l’última que s’assoleix, els rierols comencen abans que el riu, l’ordre dels esdeveniments, la marxa enrere que es buida i el text del lector de pantalla; les altres 19 formes continuen desfent-se al revés).
- Imatges fixes del creixement i de la marxa enrere del riu.

## No verificat

- No s’ha vist en una targeta gràfica real (només amb SwiftShader); l’auditoria de flaixos la fa en Marc.

# Pim Pam 0.75.2 · El vestidor: el barret de cuiner de la Pipa, ple

Base: 0.75.1 (181dc7d). Respon al comentari d’en Marc de l’11 de novembre de 2026 («El barret de cuiner del gos t’ha quedat transparent per dins»).

- El barret de cuiner de la Pipa ja no és transparent per dins. El blanc del barret és gairebé igual que el fons blanc del dibuix original de la Pipa, i en separar el barret com a capa, l’interior es perdia. Ara els forats tancats per la línia del barret prenen els colors del dibuix de ChatGPT (`fill_inside` a `tools/vestidor-assets.py`).
- He revisat totes les altres capes del vestidor que tenen forats tancats dins del contorn: són els cascos de vidre, la bobina de la tuba i l’ansa de la regadora (volguts), i uns forats petits que queden tapats pel cos de l’artista. No n’hi ha cap altre que es vegi.

# Pim Pam 0.75.1 · El vestidor: les cartes amb la peça sola i sencera

Base: 0.75 (ca0d7c0). Respon al comentari d’en Marc de l’11 de novembre de 2026 («quan es trien les peces de roba es vegin malament… potser necessites imatges dels objectes sols per posar-les a l’encercament, i després un cop es tria, canviar a la imatge que encaixa bé»).

- **Les cartes de l’encercament** mostren cada barret, roba i calçat sol i sencer, sense cos a dins ni parts tallades: 18 dibuixos nous fets amb ChatGPT (lot 9, l’11 de novembre), els mateixos per als quatre artistes. Els objectes màgics ja eren sols i no canvien.
- **Quan es tria**, la peça surt de la carta amb el dibuix sencer i, just abans d’arribar, es fon amb la que encaixa a l’artista (els darrers 0,3 s del vol).
- Les 18 imatges pesen 0,76 MB i es carreguen amb les comunes de l’activitat.
- Proves: una de nova a `tests/vestidor.test.mjs` (cada peça té la seva imatge de carta, al disc i a la llista comuna; els objectes conserven la seva). Comprovat amb imatges fixes del tauler (cap, cos, peus, amb 3 i 4 cartes, dos artistes) i del vol.

# Pim Pam 0.75 · Portada amb il·lustracions de les activitats

Base: 0.74.2 (65b62d0). Respon als missatges d’en Marc de l’11 de novembre de 2026: «La imatge inicial de la pàgina principal hauria de ser un Gif que mostrés 15 imatges espectaculars de les activitats… que semblin il·lustracions d’un conte, i van transicionant d’una a una altra» i «En comptes de la imatge estàtica de flors que hi ha ara, que pot ser la primera».

## Què canvia

- **La imatge de la portada és ara una seqüència de 15 il·lustracions** que es fonen l’una en l’altra (fos de 2,5 s, 6 s cadascuna, i un desplaçament lent que no salta mai). La primera és el prat de flors de paper de sempre; les altres 14 són fotogrames reals de les activitats: Viatge a la selva (guacamais, nenúfar de nit, granota), El pou del temps (mamut, triceratops, pterosaure a la posta), Fons marí (bosc de llum), Sabana (girafes, lleons), les dues pel·lícules (Park Güell i Barcelona a la posta; l’escola), Fractals a la natura (falgueres i flocs) i Fem castells.
- **Per què no un GIF:** un GIF només té 256 colors per fotograma i, en un fos encadenat d’imatges pintades, fa bandes i soroll; a més, 15 imatges en GIF pesarien desenes de MB. Les il·lustracions són WebP de 1440 × 878 (1,2 MB en total) i el fos el fa el navegador, amb els colors sencers.
- **Càrrega:** només es baixa la imatge següent; la seqüència s’espera si la pestanya és amagada, si hi ha un diàleg obert o si la imatge encara no ha arribat. En tornar a la portada (per exemple, en sortir d’una carpeta) continua per on anava.
- **Moviment reduït:** amb «reduir el moviment» del sistema, les imatges no es desplacen; només es fonen.
- **Text alternatiu** de la imatge actualitzat als sis idiomes.

## Proves

- Comprovat a Chromium: la seqüència avança, carrega les imatges una a una, es manté en tornar a la portada i no hi ha errors. Suite 466/469 (els 3 errors coneguts dels arxius de so que no són al repositori). L’auditoria de flaixos no s’ha passat (la passa en Marc); el canvi és un fos lent, sense flaixos.

