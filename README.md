# games.nc.cz

Statický web pro hry a herní pomůcky. Kořen webu je kořen repozitáře. Stačí webový server s podporou index.html, bez sestavení a databáze.

## Spuštění

V kořeni spusťte `npx wrangler dev` a otevřete http://127.0.0.1:7130/ (stejně jako na Cloudflare). Bez Node stačí `python -m http.server 7130 --bind 127.0.0.1`. Port 7130 je pevný z registru portů, nepoužívejte výchozí 8080.

## Nasazení

Web běží na https://games.nck.cz jako Cloudflare Worker `games` (jen statické soubory). Nasazuje se z kořene příkazem `npx wrangler deploy` podle `wrangler.jsonc`. Co se nenahrává (README, LICENSE, `.git`…), určuje `.assetsignore`, nový soubor mimo web tam proto přidejte.

Doména je napojená **routou** `games.nck.cz/*`, ne vlastní doménou. Všechny adresy `*.nck.cz` sdílí jeden certifikát a `"custom_domain": true` by v Chromu rozbilo ostatní weby na nck.cz (podrobnosti v repu nck, `docs/operations.md`).

## Obsah

- [Rozcestník](index.html)
- [Na křídlech draků](na-kridlech-draku/index.html) – kalkulačka pro 2–5 hráčů, vyhlášení bez bodů a závěrečná tabulka. Data zůstávají v localStorage prohlížeče na dané doméně. Při změně domény se nepřenesou.

## Přidání hry

1. Vytvořte adresář s krátkým názvem bez diakritiky, například `nova-hra/index.html`.
2. Vložte do něj i vlastní styly, skripty a obrázky. Používejte relativní cesty a samostatný klíč localStorage.
3. Přidejte odkaz na `../` zpět na rozcestník a kartu hry do kořenového index.html.
4. Ověřte otevření hry přímo přes její adresu i přes rozcestník a návrat na mobilu.

Zdroj kalkulačky vychází z verze 34ed5a65ae921e2ab3db45c447ed43c1aa4e519c původního webu. Konfigurace původního hostingu sem nepatří.
