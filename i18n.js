/* ===== JAZYKY: nový jazyk = nový blok tady a stejný kód jazyka u textů v GAMES ===== */
const cz = n => n + ' ' + (n === 1 ? 'bod' : n > 1 && n < 5 ? 'body' : 'bodů');
const nth = n => n + (n % 100 > 10 && n % 100 < 14 ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] || 'th');
const TEXT = {
  cs: { language: 'Čeština',
    all: 'Všechny hry', list: 'Deskové hry', lede: 'Vyber hru, zapiš body a vyhlas vítěze.', live: 'Průběžné výsledky', copy: 'Kopírovat výsledek', copied: 'Zkopírováno', nocopy: 'Nepovedlo se', round: 'Nové kolo', undo: 'Vrátit zpět', announce: 'Vyhlásit vítěze', standing: 'Průběžné pořadí', stored: 'Rozepsaná partie zůstává uložená jen v tomto prohlížeči.',
    color: 'Barva draka', addp: 'Přidat hráče', full: n => 'Víc než ' + n + ' hráčů hrát nemůže', done: 'Hotovo', remove: 'Odebrat hráče', removeX: n => 'Odebrat: ' + n, gone: n => n + ' už nehraje.', players: 'Hráči', player: n => 'Hráč ' + n, nameOf: n => 'Jméno hráče ' + n, dragon: n => ['Červený', 'Zelený', 'Fialový', 'Žlutý', 'Modrý'][n] + ' drak', swap: n => 'vyměnit barvu, má ji ' + n,
    faceTip: 'Klepnutí nabídne barvy, podržení přesune sloupec', faceAria: n => 'Změnit draka, ' + n + '. Šipky vlevo a vpravo přesunou sloupec.', total: 'Celkem', points: cz, and: ' a ', scoring: n => n + ' – bodování',
    fresh: 'Nové kolo. Hráče můžeš nahoře přidat i odebrat.', empty: 'Nejdřív zapiš nějaké body.', tie: r => 'O první místo je shoda. Doplň řádek „' + r + '“, nebo klepni znovu.',
    ceremony: 'Vyhlášení výsledků', close: 'Zavřít', back: 'Zpět k bodům', replay: 'Přehrát znovu', mute: 'Vypnout zvuk', unmute: 'Zapnout zvuk', who: 'Kdo se vylíhne jako vítěz?', showWin: 'Odhalit vítěze', showTwo: p => 'Odhalit ' + p + '. místo a vítěze', show: p => 'Odhalit ' + p + '. místo', tense: 'Chvilka napětí', guess: 'Kdo to bude?', winnerIs: 'A vítězem se stává…', place: p => p + '. místo',
    winTop: m => m > 1 ? 'O vítězství se dělí' : 'Vítězí', win: (n, m) => m > 1 ? 'O vítězství se dělí ' + n : 'Vítězí ' + n + '!',
    showBoard: 'Zobrazit celé pořadí', board: 'Konečné pořadí', tabScore: 'Body', tabRules: 'Pravidla', tabFaq: 'Nejasnosti', official: 'Oficiální zdroje', srcRules: 'Pravidla', srcFaq: 'FAQ vydavatele', srcTable: 'Domluva u stolu', rulesNote: 'Tahák vlastními slovy. Když se liší od oficiálních pravidel, platí ta oficiální.', faqNote: 'U každé odpovědi je vidět, odkud pochází.' },
  en: { language: 'English',
    all: 'All games', list: 'Board games', lede: 'Pick a game, enter the scores and reveal the winner.', live: 'Live standings', copy: 'Copy result', copied: 'Copied', nocopy: 'Could not copy', round: 'New round', undo: 'Undo', announce: 'Reveal the winner', standing: 'Live standings', stored: 'A game in progress is saved only in this browser.',
    color: 'Dragon colour', addp: 'Add player', full: n => 'No more than ' + n + ' players can play', done: 'Done', remove: 'Remove player', removeX: n => 'Remove: ' + n, gone: n => n + ' has left the game.', players: 'Players', player: n => 'Player ' + n, nameOf: n => 'Name of player ' + n, dragon: n => ['Red', 'Green', 'Purple', 'Yellow', 'Blue'][n] + ' dragon', swap: n => 'swap colours with ' + n,
    faceTip: 'Tap to pick a colour, hold to move the column', faceAria: n => 'Change dragon, ' + n + '. Left and right arrows move the column.', total: 'Total', points: n => n + (n === 1 ? ' point' : ' points'), and: ' and ', scoring: n => n + ' score sheet',
    fresh: 'New round. You can add or remove players at the top.', empty: 'Enter some points first.', tie: r => 'There is a tie for first place. Fill in “' + r + '”, or tap again.',
    ceremony: 'Results ceremony', close: 'Close', back: 'Back to scores', replay: 'Replay', mute: 'Sound off', unmute: 'Sound on', who: 'Who will hatch as the winner?', showWin: 'Reveal the winner', showTwo: p => 'Reveal ' + nth(p) + ' place and the winner', show: p => 'Reveal ' + nth(p) + ' place', tense: 'Hold your breath', guess: 'Who will it be?', winnerIs: 'And the winner is…', place: p => nth(p) + ' place',
    winTop: m => m > 1 ? 'A shared victory' : 'The winner', win: (n, m) => m > 1 ? n + ' share the victory' : n + ' wins!',
    showBoard: 'Show the full ranking', board: 'Final ranking', tabScore: 'Scores', tabRules: 'Rules', tabFaq: 'FAQ', official: 'Official sources', srcRules: 'Rulebook', srcFaq: 'Publisher FAQ', srcTable: 'House rule', rulesNote: 'A summary in our own words. Where it differs from the official rules, the official rules win.', faqNote: 'Each answer shows where it comes from.' }
};
let lang = 'en';
const t = (k, ...a) => { const x = TEXT[lang][k] ?? TEXT.en[k]; return typeof x === 'function' ? x(...a) : x; };
const L = x => x && typeof x === 'object' ? x[lang] ?? x.en : x || ''; // text hry v aktuálním jazyce
