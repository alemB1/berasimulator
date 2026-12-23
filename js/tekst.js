// SVI TEKSTOVI I PODEŠAVANJA. Ovdje mijenjaj fore, ne moraš dirati ostalo.
// Font ima: A-Z, ČĆŽŠĐ, brojeve i . , ! ? : ; - + ' " / ( ) % *  (sve se ispisuje velikim slovima)

const POSTAVKE = {
  pocetak: 16 * 60,      // 16:00 stiže poruka
  kafa: 17 * 60,         // 17:00 je kafa
  voznja: 15,            // minuta vožnje od Divičana do Jajca
  kazna: 6,              // minuta izgubljeno kad zezneš zadatak
  minutaPoSekundi: 1,    // koliko brzo ide sat (veće = teže)
  obicnih: 4,            // običnih zadataka po partiji
  apsurdnih: 2,          // apsurdnih zadataka po partiji
};

// Svaki razgovor je lista [KO, ŠTA KAŽE]. Jedna rečenica neka bude do 70-ak znakova.
// Gdje ima više verzija (chat, porukeUVoznji, stigao, kasni), igra svaki put nasumično bira jednu.
const TEKST = {
  chat: [
    [
      ['BELKO', 'E BERUNE'],
      ['BELKO', 'KAFA U 5?'],
      ['BERUN', 'MOŽE BRATE KREĆEM ODMAH'],
      ['BELKO', 'ODMAH ODMAH ILI TVOJE ODMAH?'],
      ['BERUN', 'ODMAH ODMAH'],
      ['BELKO', 'ZADNJI PUT SAM PUSTIO BRADU DOK SI DOŠAO'],
      ['BERUN', 'LIJEPO TI STOJI'],
    ],
    [
      ['BELKO', 'KAFA U 5?'],
      ['BERUN', 'VEĆ SAM U AUTU'],
      ['BELKO', 'BERUNE ČUJEM KRAVU'],
      ['BERUN', 'TO JE RADIO'],
      ['BELKO', 'KRAVA JE REKLA TVOJE IME'],
      ['BERUN', 'DOBAR RADIO'],
      ['BELKO', 'U 5. NE U 7.'],
    ],
    [
      ['BELKO', 'KAFA U 5?'],
      ['BERUN', 'MOŽE, TU SAM ZA 10 MINUTA'],
      ['BELKO', 'ČIJIH 10 MINUTA?'],
      ['BERUN', 'NORMALNIH'],
      ['BELKO', 'KONOBAR SE KLADIO DA NEĆEŠ DOĆI'],
      ['BERUN', 'A TI?'],
      ['BELKO', 'I JA'],
    ],
  ],
  // ko: lik koji te zaustavi, kaze: razgovor, naslov/uputa: kartica prije igre
  zadaci: {
    sisanje: { ko: 'frizer', kaze: [['FRIZER', 'STANI! KO TE ŠIŠAO, KOSILICA?'], ['BERUN', 'TI. PROŠLI MJESEC.'], ['FRIZER', '...SJEDI. OVO OSTAJE MEĐU NAMA.']], naslov: 'ŠIŠANJE', uputa: 'TAPNI KAD JE STRELICA U ZELENOM. 3 REZA!', da: 'KO IZ REKLAME!', ne: 'KAPA DO PROLJEĆA.' },
    krava: { ko: 'krava', kaze: [['ŠARULJA', 'MUUU. LIJEPO ODIJELO. SAHRANA ILI SVADBA?'], ['BERUN', 'KAFA.'], ['ŠARULJA', 'S MLIJEKOM? E PA SJEDI I RADI.']], naslov: 'MUŽA', uputa: 'TAPKAJ LIJEVO, DESNO, LIJEVO, DESNO...', da: 'PUNA KANTA!', ne: 'ŠARULJA TRAŽI DRUGOG RADNIKA.' },
    stala: { ko: 'koza', kaze: [['KOZA', 'MEEE. ILI SIJENO ILI KRAVATA.'], ['BERUN', 'KRAVATA JE NOVA!'], ['KOZA', 'ZNAM. MIRIŠE SKUPO.']], naslov: 'ŠTALA', uputa: 'PREVUCI PRSTOM U SMJERU STRELICE!', da: 'KRAVATA JE PREŽIVJELA!', ne: 'KOZA SAD NOSI KRAVATU.' },
    komp: { ko: 'komsija', kaze: [['KOMŠIJA', 'BERUNE, IZBRISAO SAM INTERNET!'], ['BERUN', 'KAKO SI IZBRISAO INTERNET?'], ['KOMŠIJA', 'NIŠTA NISAM DIRAO! SAMO SVE.']], naslov: 'KOMŠIJIN KOMPJUTER', uputa: 'KLIKNI X NA SVAKOM PROZORU!', da: 'INTERNET JE VRAĆEN!', ne: 'SAD IMA 4 ANTIVIRUSA.' },
    poljubac: { ko: 'zena', kaze: [['ŽENA', 'GDJE ĆEŠ?'], ['BERUN', 'NA KAFU, PET MINUTA.'], ['ŽENA', 'PROŠLIH PET MINUTA JE TRAJALO DO PONOĆI. POLJUBAC!']], naslov: 'POLJUBAC', uputa: 'DRŽI PRST, PUSTI KAD JE U SRCU. 2 PUTA!', da: 'IMAŠ DOZVOLU DO 8.', ne: 'POLJUBIO SI ŠTOK.' },
    mama: { ko: 'mama', kaze: [['MAMA', 'SINE, JESI LI JEO?'], ['BERUN', 'JESAM, MAMA.'], ['MAMA', 'NISI. DODAJ AJVAR, POLICA SE KLIMA! I OBUCI JAKNU!']], naslov: 'POMOZI MAMI', uputa: 'VUCI BERUNA I UHVATI 7 TEGLI!', da: 'ZIMNICA JE SPAŠENA!', ne: 'AJVAR NA ODIJELU.' },
    nlo: { ko: 'nlo', kaze: [['NLO', 'ZEMLJANINE, VODI NAS SVOM VOĐI.'], ['BERUN', 'ŽENA JE U KUĆI.'], ['NLO', '...BOJIMO SE. UZEĆEMO SAMO KRAVU.']], naslov: 'NLO KRADE KRAVU', uputa: 'TAPKAJ ŠTO BRŽE I VRATI ŠARULJU!', da: 'ŠARULJA JE PRIZEMLJENA!', ne: 'ŠARULJA JE NA MARSU.' },
    pijetao: { ko: 'pijetao', kaze: [['PIJETAO', 'KUKURIKU, SMRTNIČE.'], ['BERUN', 'POMJERI SE, KASNIM.'], ['PIJETAO', 'JA USTAJEM U 4. TI MENI PRIČAŠ O KAŠNJENJU?']], naslov: 'PIJETAO: ZADNJI BOSS', uputa: 'VUCI SRCE I IZBJEGAVAJ PERJE!', da: 'PIJETAO TE POŠTUJE.', ne: 'IZGUBIO SI OD KOKOŠI.' },
    traktor: { ko: 'traktorista', kaze: [['KOMŠIJA', 'TRKA DO KAPIJE! KO IZGUBI, PLAĆA NAFTU!'], ['BERUN', 'ČOVJEČE, KAPIJA JE TU.'], ['KOMŠIJA', 'BOJIŠ SE?'], ['BERUN', '...DAJ KLJUČEVE.']], naslov: 'TRKA TRAKTORA', uputa: 'TAPNI LIJEVO ILI DESNO ZA PROMJENU TRAKE!', da: 'KOMŠIJA PLAĆA NAFTU!', ne: 'PLAĆAŠ NAFTU.' },
    portal: { ko: 'vitez', kaze: [['KOMŠIJA', 'SAMO JEDNA RAKIJA, ZA PUTA!'], ['VITEZ', 'DOBRODOŠAO U JAJCE, GODINA JE 1461.'], ['BERUN', 'SUPER. IPAK STIŽEM NA KAFU.']], naslov: 'RAKIJA PORTAL', uputa: 'PRATI PEHAR S RAKIJOM I TAPNI NA NJEGA!', da: 'NAZAD U SADAŠNJOST!', ne: 'KRALJ TE NIJE PUSTIO.' },
  },
  doAuta: ['SLOBODAN PUT! BRZO U AUTO!', 'KLJUČEVI, NOVČANIK, IZGOVOR... IMAM SVE!', 'AKO ME IKO VIŠE ZAUSTAVI, SELIM SE.'],
  porukeUVoznji: [
    ['BELKO: GDJE SI?', 'BERUN: TU SAM, IZA ĆOŠKA', 'BELKO: KOJEG ĆOŠKA'],
    ['BELKO: JESI KRENUO?', 'BERUN: PARKIRAM', 'BELKO: ŠALJI SLIKU', 'BERUN: NEMAM SIGNALA'],
    ['BERUN: STIŽEM ZA 2 MIN', 'BELKO: TO SI REKAO I LANI'],
  ],
  stigao: [
    [['BELKO', 'BERUN?! NA VRIJEME?! KO SI TI I GDJE JE BERUN?'], ['BERUN', 'REKAO SAM DA KREĆEM ODMAH.'], ['BELKO', 'KONOBAR, ZOVI NOVINE! DOĐI OVAMO, BRATE!']],
    [['BELKO', 'ČEKAJ, JA NISAM NI NARUČIO...'], ['BERUN', 'KASNIŠ, BELKO.'], ['BELKO', 'CIJELI ŽIVOT SI ČEKAO DA TO KAŽEŠ. DAJ RUKU!']],
  ],
  kasni: [
    [['BERUN', 'EVO ME! JE L\' DUGO ČEKAŠ?'], ['BELKO', '...'], ['BERUN', 'ŠTO SI SMRŠAO, BRATE.'], ['BELKO', '...'], ['BERUN', 'DOBRO, NE MORAŠ SE ODMAH LJUTITI.']],
    [['BERUN', 'IZVINI, KRAVA, PA KOZA, PA...'], ['BELKO', '...'], ['BERUN', 'TI SI SAV KOST I KOŽA. DOBRO, KOST.'], ['BERUN', 'ZNAČI, JA PLAĆAM?']],
    [['BERUN', 'BRATE, TI SE NISI NI POMJERIO!'], ['BELKO', '...'], ['BERUN', 'KONOBAR! JEDNU KAFU I JEDNO MLIJEKO. TREBA MU KALCIJ.']],
  ],
};
