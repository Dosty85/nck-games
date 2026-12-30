# games.nck.cz

Bodovací tabulky pro deskové hry s vyhlášením vítěze. Statický web bez sestavení a databáze (wrangler v `package.json` slouží jen k náhledu a nasazení), kořen webu je kořen repozitáře.

## Spuštění

V kořeni spusťte `npm ci` a `npm run dev`, pak otevřete http://127.0.0.1:7130/ (stejně jako na Cloudflare). Bez Node stačí `python -m http.server 7130 --bind 127.0.0.1`, jen nebudou fungovat adresy jako `/wyrmspan`. Port 7130 je pevný z registru portů, nepoužívejte výchozí 8080.

## Nasazení

Web běží na https://games.nck.cz jako Cloudflare Worker `games` (jen statické soubory). Push do `master` ho nasadí přes Cloudflare Workers Builds podle `wrangler.jsonc`, ručně jde totéž příkazem `npm run deploy`. Verze wrangleru je v `package.json` pevná, aby nasazení dopadlo vždy stejně. Co se nenahrává (README, LICENSE, `.git`…), určuje `.assetsignore`, nový soubor mimo web tam proto přidejte.

Doména je napojená **routou** `games.nck.cz/*`, ne vlastní doménou. Všechny adresy `*.nck.cz` sdílí jeden certifikát a `"custom_domain": true` by v Chromu rozbilo ostatní weby na nck.cz (podrobnosti v repu nck, `docs/operations.md`).

## Soubory

- `index.html` – kostra stránky (seznam her, tabulka, vyhlášení)
- `games.js` – kresby draků a pole `GAMES` s bodovacími tabulkami
- `i18n.js` – texty rozhraní česky a anglicky
- `info.js`, `info.css` – pravidla a nejasnosti
- `app.js`, `style.css` – chování a vzhled

Rozepsaná partie zůstává v localStorage prohlížeče na dané doméně. Při změně domény se nepřenese.

## Přidání hry

1. Přidejte záznam do pole `GAMES` v `games.js`. Popis řádků a voleb je v komentáři nad ním.
2. Texty pište ve všech jazycích z `i18n.js`.
3. Pravidla a nejasnosti přidejte do `INFO` v `info.js` pod stejné `id`.
4. Ověřte hru na mobilu přes seznam i přímo přes `#id`.
