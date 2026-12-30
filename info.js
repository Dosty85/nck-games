/* ===== PRAVIDLA A NEJASNOSTI: klíč je id hry z GAMES =====
   Piš vlastními slovy, texty z pravidel nekopíruj. src: 'rules' = pravidla, 'faq' = FAQ vydavatele, 'table' = domluva u stolu. */
const MINDOK = 'https://mindok.cz/wp-content/uploads/2024/01/nakridlechdraku-pravidlacz-web.pdf', STONE = 'https://stonemaiergames.com/games/wyrmspan/rules-faq/';
const INFO = {
  wyrmspan: {
    src: { rules: { cs: MINDOK, en: STONE }, faq: STONE },
    links: [
      [{ cs: 'Česká pravidla (PDF, MindOK)', en: 'Rulebook and FAQ (Stonemaier Games)' }, { cs: MINDOK, en: STONE }],
      [{ cs: 'Anglická pravidla a FAQ (Stonemaier Games)', en: 'Czech rulebook (PDF, MindOK)' }, { cs: STONE, en: MINDOK }],
      [{ cs: 'Vyhledávač karet Wyrmsearch', en: 'Wyrmsearch card search' }, 'https://navarog.github.io/wyrmsearch/']
    ],
    rules: [
      [{ cs: 'Průběh hry', en: 'How the game runs' }, [
        { cs: 'Hrají se 4 kola. Kdo je na tahu, udělá jednu akci, a pokračuje se po směru hodinových ručiček.', en: 'There are 4 rounds. On your turn you take one action, then play passes clockwise.' },
        { cs: 'Kdo spasuje, už v tomto kole netáhne. Kolo končí, když spasují všichni.', en: 'Once you pass, you take no more turns that round. The round ends when everyone has passed.' },
        { cs: 'Do každého kola vstupuješ s příjmem 6 mincí a 1 vejce. Co ti zbylo, to si necháváš.', en: 'Every round gives you 6 coins and 1 egg on top of whatever you kept.' }]],
      [{ cs: 'Tři akce, každá za 1 minci', en: 'Three actions, 1 coin each' }, [
        { cs: 'Vyhloubit komoru: kartu jeskyně dej na první volné místo zleva. Třetí sloupec stojí navíc 1 vejce, čtvrtý 2.', en: 'Excavate: put a cave card on the first free space from the left. Column three costs 1 extra egg, column four costs 2.' },
        { cs: 'Přilákat draka: patří do první volné vyhloubené komory v jeskyni, která mu vyhovuje. K minci zaplať cenu z karty.', en: 'Entice: the dragon goes into the first free excavated space of a cave that suits it. Pay the cost on the card as well as the coin.' },
        { cs: 'Prozkoumat jeskyni: průzkumník jde zleva doprava a spouští efekty. Druhá návštěva téže jeskyně v kole stojí navíc 1 vejce, třetí 2 a víc jich být nesmí.', en: 'Explore: your adventurer walks left to right and triggers effects. A second visit to the same cave in a round costs 1 extra egg, a third costs 2, and three is the limit.' }]],
      [{ cs: 'Limity a výměna', en: 'Limits and trading' }, [
        { cs: 'Na konci svého tahu smíš mít nejvýš 9 mincí, 9 karet a 9 zdrojů. Přebytek odhoď.', en: 'At the end of your turn you may hold up to 9 coins, 9 cards and 9 resources. Discard the rest.' },
        { cs: 'Kdykoli můžeš vyměnit 2 zdroje za 1 jiný.', en: 'You may trade any 2 resources for 1 other at any time.' }]],
      [{ cs: 'Konec kola', en: 'End of a round' }, [
        { cs: 'Ukliď mince a vejce utracené za akce, proveď efekty na konci kola a vyhodnoť veřejný úkol.', en: 'Clear the coins and eggs spent on actions, resolve end-of-round effects, then score the public objective.' },
        { cs: 'Body za úkoly se sčítají až na konci hry.', en: 'Objective points are only added up at the end of the game.' }]],
      [{ cs: 'Dračí bratrstvo', en: 'Dragon Guild' }, [
        { cs: 'Kámen obchází desku a odměnu dostaneš i za políčko, které přeskočíš.', en: 'Your marker circles the board, and you collect rewards even from spaces it moves past.' },
        { cs: 'Na hnědém políčku umístíš jednu ze 4 kostiček na volné místo bratrstva.', en: 'On a brown space you place one of your 4 cubes on a free spot of the guild.' }]],
      [{ cs: 'Konec hry', en: 'End of the game' }, [
        { cs: 'Po 4. kole sečtěte body. Všechny kategorie najdeš v záložce Body.', en: 'After round 4, add up the points. Every category is on the Scores tab.' }]]
    ],
    faq: [
      ['rules', { cs: 'Co když je ve veřejném úkolu shoda?', en: 'What if players tie on a public objective?' }, { cs: 'Všichni se stejným výsledkem berou plné body za to místo, nic se nedělí. Další hráč bere hned následující místo: po dvou prvních je druhý.', en: 'Everyone tied gets full points for that place, with no splitting. The next player takes the very next place: after two firsts comes second.' }],
      ['rules', { cs: 'Dostanu body za úkol, když v něm nemám nic?', en: 'Do I score an objective if I have none of it?' }, { cs: 'Ne. Bez jediného požadovaného prvku je to za 0, i kdybys skončil na bodovaném místě.', en: 'No. Without at least one of the required things you score 0, even if your place would be worth points.' }],
      ['rules', { cs: 'Kdy se kontroluje limit 9: po každém tahu, nebo až na konci kola?', en: 'When is the limit of 9 checked: after every turn or at the end of the round?' }, { cs: 'Po každém tvém tahu, ještě než hraje další hráč. Nečeká se na konec jednoho ze 4 kol. Během svého tahu a mezi svými tahy můžeš mít víc, na konci svého tahu ale přebytek odhodíš. Limit platí zvlášť pro mince, karty v ruce a zdroje.', en: 'After each of your own turns, before the next player goes. It does not wait for the end of one of the 4 rounds. You may go over 9 during your turn and between your turns, but at the end of your turn you discard the excess. Coins, cards in hand and resources each have their own limit.' }],
      ['rules', { cs: 'Jak se počítají zbytky na konci?', en: 'How do leftovers score?' }, { cs: 'Karty v ruce a volné zdroje sečti dohromady, každé 4 kusy jsou 1 bod a zbytek propadá. Mince jdou zvlášť, 1 bod za každou.', en: 'Add cards in hand and loose resources together: every 4 items make 1 point and the remainder is lost. Coins are separate, 1 point each.' }],
      ['rules', { cs: 'Kolik bodů má zasunutý drak?', en: 'What is a tucked dragon worth?' }, { cs: 'Jako každá zasunutá karta 1 bod. Body vytištěné na něm neplatí a do rozhodování remízy se nepočítá.', en: 'One point, like any tucked card. Its printed points do not count, and neither does it count for the tiebreaker.' }],
      ['rules', { cs: 'Kdo vyhraje při stejném počtu bodů?', en: 'Who wins a tie?' }, { cs: 'Ten, kdo má na desce víc vyložených draků. Když ani to nerozhodne, o vítězství se dělíte.', en: 'Whoever has more visible dragons on their mat. If that is level too, you share the victory.' }],
      ['faq', { cs: 'Musím schopnost draka použít?', en: 'Do I have to use a dragon’s ability?' }, { cs: 'Většinou ne. Výjimkou jsou schopnosti, které dávají něco všem: ty se spustí vždy, ale každý se za sebe rozhodne, jestli je využije.', en: 'Usually not. The exception is abilities that give something to everyone: they always trigger, but each player decides whether to use them.' }],
      ['faq', { cs: 'Kolikrát smím výměnu na kartě provést?', en: 'How often may I use a conversion on a card?' }, { cs: 'Jen tolikrát, kolik karta uvádí. Když neříká nic, tak jednou.', en: 'Only as many times as the card says. If it says nothing, once.' }],
      ['faq', { cs: 'Co stojí akce „zdarma“ nebo se slevou?', en: 'What do I pay for a free or discounted action?' }, { cs: 'Minci za akci neplatíš. U draka se sleva týká jen ceny na kartě, u jeskyně jen vajec za třetí a čtvrtý sloupec. Nepovinné příplatky zaplatíš celé.', en: 'You skip the action’s coin. For a dragon, the discount covers only the printed cost; for a cave, only the eggs for columns three and four. Optional extras are paid in full.' }],
      ['faq', { cs: 'Co znamená „v této jeskyni“?', en: 'What does “in this cave” mean?' }, { cs: 'Jednu řadu na tvé desce, ne celou desku.', en: 'One row of your mat, not the whole mat.' }],
      ['faq', { cs: 'Zasunu draka a mám získat jeho zdroj. Všechny?', en: 'I tuck a dragon and gain a resource from its cost. All of them?' }, { cs: 'Jen jeden, a to maso, mléko, krystal nebo zlato z jeho ceny. Mince ani vejce to být nemůže.', en: 'Just one: meat, milk, crystal or gold from its cost. It cannot be a coin or an egg.' }],
      ['faq', { cs: 'Kolikrát dostanu bonus mláděte „do třetice“?', en: 'How often does a hatchling’s third-item bonus trigger?' }, { cs: 'Jednou za hru u každého mláděte, při třetím kusu. U šestého už ne.', en: 'Once per game for each hatchling, on the third item. Not again on the sixth.' }],
      ['faq', { cs: 'Smím zasouvat nebo ukládat i na cizí draky?', en: 'Can I tuck or cache on other players’ dragons?' }, { cs: 'Ne. „Libovolný drak“ je kterýkoli na tvé vlastní desce.', en: 'No. “Any dragon” means any dragon on your own mat.' }],
      ['faq', { cs: 'Co se stane, když dojdu na konec jeskyně?', en: 'What happens when I reach the end of a cave?' }, { cs: 'Průzkumník se vrátí do základního tábora a tvůj tah končí.', en: 'Your adventurer returns to Base Camp and your turn is over.' }],
      ['rules', { cs: 'Došly mi kostičky bratrstva. Hýbu kamenem dál?', en: 'I am out of guild cubes. Does my marker still move?' }, { cs: 'Ano, a odměny z políček dostáváš dál. Jen už nic neumisťuješ.', en: 'Yes, and you still collect rewards from the spaces. You just place nothing more.' }]
    ]
  }
};
function showInfo(game, view) {
  const $ = id => document.getElementById(id), d = INFO[game.id], v = d ? view : 'score', src = { rules: t('srcRules'), faq: t('srcFaq'), table: t('srcTable') };
  $('tabs').hidden = !d; $('sheet').hidden = v !== 'score'; $('info').hidden = v === 'score';
  if (!d) return;
  $('tabs').innerHTML = [['score', '', 'tabScore'], ['rules', '-rules', 'tabRules'], ['faq', '-faq', 'tabFaq']].map(([k, h, n]) => `<a href="#${game.id}${h}"${k === v ? ' aria-current="page"' : ''}>${t(n)}</a>`).join('');
  const links = `<h2>${t('official')}</h2><ul class="links">${d.links.map(([n, u]) => `<li><a href="${L(u)}">${L(n)}</a></li>`).join('')}</ul>`;
  $('info').innerHTML = v === 'rules' ? `<p>${t('rulesNote')}</p>` + d.rules.map(([h, li]) => `<h2>${L(h)}</h2><ul>${li.map(x => `<li>${L(x)}</li>`).join('')}</ul>`).join('') + links
    : v === 'faq' ? `<p>${t('faqNote')}</p>` + d.faq.map(([s, q, a]) => `<details><summary>${L(q)}</summary><p>${L(a)}</p>${d.src[s] ? `<a class="src" href="${L(d.src[s])}">${src[s]}</a>` : `<span class="src">${src[s]}</span>`}</details>`).join('') + links : '';
  if (v !== 'score') document.title = `${L(game.name)} – ${t(v === 'rules' ? 'tabRules' : 'tabFaq')}`;
}
