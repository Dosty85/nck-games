# games.nc.cz

Statický web pro hry a herní pomůcky. Kořen webu je kořen repozitáře. Stačí webový server s podporou index.html, bez sestavení a databáze.

## Spuštění

V kořeni spusťte `python -m http.server 8080` a otevřete http://localhost:8080/.

## Obsah

- [Rozcestník](index.html)
- [Na křídlech draků](na-kridlech-draku/index.html) – kalkulačka pro 2–5 hráčů, vyhlášení bez bodů a závěrečná tabulka. Data zůstávají v localStorage prohlížeče na dané doméně. Při změně domény se nepřenesou.

## Přidání hry

1. Vytvořte adresář s krátkým názvem bez diakritiky, například `nova-hra/index.html`.
2. Vložte do něj i vlastní styly, skripty a obrázky. Používejte relativní cesty a samostatný klíč localStorage.
3. Přidejte odkaz na `../` zpět na rozcestník a kartu hry do kořenového index.html.
4. Ověřte otevření hry přímo přes její adresu i přes rozcestník a návrat na mobilu.

Zdroj kalkulačky vychází z verze 34ed5a65ae921e2ab3db45c447ed43c1aa4e519c původního webu. Konfigurace původního hostingu sem nepatří.
