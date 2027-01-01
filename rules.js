// Huskeregler for the Øvelser areas (Dansk retskrivning, 7. klasse). Shown on the
// Øvelser page and from the 📘 button inside a practice round (not during a Tjek).
// Each rule: h = heading, t = the rule in plain words, ex = examples (✓ right, ✗ wrong).
export const RULES = {
  'nutids-r': {
    icon: '⏱️',
    rules: [
      { h: 'To udsagnsord i samme sætning: 3 trin', t: '1) Find alle udsagnsordene og sæt streg under dem. 2) Se på ordet lige før hvert af dem: står der at, kan, skal, vil, må, bør, tør eller gider, er det at-formen – ingen r. Der kan godt stå et lille ord imellem (vil gerne blive, skal nok huske). Står der en person (jeg, han, man, læreren), er det nutid – r. 3) I tvivl: sæt "spise" ind. Du kan ikke høre r\'et, når du taler, så lyt ikke efter det.', ex: ['✓ Han prøver at huske det, når han skriver.', '✓ Min søster spørger, om hun må låne min cykel.', '✓ Vi vil gerne blive, fordi det regner.', '✗ Hun skal nok husker det.'] },
      { h: 'Nutid har r – at-formen har ikke', t: 'Udsagnsord i nutid ender på -r. Navnemåden (at-formen) har intet r.', ex: ['✓ Jeg lærer fransk.', '✓ Jeg vil gerne lære fransk.'] },
      { h: 'Jeg-testen', t: 'Kan du sætte "jeg" foran ordet, skal det have r. Kan du sætte "at" foran, skal det ikke.', ex: ['jeg kører → han kører', 'at køre → vi skal køre'] },
      { h: 'Spise-testen', t: 'Skift ordet ud med "spise" eller "løbe". Siger du "spiser", skal der r på. Siger du "spise", skal der ikke.', ex: ['Han (spiser) lærer ikke noget → lærer', 'Hun begynder at (spise) kede sig → kede'] },
      { h: 'Efter kan, skal, vil, må, bør, tør, gider', t: 'Efter de små hjælpeudsagnsord kommer navnemåden – uden r. Også når der står et ord imellem: vil gerne, skal nok, kan ikke.', ex: ['✓ Du skal huske det.', '✗ Du skal husker det.'] },
      { h: 'Ord bundet sammen med "og"', t: 'To udsagnsord med "og" imellem har samme form. Er det første nutid, er det andet også nutid. Hører de til kan, skal, vil osv., har ingen af dem r.', ex: ['✓ Han sidder og tegner.', '✓ Vil du gå og hente avisen?', '✗ Vil du gå og henter avisen?'] },
      { h: 'Ordrer har ikke r', t: 'Når man siger til nogen, hvad de skal gøre (bydeform), har ordet intet r. Det er at-formen uden det sidste e, eller hele at-formen.', ex: ['✓ Kom her!', '✓ Husk din madpakke!', '✓ Lad være!', '✗ Husker din madpakke!'] },
      { h: 'Pas på: en lærer', t: 'Navneordet "en lærer" (personen) staves ligesom udsagnsordet "han lærer". Tjek om det er en person eller en handling.', ex: ['Læreren lærer os fransk.'] },
    ],
  },
  forveksling: {
    icon: '🔀',
    rules: [
      { h: 'for eller får', t: '"får" kommer af at få (eller er dyret). "for" er et lille forholdsord.', ex: ['✓ Jeg får en is.', '✓ Tak for mad.', '✓ Vi kom for sent.'] },
      { h: 'ad eller af', t: '"ad" bruges om vej og retning – ofte efter op, ned, ud, ind. "af" fortæller hvem der gør noget, hvad noget er lavet af, eller hvorfra.', ex: ['✓ Han løb ned ad trappen.', '✓ Vi gik ad stien.', '✓ Bogen er skrevet af en dansk forfatter.', '✓ Et bord af træ.'] },
      { h: 'nogen eller nogle', t: '"nogen" bruges i spørgsmål, efter ikke, og om én ukendt person. "nogle" bruges om et vist antal i en almindelig sætning. Tip: kan du sige "nogle få"? Så er det nogle.', ex: ['✓ Er der nogen hjemme?', '✓ Der var ikke nogen.', '✓ Jeg har nogle gode venner.'] },
      { h: 'ligge eller lægge', t: 'At ligge = være i ro (ligger – lå – har ligget). At lægge = anbringe noget (lægger – lagde – har lagt). Man lægger noget, og bagefter ligger det.', ex: ['✓ Bogen ligger på bordet.', '✓ Jeg lægger bogen på bordet.', '✓ Jeg lagde den der i går.'] },
      { h: 'sin eller hans/hendes', t: '"sin/sit/sine" peger tilbage på grundleddet i samme sætning. "hans/hendes" er en andens. "sin" kan aldrig stå i selve grundleddet.', ex: ['✓ Carl tog sin cykel. (Carls egen)', '✓ Carl tog hans cykel. (en andens)', '✓ Hans egen cykel var punkteret.'] },
      { h: 'vil eller ville', t: '"vil" er nutid. "ville" er datid – eller noget man ønsker.', ex: ['✓ Jeg vil gerne med i dag.', '✓ Jeg ville gerne have været med i går.'] },
      { h: 'når eller nå', t: '"når" fortæller hvornår. "nå" er at nå noget – eller et udbrud.', ex: ['✓ Når jeg kommer hjem, spiser vi.', '✓ Vi skal nå bussen.'] },
    ],
  },
  sammen: {
    icon: '🔗',
    rules: [
      { h: 'Sammensatte navneord: ét ord', t: 'To navneord, der danner ét nyt ord, skrives sammen. Test: kan du bøje det som ét ord (skoletasken), er det ét ord.', ex: ['✓ fodboldbane, skoletaske, tandbørste', '✗ fodbold bane'] },
      { h: 'Faste udtryk: to ord', t: 'Mange små udtryk med i, til og for skrives i to ord.', ex: ['i dag, i morgen, i aften, i går', 'til sidst, i forvejen, i alt, i gang, i stykker', 'for eksempel, for resten'] },
      { h: 'Nogle småord er ét ord', t: 'En del biord skrives sammen. Dem skal man lære som ordbilleder.', ex: ['alligevel, bagefter, udefra, overhovedet, efterhånden, derfor'] },
      { h: 'Betydningen kan skifte', t: 'Nogle gange findes både ét og to ord – med forskellig betydning.', ex: ['Jeg forstår det overhovedet ikke. (= slet)', 'Bolden fløj over hovedet på ham.', 'en grovsmed (fag) – en grov smed (en smed, der er grov)'] },
      { h: 'I tvivl?', t: 'Slå ordet op i Retskrivningsordbogen (ro.dsn.dk). Står det som ét opslagsord, er det ét ord.', ex: [] },
    ],
  },
  boejning: {
    icon: '🧩',
    rules: [
      { h: 'Fire former af udsagnsord', t: 'at-form – nutid – datid – har-form. Lær de uregelmæssige i rækken.', ex: ['at holde – holder – holdt – har holdt', 'at finde – finder – fandt – har fundet', 'at løbe – løber – løb – har løbet', 'at drikke – drikker – drak – har drukket'] },
      { h: 'Regelmæssige: -ede/-et eller -te/-t', t: 'De fleste udsagnsord bøjes på en af to måder.', ex: ['at arbejde – arbejdede – har arbejdet', 'at køre – kørte – har kørt'] },
      { h: 'Datid alene – har/er + tillægsform', t: 'Står udsagnsordet alene i datid, bruges datidsformen. Efter har, er eller blev bruges tillægsformen.', ex: ['✓ Han sagde ingenting.', '✓ Han har sagt det.', '✓ Bilen er kørt.'] },
      { h: '-ende eller -ene', t: '-ende kommer af et udsagnsord og beskriver, hvordan noget sker. -ene er navneord i flertal bestemt form.', ex: ['✓ De kom grinende ind.', '✓ Børnene, eleverne, bøgerne'] },
      { h: 'Navneord i flertal', t: 'Nogle navneord bøjes uregelmæssigt. Engelske låneord får dansk flertal.', ex: ['et museum – museer', 'et barn – børn', 'en fod – fødder', 'en computer – computere'] },
      { h: 'I tvivl?', t: 'Retskrivningsordbogen viser bøjningen lige efter opslagsordet.', ex: [] },
    ],
  },
  komma: {
    icon: '✒️',
    rules: [
      { h: '1. Mellem to helsætninger', t: 'Sæt komma mellem to helsætninger – også foran og, men, eller og for, når der kommer et nyt grundled og udsagnsled.', ex: ['✓ Jeg ville gerne med, men jeg var syg.', '✓ Mor laver mad, og far dækker bord.'] },
      { h: '2. Efter en ledsætning, der står først', t: 'Begynder sætningen med en ledsætning, skal der komma efter den. Ledsætninger starter ofte med da, når, hvis, fordi, selvom, mens, efter at.', ex: ['✓ Da vi kom hjem, var maden klar.', '✓ Hvis det regner, bliver vi inde.'] },
      { h: '3. Om indskud', t: 'Sæt komma før og efter en forklarende tilføjelse midt i sætningen.', ex: ['✓ Min bror, Victor, går i 5. klasse.'] },
      { h: '4. I opremsninger', t: 'Sæt komma mellem leddene – men ikke foran det sidste og.', ex: ['✓ Vi købte æbler, pærer og bananer.', '✗ æbler, pærer, og bananer'] },
      { h: 'Intet komma, når grundleddet deles', t: 'Har to udsagnsled samme grundled, sættes der ikke komma foran og.', ex: ['✓ Hun løb hurtigt og vandt løbet.', '✗ Hun løb hurtigt, og vandt løbet.'] },
      { h: 'Kryds og bolle', t: 'Find grundled (kryds) og udsagnsled (bolle). Er der to sæt, er der som regel to sætninger – og så skal der ofte komma imellem.', ex: ['Jeg (x) ringede (o), men ingen (x) svarede (o).'] },
      { h: 'Startkomma', t: 'Komma foran en ledsætning (startkomma) er valgfrit. Vælg én måde og hold den i hele teksten – spørg din lærer, hvad klassen bruger.', ex: ['Jeg håber at du kommer. / Jeg håber, at du kommer.'] },
    ],
  },
  laaneord: {
    icon: '🌍',
    rules: [
      { h: 'sj-lyden kan staves på fire måder', t: 'Ord fra fransk og engelsk beholder ofte deres egen stavning, selv om vi siger sj.', ex: ['ch: chef, chauffør, chokolade, charme, chance, champignon', 'g: genre, geni, gelé, genert, garage', 'j: journalist, journal, jalousi, jonglere', 'sj: sjov, sjælden, sjusket (danske ord)'] },
      { h: 'Franske endelser', t: 'Franske ord har ofte -age, -ør/-eur, -é eller -ance.', ex: ['garage, chauffør, gelé, idé, chance'] },
      { h: 'Lær dem som ordbilleder', t: 'Der er ingen fast regel for, hvornår det er ch, g eller j. Skriv de svære ord ned, og slå op, når du er i tvivl.', ex: [] },
    ],
  },
  ordbog: {
    icon: '📖',
    rules: [
      { h: 'Alfabetet slutter med æ, ø, å', t: '… v w x y z æ ø å. Sammenlign bogstav for bogstav, til de er forskellige.', ex: ['bade – bage – bane', 'zebra – æble – øre – åre'] },
      { h: 'Det korteste først', t: 'Er begyndelsen ens, står det korteste ord først.', ex: ['leg – lege – lejr', 'ski – skib – skjorte'] },
      { h: 'Slå op under grundformen', t: 'Udsagnsord i at-formen, navneord i ental, tillægsord i grundformen.', ex: ['gik → gå', 'skrev → skrive', 'børnene → barn', 'største → stor'] },
      { h: 'Hvad ordbogen fortæller', t: 'Retskrivningsordbogen viser stavning, bøjning og orddeling. Den må bruges til prøven – brug den, når du er i tvivl.', ex: ['ro.dsn.dk'] },
    ],
  },
};
