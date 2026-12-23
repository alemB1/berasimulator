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

// ==================== GAME NIGHT (na Discordu) ====================
const PEKARA = 'PEKARA FUKE'; // natpis na pekari
const POSTAVKE_NOC = {
  pocetak: 20 * 60,      // 20:00 još sjedi u kafiću
  kafa: 21 * 60,         // 21:00 ekipa je na Discordu
  voznja: 8,             // vožnja kući do kompjutera
  kazna: 6,
  minutaPoSekundi: 0.66, // zadataka je više, pa sat ide malo sporije
  obicnih: 3,           // plus bijeg iz dima, koji je uvijek prvi
  apsurdnih: 4,
};
// Ekipa na Discordu. Ime najviše 7 znakova. PATKA_3 je stvarno patka.
const EKIPA = ['BUREK99', 'LEGENDA', 'PATKA_3'];
const TEKST_NOC = {
  kafic: [
    [['JARAN', 'JOŠ PO JEDNU?'], ['BERUN', 'NE MOGU, U 9 SAM NA DISCORDU.'], ['JARAN', 'GDJE JE TO? IZA TRAVNIKA?'], ['BERUN', 'TO JE NA INTERNETU.'], ['JARAN', 'A, KOD ZENICE.'], ['TELEFON', 'BZZZ. BZZZ. DISCORD.']],
    [['BERUN', 'LJUDI, IDEM. POPIO SAM OSAM KAFA.'], ['JARAN', 'I KAKO SE OSJEĆAŠ?'], ['BERUN', 'ČUJEM BOJE.'], ['JARAN', 'KOJU?'], ['BERUN', 'ZELENA PSUJE.'], ['TELEFON', 'BZZZ. BZZZ. DISCORD.']],
  ],
  chat: [
    [
      ['BUREK99', 'GAME NIGHT U 9. SVI NA DISCORD'],
      ['LEGENDA', 'JA SAM ONLINE OD JUČE'],
      ['PATKA_3', 'KVAK'],
      ['BERUN', 'KREĆEM KUĆI ODMAH'],
      ['BUREK99', 'PROŠLI PUT SI REKAO ODMAH I LEGENDA SE OŽENIO DOK SI STIGAO'],
      ['LEGENDA', 'DVAPUT'],
    ],
    [
      ['LEGENDA', 'BERUNE JESI LI ZA KOMPJUTEROM'],
      ['BERUN', 'JESAM'],
      ['BUREK99', 'PIŠE DA SI SA TELEFONA'],
      ['BERUN', 'KOMPJUTER MI JE MALI'],
      ['PATKA_3', 'KVAK KVAK'],
      ['BUREK99', 'PATKA KAŽE DA LAŽEŠ'],
    ],
    [
      ['BUREK99', 'KO JE DODAO PATKU U GRUPU'],
      ['LEGENDA', 'MISLIO SAM DA JE TO BERUN'],
      ['PATKA_3', 'KVAK'],
      ['BERUN', 'JA SAM BERUN. STIŽEM U 9'],
      ['BUREK99', 'PATKA JE BAR UVIJEK NA VRIJEME'],
    ],
  ],
  doAuta: ['KUĆI! KOMPJUTER SE PALI 40 MINUTA!', 'AKO ME ZAUSTAVI JOŠ JEDNA ŽIVOTINJA, SELIM NA MJESEC.', 'JE LI OVO MOJE AUTO? ŽUTO JE. DOVOLJNO.'],
  porukeUVoznji: [
    ['LEGENDA: GDJE JE BERUN', 'BERUN: UČITAVAM SE', 'PATKA_3: KVAK'],
    ['BUREK99: KRENULI SMO', 'BERUN: NE BEZ MENE', 'LEGENDA: IMAMO PATKU', 'BUREK99: BOLJA JE OD TEBE'],
    ['BERUN: JURIO ME DINO', 'LEGENDA: KOJI NIVO', 'BERUN: NIJE IGRICA'],
  ],
  stigao: [
    [['BERUN', 'EVO ME! NA VRIJEME!'], ['BUREK99', 'BERUNE, MUTIRAN SI.'], ['BERUN', 'REKAO SAM: EVO ME!'], ['LEGENDA', 'VIDIM USTA, NE ČUJEM ČUDO.'], ['PATKA_3', 'KVAK!'], ['BUREK99', 'PATKA PLAČE OD SREĆE. DAJ ŠAKU NA EKRAN!']],
    [['LEGENDA', 'NEKO SE LAŽNO PREDSTAVLJA KAO BERUN.'], ['BERUN', 'JA SAM!'], ['BUREK99', 'BERUN NIKAD NIJE STIGAO NA VRIJEME. DOKAŽI.'], ['BERUN', 'JURIO ME DINOSAURUS KOJI PRODAJE OSIGURANJE.'], ['LEGENDA', 'JESTE, TO JE ON. ŠAKU NA EKRAN!']],
  ],
  kasni: [
    [['BERUN', 'EVO ME! ČUJETE LI ME?'], ['BUREK99', '...'], ['BERUN', 'OPET VAM SE ZALEDILA SLIKA.'], ['PATKA_3', 'KVAK.'], ['BERUN', 'KAKO MISLIŠ, PRIJE 300 GODINA?']],
    [['BERUN', 'IZVINITE, JURIO ME DINOSAURUS ZBOG OSIGURANJA.'], ['LEGENDA', '...'], ['BERUN', 'LEGENDO, SMRŠAO SI. KAMERA TI BAŠ STOJI.'], ['PATKA_3', 'KVAK.'], ['BERUN', 'DOBRO, ONDA IGRAMO TI I JA.']],
  ],
};
// Pitanja sfinge: prvi odgovor je uvijek tačan, igra ih sama ispremiješa.
const SFINGA = [
  ['KOLIKO NOGU IMA KRAVA?', '4', '4 LJETI', 'PITAJ ŠARULJU'],
  ['ŠTA JE BUREK?', 'SA MESOM', 'RIBA', 'GRAD U NORVEŠKOJ'],
  ['KADA BERUN STIŽE?', 'KASNO', 'NA VRIJEME', 'RANIJE'],
  ['KOJE BOJE JE ŽUTO AUTO?', 'ŽUTE', 'BRZE', 'AUTO JE KOKOŠ'],
  ['KOJA RIJEKA TEČE KROZ JAJCE?', 'PLIVA', 'JOGURT', 'AMAZON'],
  ['ŠTA KAŽE PATKA?', 'KVAK', 'DOBRO VEČE', 'BEZ KOMENTARA'],
  ['KOLIKO TRAJE "PET MINUTA"?', 'DVA SATA', '5 MINUTA', '300 SEKUNDI'],
  ['ŠTA JE TEŽE: KILA PERJA ILI KILA GVOŽĐA?', 'ISTO', 'GVOŽĐE', 'USTATI RANO'],
  ['KO PLAĆA RAČUN?', 'JA PLAĆAM!', 'TI', 'SVAKO SVOJE'],
  ['KAD JE KAFA GOTOVA?', 'NIKAD', 'ZA 3 MINUTE', 'U SRIJEDU'],
];
// Šta priča stoti rođak: priča (klimaj), šala (smij se), pitanje (mijenjaj temu)
const RODJAK = {
  prica: ['TVOJ PRADJED I MOJA KOZA SU IŠLI ZAJEDNO U ŠKOLU.', 'IMAM 40 HEKTARA MAGLE. ČISTA, DOMAĆA.', 'PROŠLE GODINE ME UJELA RIBA. NA SUHOM.', 'BRAT OD TETKINOG FRIZERA RADI U SVEMIRU.', 'KUPIO SAM TRAKTOR. NEMAM NJIVU, ALI IMAM TRAKTOR.', 'MOJ KOMŠIJA SPAVA STOJEĆI DA UŠTEDI KREVET.'],
  sala: ['ULAZI KRAVA U BANKU, KAŽE: MUU! HAHAHA!', 'ZNAŠ ZAŠTO KOKOŠ NEMA AUTO? NEMA DŽEP! HAHA!', 'KAŽEM JA NJEMU: TO NIJE KAPA, TO JE JEŽ! HAHAHA!', 'PITAO ME KOLIKO JE SATI, JA MU DAO SAT! HAHAHA!', 'I ONDA JE KROMPIR REKAO: NISAM JA PIRE! HAHAHA!'],
  pitanje: ['A KOLIKA TI JE PLATA?', 'KAD ĆEŠ NAPRAVITI KUĆU?', 'ŠTO SI TAKO MRŠAV? JEDEŠ LI IŠTA?', 'JESI LI TI ONAJ ŠTO KASNI?', 'MOŽEŠ LI MI POSUDITI AUTO DO PROLJEĆA?', 'KOLIKO SI PLATIO TO ODIJELO?'],
};
// Njemačke rečenice (riječ po riječ) i prevod
const NJEMACKI = [
  ['ICH TRINKE KAFFEE', 'JA PIJEM KAFU'], ['WO IST MEIN AUTO', 'GDJE JE MOJE AUTO'], ['ICH BIN KEIN BUREK', 'JA NISAM BUREK'], ['ICH HABE KEINE ZEIT', 'NEMAM VREMENA'],
  ['DIE KUH MACHT TECHNO', 'KRAVA PRAVI TEHNO'], ['MEIN BÄR ZAHLT KEINE STEUERN', 'MOJ MEDVJED NE PLAĆA POREZ'], ['DIE ENTE WARTET AUF MICH', 'PATKA ČEKA NA MENE'], ['ICH KOMME IMMER ZU SPÄT', 'UVIJEK KASNIM'],
];
Object.assign(TEKST.zadaci, {
  vatra: { ko: 'vatra', kaze: [['VATRA', 'PSST. BERUNE. GLEDAJ ME.'], ['BERUN', 'VATRA PRIČA?'], ['JARAN', 'PRIČA OD UTORKA. POMAŽEMO JOJ DA UPIŠE FAKULTET.']], naslov: 'GLEDANJE VATRE', uputa: 'TAPNI ZA CJEPANICU. DRŽI PLAMEN U ZELENOM!', da: 'VATRA JE UPISALA PRAVO.', ne: 'OTIŠLE SU I OBRVE.' },
  guzva: { ko: 'guzva', kaze: [['RADIO', 'GUŽVA U JAJCU! GUSKA IMA PREDNOST!'], ['BERUN', 'KO JE GUSKI DAO PREDNOST?'], ['RADIO', 'GUSKA. ONA JE NAČELNIK.']], naslov: 'GUŽVA', uputa: 'DRŽI ZA GAS, PUSTI ZA KOČNICU. NE UDARI AUTO!', da: 'GUSKA TI JE KLIMNULA.', ne: 'GUSKA TI JE UZELA VOZAČKU.' },
  vozi: { ko: 'jarani', kaze: [['JARAN', 'BACI NAS KUĆI, USPUT JE.'], ['BERUN', 'GDJE STANUJETE?'], ['JARAN', 'JA IZA MOSTA, ON U SUBOTI, A OVOG TREĆEG NE POZNAJEMO.']], naslov: 'VOZI JARANE KUĆI', uputa: 'SLUŠAJ JARANA I TAPNI LIJEVO ILI DESNO!', da: 'TREĆI I DALJE SJEDI POZADI.', ne: 'SVI STE SAD U SUBOTI.' },
  racun: { ko: 'konobar', kaze: [['KONOBAR', 'OSAM KAFA. TO JE JEDAN BUBREG ILI 48 MARAKA.'], ['JARAN', 'JA PLAĆAM! IMAM DVA!'], ['BERUN', 'SKLANJAJ BUBREG! JA ČASTIM!']], naslov: 'BORBA ZA RAČUN', uputa: 'TAPNI RAČUN 6 PUTA PRIJE JARANA. NE DIRAJ CRVENI MENI!', da: 'ČAST I BUBREZI SPAŠENI!', ne: 'JARAN PLATIO. SRAMOTA DO KOLJENA.' },
  parking: { ko: 'parkingas', kaze: [['KOMŠIJA', 'DAJ! DAJ! IMA MJESTA ZA AVION!'], ['BERUN', 'TI GLEDAŠ NA DRUGU STRANU.'], ['KOMŠIJA', 'NE GLEDAM JA. KOLJENO MI JAVLJA. DAJ!']], naslov: 'PARKING', uputa: 'TAPNI ZA KOČNICU. STANI IZMEĐU AUTA, 3 PUTA!', da: 'KOLJENO JE PONOSNO.', ne: 'KOLJENO JE POGRIJEŠILO.' },
  policija: { ko: 'policajac', kaze: [['POLICAJAC', 'ZNATE LI ZAŠTO SAM VAS ZAUSTAVIO?'], ['BERUN', 'NE.'], ['POLICAJAC', 'NI JA. HODAJTE PO CRTI DOK SE NE SJETIM.']], naslov: 'HODAJ PO CRTI', uputa: 'NAGINJE SE! TAPNI SUPROTNU STRANU DA GA ISPRAVIŠ!', da: 'SJETIO SE: ROĐENDAN MU JE.', ne: 'KAZNA: PJEVAJ MU ROĐENDANSKU.' },
  cevapi: { ko: 'cevapdzija', kaze: [['ĆEVABDŽIJA', 'OVO NIJE NARUDŽBA. OVO JE ČAROLIJA.'], ['BERUN', 'ŠTA PRIZIVAMO?'], ['ĆEVABDŽIJA', 'VELIKI KAJMAK. NE SMIJEŠ POGRIJEŠITI REDOSLIJED.']], naslov: 'PRIZIVANJE KAJMAKA', uputa: 'ZAPAMTI REDOSLIJED I PONOVI GA!', da: 'VELIKI KAJMAK TE BLAGOSLOVIO.', ne: 'PRIZVAO SI LUK. LUK JE LJUT.' },
  medvjed: { ko: 'medvjed', kaze: [['MEDVJED', 'ZZZ... POREZ... ZZZ... FAKTURA...'], ['BERUN', 'MEDVJED SANJA POREZ?'], ['MEDVJED', 'ZZZ... JA SAM KNJIGOVOĐA... ZZZ...']], naslov: 'PROĐI MEDVJEDA', uputa: 'TAPKAJ DOK SPAVA. STANI ČIM SE PROBUDI!', da: 'TIHO KO NINDŽA!', ne: 'MEDVJED TI SAD VODI FIRMU.' },
  dino: { ko: 'dino', kaze: [['DINOSAURUS', 'RAAA! IMATE LI MINUT ZA ŽIVOTNO OSIGURANJE?'], ['BERUN', 'NEMAM!'], ['DINOSAURUS', 'TO SU REKLI I MOJI. PA METEOR.']], naslov: 'BJEŽI OD DINOSAURUSA', uputa: 'TAPNI ZA SKOK PREKO PREPREKA!', da: 'POSLAĆE TI MAIL.', ne: 'POTPISAO SI NA 65 MILIONA GODINA.' },
  leti: { ko: 'velikakokos', kaze: [['KOKOŠ', 'TVOJE AUTO JE SNIJELO JAJE.'], ['BERUN', 'MOLIM?'], ['KOKOŠ', 'ZVANIČNO JE PTICA. EVO KRILA I POTVRDA.']], naslov: 'LETEĆE AUTO', uputa: 'TAPKAJ ZA LET I PROĐI IZMEĐU STUBOVA!', da: 'AUTO SE SELI NA JUG.', ne: 'POTVRDA JE BILA LAŽNA.' },
  mjesec: { ko: 'mjesec', kaze: [['MJESEC', 'BERUNE, UMORAN SAM. SILAZIM DA PRESPAVAM KOD TEBE.'], ['BERUN', 'NEMAM MJESTA!'], ['MJESEC', 'IMAŠ KAUČ. VIDIM GA SVAKU NOĆ.']], naslov: 'MJESEC PADA', uputa: 'PREVLAČI PRSTOM PREMA GORE, BRZO!', da: 'MJESEC SE UVRIJEDIO.', ne: 'MJESEC HRČE NA KAUČU.' },
  disko: { ko: 'djkrava', kaze: [['DJ ŠARULJA', 'DANJU MLIJEKO, NOĆU TEHNO.'], ['BERUN', 'PUSTI ME, KASNIM.'], ['DJ ŠARULJA', 'NIKO NE IZLAZI BEZ PLESA. TELE JE IZBACIVAČ.']], naslov: 'DISKO ŠTALA', uputa: 'TAPNI KOLONU KAD NOTA DOĐE NA CRTU!', da: 'TELE TE PUSTILO.', ne: 'TELE TE IZBACILO.' },
  golubovi: { ko: 'golub', kaze: [['GOLUB', 'MI SMO MAFIJA. DUGUJEŠ NAM BUREK.'], ['BERUN', 'VI STE GOLUBOVI.'], ['GOLUB', 'MI SMO TRI GOLUBA U ISTOM KAPUTU. BUREK. SAD.']], naslov: 'GOLUBLJA MAFIJA', uputa: 'TAPNI 10 GOLUBOVA DA IM BACIŠ BUREK. NE PROMAŠUJ!', da: 'SAD SI IM KUM.', ne: 'UKRALI SU TI RETROVIZOR.' },
  gravitacija: { ko: 'lebdi', kaze: [['KOMŠIJA', 'ISKLJUČILI SU MI GRAVITACIJU. NISAM PLATIO.'], ['BERUN', 'TI PLAĆAŠ GRAVITACIJU?'], ['KOMŠIJA', 'ZA CIJELU ULICU! NIKO NI HVALA DA KAŽE!']], naslov: 'NEMA GRAVITACIJE', uputa: 'TAPNI DA PADNEŠ GORE ILI DOLJE. IZBJEGNI KAKTUSE!', da: 'RAČUN PLAĆEN. PADAMO.', ne: 'IMAŠ KAKTUS NA ČUDNOM MJESTU.' },
  sfinga: { ko: 'sfinga', kaze: [['SFINGA', 'ODGOVORI TAČNO ILI OSTAJEŠ NA KRUŽNOM TOKU ZAUVIJEK.'], ['BERUN', 'ZAR TI NISI U EGIPTU?'], ['SFINGA', 'BILA. OVDJE JE BOLJI BUREK.']], naslov: 'SFINGA NA KRUŽNOM TOKU', uputa: 'TAPNI TAČAN ODGOVOR. TREBAJU TI 4!', da: 'SFINGA TI JE DALA PETICU.', ne: 'TREĆI IZLAZ. ZAUVIJEK.' },
  rodjak: { ko: 'rodjak', kaze: [['ROĐAK', 'BERUNE! NE POZNAJEŠ ME? JA SAM TI STOTI ROĐAK!'], ['BERUN', 'PO KOME SMO ROD?'], ['ROĐAK', 'PO KOMŠIJINOJ KRAVI. SJEDI, KREĆEM OD 1463.']], naslov: 'STOTI ROĐAK', uputa: 'PRIČA: KLIMAJ. HAHA: SMIJ SE. PITANJE: MIJENJAJ TEMU!', da: 'POZVAN SI NA 14 SVADBI.', ne: 'OSTAJEŠ NA RUČKU. I VEČERI.' },
  neceauto: { ko: 'mrtvoauto', kaze: [['AUTO', 'KRH. KRH. PUF.'], ['BERUN', 'HAJDE, MOLIM TE!'], ['AUTO', 'NISAM U FAZONU. GURAJ.']], naslov: 'AUTO NEĆE UPALITI', uputa: 'GURAJ: LIJEVA, DESNA, LIJEVA... U ZELENOM TAPNI DRUGA! 2 PUTA!', da: 'BRM BRM! OPROSTIO TI JE.', ne: 'AUTO JE NA BOLOVANJU.' },
  nijemac: { ko: 'nijemac', kaze: [['HANS', 'ENTSCHULDIGUNG! SPRECHEN SIE DEUTSCH?'], ['BERUN', 'JA... JA... NATÜRLICH... BAUSTELLE?'], ['HANS', 'WUNDERBAR! ICH HABE 300 FRAGEN!']], naslov: 'NIJEMAC', uputa: 'ZAPAMTI REČENICU, PA TAPNI RIJEČI PO REDU!', da: 'DOBIO SI POSAO U MINHENU.', ne: 'SLUČAJNO SI KUPIO KOMBAJN.' },
  slikaj: { ko: 'turisti', kaze: [['TURISTA', 'MOŽETE LI NAS SLIKATI? SAMO JEDNU!'], ['BERUN', 'MOŽE, BRZO.'], ['TURISTA', 'JEDNU USPRAVNO, JEDNU KOSO I JEDNU ZA BAKU U PERUU.']], naslov: 'SLIKAJ TURISTE', uputa: 'TAPNI KAD SVI GLEDAJU U TEBE. 3 SLIKE!', da: 'BAKA U PERUU PLAČE OD SREĆE.', ne: 'NA SVIM SLIKAMA JE TVOJ PRST.' },
  baba: { ko: 'baba', kaze: [['BABA', 'SINKO, PREVEDI ME PREKO CESTE.'], ['BERUN', 'NARAVNO. ŠTA JE U KESAMA?'], ['BABA', 'CIGLE. ZLU NE TREBALO.']], naslov: 'BABA I CESTA', uputa: 'TAPNI ZA KORAK NAPRIJED. PAZI NA AUTA!', da: 'DOBIO SI BOMBONU IZ 1987.', ne: 'BABA TE PRETEKLA.' },
  pekara: { ko: 'pekar', kaze: [['PEKAR', 'DOBRODOŠAO U PEKARU FUKE! SVE JE SVJEŽE, OSIM ONOG ŠTO SE MIČE.'], ['BERUN', 'OVA KIFLA ME GLEDA.'], ['PEKAR', 'POGLED JE GRATIS. BIRAJ PAMETNO.']], naslov: 'PEKARA FUKE', uputa: 'SAMO JEDNO NIJE OTROVNO. NAĐI GA I TAPNI, 5 PUTA!', da: 'STOMAK TI ZAHVALJUJE.', ne: 'STOMAK JE NAPUSTIO GRUPU.' },
  // ovo je uvijek prvi zadatak na game nightu, jer Berun kreće iz kafića
  dim: { ko: 'pusaci', kaze: [['JARAN', 'NE IDI, TEK SMO ZAPALILI!'], ['BERUN', 'NE VIDIM IZLAZ OD DIMA.'], ['JARAN', 'KAKAV IZLAZ? MI SMO OVDJE OD 1998.']], naslov: 'BIJEG IZ DIMA', uputa: 'DRŽI PRST I NE DIŠI KROZ DIM. PUSTI DA UDAHNEŠ!', da: 'JAKNA SMRDI, ALI SI ŽIV.', ne: 'SAD SI I TI DIM.' },
});
