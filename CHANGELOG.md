# Changelog

> Scris în română.

## 2026-12-25
- fix(i18n): **ce e comun limbilor nu mai rămâne diferit între română și engleză**. La pornire, CMS-ul aliniază după română orice oră, zi, dată, link sau poză care a rămas alta în engleză (Strapi până la 5.61 ducea schimbarea doar în ciorna celeilalte limbi, nu și în versiunea publicată). Un program, un eveniment sau un articol ascuns ori șters în română dispare și din engleză (traducerea rămâne ciornă). Persoanele, videourile și pozele din secțiunile proiectelor, tema și evenimentul albumelor se iau mereu din română; numele pastorului e un singur câmp pentru ambele limbi.

## 2026-12-24
- feat(404): **pagină proprie pentru adresele care nu există**, în română și engleză, cu meniul site-ului și legături spre Program, Prima vizită, Evenimente, Blog și Contact. Până acum apărea pagina implicită a Next.js, în engleză. Aceeași pagină apare și la un articol, eveniment sau proiect șters.

## 2026-12-23
- feat(seo): **`/llms.txt`**, rezumat pentru asistenții AI alcătuit din CMS (program, întrebări frecvente, evenimente viitoare, proiecte, articole). Titlurile prea lungi pentru Google folosesc numele scurt al bisericii, descrierile se opresc la sfârșit de propoziție (maximum 160 de caractere), iar evenimentele fără text primesc o descriere din dată și loc. Pagina Program spune într-o propoziție zilele, orele și adresa; articolele și evenimentele trimit la altele de același fel. Datele structurate ale programului săptămânal au data următoarei întâlniri. În sitemap: pagina de poze și când galeria e cea veche, prima pagină cu aceeași adresă ca în canonical; „Morning thought” gol nu se mai indexează.
- fix(seo): `www.` răspundea cu același conținut ca domeniul simplu; acum trimite (301) la adresa din `NEXT_PUBLIC_SITE_URL`.
- chore(deps): lucide-react 1.95, @types/node 24.19.5; în CMS nodemailer 10.6.11 peste tot (în providerul de e-mail rămăsese 10.2.1).
- fix(deps): **axios 1.22 în tot CMS-ul** (GHSA-6746-99mh-37fc); Strapi 5.67 îl cere fix pe 1.20.

## 2026-12-22
- fix(deps): **tar 8.1.5 în CMS** (GHSA-mpg7-vg3p-wc3m și celelalte din tar 7): Strapi 5.67 îl cere chiar el, așa că forțarea pe 7.5 din `resolutions` a ieșit; `strapi export` + `strapi import` verificate pe o bază de test, toate tabelele de conținut identice. În limitele permise: terser 5.51.4, fast-uri, hono, semver. Rămân react-router 6 și zod 3, cerute de Strapi 5.67 și `koa-session` 7.0.2 (ultimele versiuni): primul doar în panou, al doilea verifică setările de la pornire, nu date de la vizitatori.

## 2026-12-17
- chore(deps): **Strapi 5.67.0**, care aduce vite 6.4.6 și închide vulnerabilitatea critică a serverului de dezvoltare (GHSA-p4f5-76q4-ffq7); mysql2 3.27, nodemailer 10.6, styled-components 6.7. Front end: Next 16.5.3, lucide-react 1.94, ioredis 6.2, sass 1.109 (sass 2 nu e încă acceptat de Next), semver 6.3.2 forțat prin `overrides`; `npm audit`: 0. Rămân în CMS, ca înainte: tar 7, react-router 6 și zod 3, din aceleași motive.

## 2026-12-06
- chore(deps): **vulnerabilități din dependințe reparate**: Strapi 5.65.0, Next 16.5.0, ESLint 10.16; forțate în `resolutions` cross-spawn 7.1.2 (GHSA-ghv9-86vm-4v8m, critică), dompurify 3.5 (GHSA-hrxw-jjj6-2g2j), ws 8.23 (GHSA-37g9-w4hg-h9qr), tar 7.5.24 (GHSA-ph3c-p786-j4rp) și minimatch 11.0.10 în `@strapi/cloud-cli`. `npm audit` în front end: 0. Rămân în CMS tar 7 (GHSA-mpg7-vg3p-wc3m și altele, reparate doar în tar 8, cu care `strapi import` nu mai citește arhivele de export; tar e folosit doar de comenzile `strapi import/export/transfer` și Strapi Cloud, nu de site), react-router 6 (GHSA-x8j4-g9rr-8j87, reparat doar în 7, iar Strapi 5.65 cere tot 6; atinge doar panoul, pentru utilizatori autentificați) și zod 3 în `koa-body`/`koa-session`.

## 2026-11-27
- fix(schedule): **ora apusului apărea cu 2 ore mai devreme** (14:41 în loc de 16:41) pe servere puse pe UTC: se scria în fusul serverului. Acum apusul, ziua de vineri și „Următorul program” din bara de sus se calculează în fusul bisericii, `timeZone` nou în `site.ts` (`Europe/Bucharest`).

## 2026-11-08
- fix(date): în panoul Strapi datele apar cu ziua înaintea lunii (limba `en-GB`, aceleași texte în engleză), inclusiv în calendarele de alegere a datei; în datele structurate, „Gândul zilei” are data în format românesc. `follow-redirects` 1.16.2 (GHSA-mrwp-f3q8-3g9p); zod 3 rămâne doar în `koa-body` și `koa-session`, unde validează setările de la pornire, nu date de la vizitatori.
- fix(cms): la înregistrarea unui coleg invitat, bifa de noutăți a firmei Strapi ducea la chestionarul „What type of work do you do?”, iar emailul și prenumele plecau la `analytics.strapi.io`, chiar și la „Skip”. Bifa e ascunsă, așa că omul ajunge direct în panou; verificat printr-o înregistrare reală pe un cont local de test.

## 2026-11-05
- fix(cms): **panoul de administrare Strapi era o pagină albă** de la actualizarea din 24 octombrie: vite 8, forțat în `resolutions`, construia panoul greșit (`Prism is not defined` în browser). Scoasă forțarea, panoul folosește vite 6.4.5, cel fixat de Strapi; Strapi urcat la 5.61.0.

## 2026-10-24
- feat(donations): **slide de proiectat în sală**, `/donatii/proiectie`: QR mare spre `/donatii` (generat pe server, pachet nou `qrcode`), adresa și IBAN-ul, ecran complet la click sau F; cu `?scop=...` arată bugetul anunțat. Linkul din footer spre donații e înlocuit de o bandă discretă la finalul primei pagini, afișată doar când IBAN-ul e completat.
- feat(donations): pagina de donații, adusă la forma din adventistcluj.ro: aspect mai liniștit pe telefon (texte mai mici, IBAN pe un rând, butoane „Copiază” nuanțate, verzi doar după copiere), un text de introducere sus și mulțumirea la final. Fără text implicit pentru „Detalii plată”, donatorul e rugat să-și scrie singur destinația. Scoase 4 directive `eslint-disable` devenite inutile după ESLint 10.
- chore(deps)!: **tot ce se putea actualiza, actualizat**: Node 24 LTS recomandat (minimul rămâne 22, cât timp producția e pe 22), Strapi 5.59.0, vite 8 în panoul Strapi, nodemailer 10.2.1, styled-components 6.6; în front end Next 16.4.3, React 19.3, ESLint 10, TypeScript 6.0, ioredis 6, react-markdown 10, lucide-react 1.61, sass 1.106. Rămân pe loc, fiindcă stricau ceva: TypeScript 7 (ESLint nu-l suportă încă), markdown-it 15 (cade previzualizarea din editorul panoului) și React 19 / react-router 7 în CMS (Strapi cere 18 / 6).
- feat(donations): **pagină de donații prin transfer bancar**, opțională: `/donatii` (și `/en/donatii`), pentru codul QR din sală. Beneficiar, IBAN (în grupuri de 4, copiat fără spații) și „Detalii plată”, fiecare cu buton „Copiază” mare (confirmare 2 secunde; merge și pe telefoane fără `navigator.clipboard`), plus banca și moneda, explicația destinației și „Cum donez” în 3 pași. Tip nou în panou, **Donații**, gol la instalare; fără IBAN pagina dă 404 și lipsește din sitemap și footer. JSON-LD `BreadcrumbList` + `FAQPage` („Cum pot dona…”).

## 2026-10-23
- chore(deps): **încă patru vulnerabilități reparate**: dompurify 3.4.17 (critică, din editorul panoului), zod 4.6.7 în Strapi și în pluginul ESLint, vite 6.4.5. Versiunea forțată de nodemailer nu se aplica de fapt (calea din `resolutions` nu se potrivea), deci în providerii de e-mail rămăsese 9.0.1; acum e 10.1.6 peste tot. Rămân fără reparație compatibilă: zod 3 (cerut de `koa-body` și `koa-session`, nereparat în seria 3), `webpack-dev-middleware` 6, `react-router` 6 și `stream-json` 1.x.

## 2026-10-18
- chore(deps): **vulnerabilitățile semnalate în dependințe, reparate**: Next.js 16.2.11 → 16.4.2 (una critică), Strapi și pluginurile lui 5.51.0 → 5.58.0, nodemailer 6 → 10.1.6 (și în providerul de e-mail al Strapi, prin `resolutions`), mysql2 3.24.6, markdown-it 14.3.3, plus pachetele aduse de ele, actualizate în limitele permise. În CMS au rămas 4 pachete fără reparație compatibilă (`braces`, nereparat nicăieri; `stream-json` 1.x, din `strapi transfer`; `webpack-dev-middleware` 6, doar la dezvoltare; `react-router` 6, cerut de panoul Strapi), iar în front end lanțul `braces` adus de pluginul ESLint, folosit doar la verificare.
- fix(gallery): **la trecerea pe albume, pozele din galeria veche dispăreau** de pe site: „Despre noi” păstra 4, iar `/galerie` și `/galerie/foto` așteptau albume. Cât timp nu există niciun album, galeria veche ține locul lor (cardul Foto, mozaicul și pagina de poze, în rânduri care păstrează proporția); primul album creat în panou preia automat.
- fix(lint): `npm run lint` cădea din prima („Converting circular structure to JSON”), fiindcă `eslint-config-next` 16 vine deja în format flat și trecea a doua oară prin `FlatCompat`. Configul îl folosește acum direct; lint-ul rulează și arată 7 erori vechi `set-state-in-effect`, încă nereparate.
- chore(types): tipurile generate de Strapi erau încă cele din Strapi 4; regenerate pentru schema actuală (inclusiv galeria și devoționalele).

## 2026-10-10
- feat(devotionals): arhiva din fluxul Sola Scriptura arată toate zilele pe care le ține fluxul (~30, nu doar 6), fiecare cu link la sursă; când fluxul nu răspunde, pagina spune asta și trimite la solascriptura.ro. Devoționalele scrise de biserică rămân sub flux. În sitemap, pagina are data zilei curente.
- feat(gallery): **galerie completă**, adusă din stack-ul înrudit și făcută bilingvă: pagina `/galerie` (fotografii + video), albume foto pe teme (`/galerie/foto`, fiecare album cu pagina lui, în rânduri care păstrează proporția pozelor) și filme YouTube alese din panou (`/galerie/video`, cu unul recomandat și transmisiunile recente ale canalului dedesubt). Tipuri noi în CMS: Temă galerie (nume RO + EN), Album foto, Film, Pagina Galerie; cinci teme de pornire, fără nicio poză. Un album legat de un eveniment pune „Vezi fotografiile” pe pagina evenimentului. Playerul YouTube se încarcă abia la „play”. Pe „Despre noi” rămân 4 poze care duc spre galerie. Tema și evenimentul se aleg pe versiunea RO: Strapi 5 ține orice relație pe limbă, iar site-ul le preia pentru EN.
- feat(devotionals): **Gândul de dimineață** — devoționale (verset + meditație) scrise în panou, RO/EN, cu arhivă paginată; deasupra lor și pe prima pagină, gândul zilei din fluxul public Sola Scriptura (doar în română, oprit din `site.ts` → `dailyThoughts`).
- feat(admin): **invitațiile pleacă pe e-mail**. Strapi doar afișa linkul de înregistrare; acum îl trimite automat prin SMTP-ul din panou, iar **Setări → Site → Invitații** listează invitațiile în așteptare, cu retrimitere și copiere de link.
- feat(scripts): `cmsstrapi/scripts/` — `set-smtp.js` și `test-smtp.js` (e-mailul configurat și verificat din terminal), `resend-invitation.js`, `generate-icons.js` (favicon, iconițe de aplicație și imaginea de distribuire, din sigla bisericii — pasul care lipsea din rebranding).
- fix(cms)!: **stack-ul nu pornea pe o bază goală** de la migrarea pe Strapi 5: seed-urile creau versiunea EN cu mecanismul din Strapi 4 (`localizations` prin id-uri numerice), iar prima traducere oprea serverul. Toate cele șase seed-uri bilingve trec pe forma Strapi 5 (limba nouă se adaugă pe documentul RO); `home-values` avea `documentId: "__TODO__"`.
- fix(smtp)!: butoanele din panou pentru parola SMTP și e-mailul de test răspundeau mereu „Forbidden”: tokenul panoului din Strapi 5.51 poartă `userId`, iar verificarea căuta `id`. Verificarea (cont activ, neblocat, Super Admin pentru parolă) stă acum într-un singur loc, `src/admin-auth.js`, folosit și de invitații.
- fix(roles): editorii și autorii nu puteau alege relațiile spre alt conținut (tema sau evenimentul unui album); drepturile pe câmpuri le includ acum, fără cele interne.

## 2026-09-13
- feat(brand): **simbolul bisericii devine vizibil**. Până acum nu apărea nicăieri în pagină — doar în favicon și în datele structurate. Header-ul îl afișează acum lângă numele bisericii (`AdventistSymbol.tsx`), preluat nemodificat din pachetul oficial al Conferinței Generale; conturul include marca ®. O singură culoare solidă, cum cere ghidul: alb peste hero, culoarea primară după derulare.
- feat(brand): marca ™ după numele bisericii în header, obligatorie oriunde numele e folosit ca siglă text. Sigla completă (simbol + nume + ™ + banda „Speranța Cluj-Napoca") există acum ca vector, în `public/logo.svg`, și alimentează `logo`-ul din JSON-LD; varianta oficială nemodificată stă alături, în `public/logo-adventist-ro.svg`.
- feat(brand): fontul de pagină trece pe **Noto Sans**, cel recomandat de ghidul de identitate. (Advent Sans e fontul siglei, nu al textului, și are o singură greutate.)
- fix(brand): `favicon.svg` era un PNG de 512px împachetat într-un `<svg>` — 143 KB, fără avantajele niciunui format. Înlocuit cu simbolul oficial vectorial, 2,7 KB. Iconițele derivate (`favicon.ico`, `apple-touch-icon`, cele două de manifest) regenerate din același vector, cu zona sigură respectată pentru iconițele maskable.
- fix(seo)!: **fiecare pagină declara ca imagine de partajare `/icon.png`, fișier care nu a existat niciodată** (404). Orice link către site dat pe WhatsApp, Facebook sau LinkedIn apărea fără imagine. Adăugat `public/og-image.png` (1200×630, sigla completă pe fundal alb) plus `width`/`height` în metadate; paginile de eveniment, proiect și articol folosesc în continuare poza proprie.
- fix(security): limita formularului de contact (5 mesaje / 10 minute) lua IP-ul din `x-forwarded-for`, antet pe care **clientul îl scrie** — deci se ocolea trimițând alt IP la fiecare cerere. Sursa devine `x-real-ip`, pus de nginx din adresa conexiunii, cu rezerva pe ultima poziție din `x-forwarded-for`, cea adăugată de proxy.
- fix(security): dacă Redis cădea, limitarea **dispărea complet și tăcut** (`return true` pe eroare). Acum se trece pe un contor în memoria procesului: mai slab, dar limita nu se mai poate dezactiva doborând Redis.
- fix(security): limite de lungime pe câmpurile formularului (nume 100, e-mail 254, telefon 30, mesaj 5000). Până acum plafonul venea accidental de la nginx, la 1 MB.
- fix(security): CORS-ul CMS-ului reflecta orice origine cu `Allow-Credentials: true`. Restrâns la panoul propriu plus site, configurabil din `CORS_ORIGINS`.
- fix(security): Swagger UI publica harta completă a API-ului la `/documentation`, fără autentificare. Dezactivat; se reactivează cu `ENABLE_API_DOCS=true` pentru dezvoltare.
- chore(cleanup): șterse siglele șablon Vercel/Next din `public/` (servite public în fiecare clonă a repo-ului), `page.module.css` (fișier mort), `nodemailer` + tipurile lui din front end (zero importuri), pachetul `mysql` din CMS (relicvă Strapi 4 — `mysql2`, driverul real, rămâne) și ultimele trei artefacte Docker scăpate la curățenia din iulie.
- docs: documentația publică descria un stack care nu mai există — Next.js 15 și Strapi 4, deși codul migrase pe 16.2 și 5.51. Corectate versiunile peste tot, cerința de Node (22 LTS), managerul de pachete pe fiecare aplicație (npm la front end, yarn la CMS), minimul de bază de date, comenzile PM2 cu port fixat, structura de directoare și nota despre limba comentariilor. Cele două README-uri șablon (`create-next-app`, Strapi 4) înlocuite cu trimiteri scurte. Adăugat `.github/SECURITY.md`.

## 2026-07-26 (2)
- fix(security)!: rutele custom SMTP verificau doar semnătura JWT-ului de panou — nu și dacă acel cont mai există, e activ sau ce rol are. Practic orice utilizator al panoului (inclusiv un „Colaborator evenimente") putea schimba parola serverului de mail. Acum contul e încărcat din bază și validat (activ, neblocat), iar operațiunile pe parolă cer rol de **Super Admin**; trimiterea unui e-mail de test rămâne accesibilă oricărui administrator activ.

## 2026-07-26 (1)
- feat(smtp)!: **un singur loc pentru e-mail**. Setările din CMS („E-mail (SMTP)") alimentează acum ȘI e-mailurile de sistem ale panoului (resetare parolă, invitații de administrator), nu doar formularul de contact — ruta se face în `src/index.js` peste serviciul plugin-ului de email, cu revenire elegantă la providerul din `config/plugins.js` dacă setările CMS lipsesc (instalare nouă).
- feat(smtp): **parola se administrează din panou fără a fi vreodată vizibilă**. Panou nou în bara laterală („Parolă & test e-mail"): arată doar dacă e configurată și când a fost schimbată, permite înlocuirea, niciodată citirea. Se păstrează criptată AES-256-GCM în core-store, cu cheie derivată din `ADMIN_JWT_SECRET` — un dump de bază de date nu o dezvăluie. Nu există nicio rută care să întoarcă valoarea. (Câmpurile `type: password` din content-types nu se puteau folosi: Strapi 5 le hash-uiește bcrypt, deci sunt irecuperabile pentru autentificare SMTP — verificat experimental.)
- fix(smtp): bifa „secure" era pe „da" cu portul 587 (unde corect e STARTTLS). Corectată în date; codul oricum deducea modul din port.

## 2026-07-25 (11)
- fix(seo): JSON-LD-ul paginilor de proiect folosea `@type: "Project"` — tip inexistent în schema.org (marcat invalid de validatoare). Înlocuit cu `Service` (valid; proiectele sunt inițiative/servicii oferite comunității), `parentOrganization`→`provider` (legat de entitatea Church prin @id) + `areaServed: Cluj-Napoca`. Mai corect și mai puternic pentru AEO. (Găsit de un audit adversarial post-migrare.)

## 2026-07-25 (10)
- chore(deps)!: **migrare majoră Strapi 4.26 → 5.51 + Node 20 → 22** (rezolvă Node 20 EOL). Efectuată pe copie izolată întâi (DB de test + port temporar), apoi cutover pe producție cu backup + rollback pregătit. Modificări: `entityService` → Document Service API (codemod, în `index.js` + seed-uri); `config/database.js` client `mysql2`→`mysql`; i18n devine parte din core (dependință scoasă); `config/admin.js` primește `transfer.token.salt`. Admin: cele 3 comodități (test SMTP, avertisment eveniment-duplicat, „Aplică un șablon") re-implementate ca **edit-view side panels** v5 (`editViewPanels.jsx`, API `content-manager.apis.addEditViewSidePanel`) — `@strapi/helper-plugin` a fost eliminat în v5; coloana „Limba" compactă din listă nu are echivalent v5 (afișare nativă). Appurile adventist rulează pe Node 22 (via nvm + interpreter PM2); celelalte proiecte de pe server rămân neatinse pe Node 20.
- feat(frontend): `strapi.ts` primește un normalizator v5→v4 **idempotent** — reconstituie forma cu `attributes`/`{data:...}` din răspunsul v5 flattened, dar lasă neatinsă forma deja-v4. Astfel un singur data-layer merge pe ambele versiuni (deploy-safe la cutover). Verificat 17/17 pe date live + 8/8 unit.

## 2026-07-25 (9)
- chore(deps): Next.js 15→16 + React 19.1→19.2. Turbopack devine build-ul implicit (fără webpack custom, fără flag). Breaking changes tratate: `middleware.ts`→`proxy.ts` (funcția `middleware`→`proxy`, runtime nodejs); `scroll-behavior: smooth` păstrat prin `data-scroll-behavior="smooth"` pe `<html>` (Next 16 nu mai suprascrie implicit la navigare); `images.dangerouslyAllowLocalIP: true` fiindcă optimizatorul preia `/uploads` de la Strapi pe 127.0.0.1 (Next 16 blochează implicit IP-uri locale). Verificat live: pagini, imagini /uploads optimizate, rutare i18n, API contact.

## 2026-07-25 (8)
- chore(security): formularul de contact — verificare de timp (respinge tăcut trimiterile sub 3s = boți) pe lângă honeypot-ul existent, plus rate-limiting pe Redis (5 cereri / 10 min / IP, fail-open dacă Redis cade). `frontend-next/src/lib/ratelimit.ts` nou; `REDIS_URL` documentat în `.env.example`.
- chore(repo): `.gitignore` primește blocul de igienă AI (`.claude/`, `CLAUDE.md`, `CLAUDE.local.md`, `copilot-instructions.md`) — repo public, fișierele de unealtă nu trebuie să ajungă vizibile.

## 2026-07-25 (7)
- feat(projects): două proiecte noi, bilingv (RO+EN), publicate — „Grădinița creștină Kinderfreude" (pagină construită din materialele primite: de ce, ce învățăm, valori, misiune, comunicare cu părinții; link extern către pagina de Facebook, cu mențiune că site-ul oficial revine curând) și „Clasa de botez" (studiu biblic în fiecare după-amiază de sabat, coordonator Beniamin Pascu). Adăugate în seed (sursă unică) și inserate în DB-ul live. La bootstrap, `delegate-roles.js` a creat automat rolurile „Responsabil" pentru fiecare.

## 2026-07-25 (6)
- fix(home): butonul de sub „Transmisiuni recente" ducea spre `/evenimente` cu textul „Vezi evenimentele" — fără legătură cu predicile. Acum duce spre canalul YouTube al bisericii (fila Videoclipuri) cu textul „Vezi toate transmisiunile" / „See all broadcasts", deschis în tab nou. `Section` suportă acum CTA extern (target=_blank, rel noopener); URL-ul canalului derivă din `YT_CHANNEL_ID` (`channelUrl()`), deci CTA dispare dacă nu e configurat YouTube.

## 2026-07-25 (5)
- fix(content): „Prima vizită" — reformulat textul despre limbă. „Predicile principale sunt în română" sugera că ar exista predici secundare în alte limbi; corectat în „Toate serviciile și predicile sunt în limba română", engleza rămânând doar la Școala de Sabat + traducere la nevoie. Aplicat în seed (RO+EN) și în conținutul live din DB.

## 2026-07-25 (4)
- feat(roles): cine poate scrie/edita poate acum și PUBLICA ce e al lui — nu mai depinde totul de editori. Author publică conținutul propriu (`is-creator`); Colaborator evenimente publică evenimentele proprii; Responsabil proiect publică propriile evenimente + proiectul pe care îl gestionează. Editor publică orice (neschimbat). Fiecare publish e restrâns la ce are dreptul să editeze.

## 2026-07-25 (3)
- feat(roles): revizuire integrală a drepturilor. Editor și Author au acum drepturi pe TOT conținutul, pe AMBELE limbi (RO+EN — adăugat `locales` la permisiuni), DAR fără design și setări: excluse „Imagini de fundal", „Culori (temă)", „Mentenanță (în construcție)" și „E-mail (SMTP)". Media Library rămâne accesibilă (editorii pot pune poze la conținut). Author = doar conținut propriu (`is-creator`), fără publicare. Rolurile delegate (colaborator/responsabil) au primit și ele ambele limbi. Permisiunile de content-manager se rescriu la bootstrap, deci excluderile vechi sunt eliminate curat, iar upload-ul e păstrat.
- chore(cms): favicon-ul panoului de administrare = același ca pe site (color), în locul variantei alb-negru.

## 2026-07-25 (2)
- feat(admin-mobile): panoul Strapi devine utilizabil pe telefon — UN singur buton ☰ deschide un sertar care conține ambele meniuri Strapi stivuite (meniul principal sus + lista de tipuri de conținut jos); conținutul devine full-width și lizibil, tabelele late scrollează în containerul lor, bara de acțiuni (Save/Unpublish) se înfășoară ca să rămână accesibilă. Strapi 4 e desktop-first — e un strat CSS+JS injectat (`src/admin/extensions/mobileAdmin.js`), robust prin marcare structurală (clasele Strapi sunt hashuite), fără mutarea nodurilor din DOM-ul React. Verificat cu render real pe iPhone.

## 2026-07-25
- fix(email): invitațiile pentru administratori noi (și resetările de parolă) nu se trimiteau — Strapi folosea providerul implicit `sendmail`, neconfigurat pe server. Adăugat providerul `nodemailer` + `config/plugins.js`, legat la contul SMTP prin env (`SMTP_HOST`/`SMTP_PORT`/`SMTP_USER`/`SMTP_FROM` + `SMTP_PASSWORD` existent). Setat `PUBLIC_URL` pentru linkul corect de înregistrare. Retrimisă invitația pentru Marius Gocica; e-mailul de sistem testat și confirmat.

## 2026-07-19 (9)
- fix(reveal): „Ce credem" apărea complet goală — animația scroll-reveal folosea `threshold: 0.12` (12% din element vizibil), imposibil de atins când tot conținutul (28 de credințe, ~12.000px) e într-un singur bloc mai înalt decât ecranul → nu se afișa niciodată. Prag schimbat la `0` (se afișează cum intră în ecran, la orice înălțime). Verificat pe toate paginile.

## 2026-07-19 (8)
- content(ce-credem): pagina „Ce credem" conține acum textul INTEGRAL al celor 28 de convingeri fundamentale (RO+EN), grupate pe cele 6 categorii — în locul rezumatelor + link extern către adventist.ro. Nicio referință externă în corpul paginii; diacritice normalizate la virgulă. Aplicat în CMS (live) + seed (pentru instalări noi).

## 2026-07-19 (7)
- fix(mobile): meniul mobil se deschidea ca o pagină albă goală — token-urile CSS (`--ease-spring`, `--ink`, `--row-scrolled`) erau definite pe `.header`, dar overlay-ul meniului e frate cu `<header>`, nu descendent, deci nu le moștenea; `var(--ease-spring)` invalida animația → linkurile rămâneau `opacity:0`. Redeclarate token-urile pe `.mobileMenu`. Verificat cu render real pe mobil.

## 2026-07-19 (6)
- chore(oss): pregătire pentru publicare open-source (github.com/AdventTools, refolosibil de orice biserică)
- refactor(config): toată identitatea specifică bisericii centralizată în `frontend-next/src/config/site.ts` (un singur fișier de rebrand); `seo`/`jsonld`/`utils`/Header/Footer/manifest/layout citesc de acolo
- fix(privacy): scoase emailurile personale hardcodate + numele bisericii din schema SMTP (destinatarul se setează din CMS); redactate emailurile din CHANGELOG
- chore(cleanup): șterse artefactele moarte pre-migrare (Terraform Azure `infra/`, 8 workflow-uri Azure, `web.dockerfile`, diagrame `docs/arch`, `.vscode/launch.json`); `tpm/` scos de sub git
- docs: `.env.example` pentru ambele aplicații; `.gitignore` robust (env/secrete); README rescris complet (setup, deploy, rebrand + sumar contribuitori echilibrat)
- feat(cms): coloana i18n din listă compactă — antet „Limba" + doar codul limbii (RO, EN)

## 2026-07-19 (5)
- feat(events): șabloane de evenimente COMPLETE (Sfânta Cină / Invitat / Botez / AMiCUS) — cu texte reale + imagine de copertă implicită (generată, în brand), RO+EN, editabile de editori; dropdown „Aplică un șablon" mutat în bara de sus a evenimentului (vizibil imediat) — precompletează câmpurile (cele goale rămân neatinse); după aplicare se poate edita orice
- feat(events): evenimentele fără detalii (fără rezumat/descriere/imagine/locație) NU mai sunt clickabile — rămân doar în listă; pe prima pagină apar ca elemente compacte (nu carduri mari cu poză goală)
- content: traduse în engleză cele 3 evenimente adăugate doar în română (Sfânta Cină, Invitat, Sabat aniversar)
- fix(copy): text „ce urmează" mai natural, „biserică" în loc de „comunitate"

## 2026-07-19 (4)
- feat(url): la schimbarea unui slug, vechiul URL se păstrează în `oldSlugs` → redirect 301 automat (nu se pierd linkuri). Ex: /proiecte/muzica-si-inchinare → /proiecte/muzica
- feat(projects): proiecte universalizate — „Secțiuni” generice (orice proiect poate avea descriere + persoane cu etichetă proprie + videouri + galerie foto). Câmpul „order” eliminat (ordinea e aleatoare)
- feat(roles): rol „Colaborator evenimente” (vede toate, editează doar ale lui) + câte un rol „Responsabil: <Proiect>” per proiect (editează doar acel proiect + evenimente proprii, cu condiție custom per-proiect)
- feat(cms): avertisment „eveniment duplicat în aceeași zi” în ecranul de editare a evenimentului; etichete RO + ajutor și pe câmpurile componentelor (secțiuni, videouri, persoane)
- fix(seed): populare o singură dată (rename-proof) — redenumirea unui proiect nu mai creează duplicat. Eliminat duplicatul „Muzică și închinare” apărut din acest motiv
- fix(ui): footer mai compact (liste pe 2 coloane, spațiere redusă)

## 2026-07-19 (3)
- fix(slug): editarea titlului NU mai schimbă URL-ul (slug generat doar la creare) — repara problema de la redenumirea „Muzică”. Cache pagini redus la 60s (modificările din admin apar în ~1 minut, nu 1 oră)
- feat(cms): ecrane de editare prietenoase — etichete în română + text de ajutor pe fiecare câmp + grupare logică + ascunderea câmpului tehnic „slug”. Evenimentul simplificat (fără „type”, câmpuri de locație opționale = „doar dacă NU e la biserică”)
- chore: eliminat câmpul „type” de la evenimente și „order” de la proiecte (ordinea e oricum aleatoare). Destinatar nou pentru formularul de contact (configurabil din CMS)
- feat(ui): meniu reordonat logic (Program · Evenimente · Proiecte · Blog · Contact); footer reproiectat (mai compact, bloc identitate + adresă + social); proiectele de pe prima pagină se rotesc la refresh; „Corul bisericii” → etichetă „Dirijori de-a lungul timpului”
- feat(home): la Program se afișează doar Vineri + Sâmbătă + un rând elegant „Următorul program” cu ora (calculat din ora reală a vizitatorului)

## 2026-07-19 (2)
- fix(music): videourile aparțin acum FIECĂREI formații (nested în „ensemble"), nu unei liste globale legate prin „grup" — corul/Echo/soliștii își au propriile clipuri, intuitiv în CMS. Migrare unică a datelor + câmp global „videos" și „grup" (redundant) eliminate
- chore(cms): favicon-ul panoului de administrare = emblema site-ului, în alb-negru
- fix(smtp): parola SMTP mutată din CMS în variabila de mediu `SMTP_PASSWORD` (server, gitignored) — nu mai e vizibilă nicăieri: câmpul scos din content-type, coloana ștearsă din DB, absentă din API. TLS ales automat după port (465/587). Formular contact testat end-to-end (livrare OK)
- feat(roles): Editor și Author gestionează TOATE content-type-urile (creare/citire/editare/ștergere/publicare; Author doar conținut propriu, fără publicare) — mai puțin contul SMTP, care rămâne doar la Super Admin. Bootstrap idempotent, acoperă și tipurile viitoare. Fără acces la Setări pentru Editor/Author
- feat(home): sumar evenimente pe prima pagină (viitoare sau, dacă lipsesc, recente din arhivă) cu buton „Vezi toate evenimentele"

## 2026-07-19
- feat(url): linkuri curate cu slug (`/proiecte/amicus` în loc de `/proiecte/7-amicus`), partajate RO↔EN, cu redirect 301 de pe URL-urile vechi numerice; slug auto-generat din titlu (lifecycle) + editabil din CMS
- fix(i18n): reparat 404 pe paginile EN de detaliu (proiecte/evenimente/blog) — rezolvare după slug+limbă cu fallback pe RO; hreflang pe slug partajat
- feat(cms): audit Strapi aplicat — slug pe proiecte/evenimente/articole, nume+descrieri RO pe 10 content-types, `order` la Istoric, `title` la video, format hex la culori, tipuri media restrânse la imagini, harta de contact reparată (richtext→text + curățare date), regex prea strict scos de pe Facebook link, legătură RO↔EN „Ce credem", newline-uri reale în „Cine suntem" EN
- feat(ui): meniu „Despre noi" lizibil peste poze (text închis pe panou alb), Muzică & închinare cu 2 clipuri unul lângă altul (tot aleator), pagina Evenimente cu viitoare/trecute separate vizual + „vezi mai multe"
- feat(home): „Cine suntem" + card „Ce credem" (teaser cu „citește mai mult") în coloana din dreapta
- chore: șterse folderele vechi `backend/` + `frontend/` (aplicația pre-migrare, sursa problemelor de securitate din audit)

## 2026-07-18
- feat(aeo): AEO extrem — structured data îmbogățit (Church PlaceOfWorship cu contactPoint/employee/knowsLanguage/foundingDate/areaServed, tipizare WebPage/AboutPage/ContactPage/CollectionPage, servicii recurente Schedule pe /program, Speakable, Person pastor)
- feat(blog): blog editabil din CMS cu editor rich (text formatabil + poze din bibliotecă), randat automat cu tipografie „prose"; /blog + articole bilingve, BlogPosting JSON-LD
- feat(projects): secțiune „Proiecte" (Din grijă pentru tine, Masa caldă, AMiCUS) bilingvă cu pagini proprii de detalii; locație editabilă din CMS pe evenimente (folosită în Event JSON-LD)
- fix(ui): bara utilitară „Următorul program" DINAMIC (cel mai apropiat din orar, cu nume) — nu mai „slujbă"/sâmbătă hardcodat; secțiuni Proiecte + Blog pe homepage
- fix(seo): audit SEO/AEO adversarial (workflow) + reparații — comutator limbă RO reparat (nu mai /en/ro→404), descriere meta home RO corectată (era timestamp), hreflang evenimente reciproc pe perechea reală RO↔EN + 404 pe URL-uri fantomă, next/image pe copertă (anti-CLS), skip-link uniform, ierarhie headings, a11y/i18n (aria, alt, form required), og:site_name/description localizate EN
- feat(privacy): banner cookie consent UE (RO/EN) — Google Analytics se încarcă DOAR după accept (gated pe `NEXT_PUBLIC_GA_ID`); user Super Admin creat în Strapi
- feat(i18n): site bilingv RO+EN — RO la rădăcină, EN la /en (rutare `app/[lang]` + middleware), selector RO·EN în header, hreflang ro/en/x-default + canonical per pagină, sitemap bilingv; tot textul tradus (interfață via dicționar + conținut CMS via Strapi i18n cu fallback RO); date/zile localizate. Fix: middleware forțează http pe rewrite (proxy https→server http dădea 500)
- feat(email): SMTP configurabil integral din CMS (host/port/user/parolă/from/destinatar) + buton „Trimite e-mail de test" în panou; formularul de contact trece prin Strapi (parola nu ajunge niciodată în browser), token intern între Next↔Strapi, honeypot anti-spam; mesajele merg la adresa configurată în CMS
- feat(prima-vizita): pagină nouă „Prima ta vizită" editabilă din CMS (intro, carduri highlight cu iconițe, întrebări frecvente) — răspunde newcomerilor (program, parcare, ținută, copii, limbă), FAQPage + BreadcrumbList JSON-LD, bandă „ești nou?" pe homepage, link în meniu și footer
- feat(youtube): integrare LIVE + predici pe site — banner + player încorporat când e live (detecție eficientă via RSS + videos.list), secțiune „Transmisiuni recente" cu redare în modal (lite-embed rapid), JSON-LD VideoObject pentru SEO/AEO
- feat(ui): hero viu (imagine optimizată + Ken Burns + gradient de brand + săgeată scroll), next/image AVIF/WebP peste tot, scroll-reveal la secțiuni, micro-interacțiuni pe carduri
- feat(gallery): galerie masonry modernă cu lightbox (zoom, swipe pe telefon, tastatură, contor), alt text pentru SEO
- fix(program): corectat orele — Vineri 20:00, Serviciu Divin Sâmbătă seara 18:00
- content: recuperate toate cele 38 de fotografii reale în galerie din sursa veche
