window.BAC_EXAMS = window.BAC_EXAMS || [];
window.BAC_EXAMS.push(
  // =========================================================================
  // 1. 2023 - Sesiunea de vară (Varianta 5)
  // =========================================================================
  {
    id: "2023-var-05",
    year: 2023,
    session: "Sesiunea de vară",
    variant: "Varianta 5",
    pdfSubject: "assets/pdfs/E_d_geografie_2023_var_05_LRO.pdf",
    pdfBarem: "assets/pdfs/E_d_geografie_2023_bar_05_LRO.pdf",
    subjects: {
      I: {
        title: "SUBIECTUL I",
        maxPoints: 30,
        mapImage: "assets/images/2023-var-05/map_eu.png",
        mapCaption: "Harta de mai sus se referă la subiectul I A – E. Pe hartă sunt marcate state cu litere şi oraşe-capitală cu numere.",
        sections: [
          {
            letter: "A",
            instruction: "Precizați:",
            maxPoints: 4,
            items: [
              {
                id: "I.A.1",
                prompt: "1. numele statului marcat, pe hartă, cu litera G;",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Bulgaria"],
                numericRange: null,
                unit: "",
                baremText: "G – Bulgaria (2p)"
              },
              {
                id: "I.A.2",
                prompt: "2. numărul cu care este marcat, pe hartă, oraşul-capitală Roma.",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["1"],
                numericRange: [1, 1],
                unit: "",
                baremText: "1 (2p)"
              }
            ]
          },
          {
            letter: "B",
            instruction: "Scrieţi, pe foaia de examen, răspunsurile corecte care completează afirmaţiile de mai jos:",
            maxPoints: 6,
            items: [
              {
                id: "I.B.1",
                prompt: "1. Orașul-capitală marcat, pe hartă, cu numărul 12 se numește...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Madrid"],
                numericRange: null,
                unit: "",
                baremText: "12 – Madrid (2p)"
              },
              {
                id: "I.B.2",
                prompt: "2. Statul marcat, pe hartă, cu litera E este situat în Munții ...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Pirinei", "Munții Pirinei"],
                numericRange: null,
                unit: "",
                baremText: "Pirinei (2p)"
              },
              {
                id: "I.B.3",
                prompt: "3. Statul marcat, pe hartă, cu litera C se numește...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Polonia"],
                numericRange: null,
                unit: "",
                baremText: "C – Polonia (2p)"
              }
            ]
          },
          {
            letter: "C",
            instruction: "Scrieţi, pe foaia de examen, litera corespunzătoare răspunsului corect pentru fiecare dintre afirmaţiile de mai jos:",
            maxPoints: 10,
            items: [
              {
                id: "I.C.1",
                prompt: "1. Orașul-capitală marcat, pe hartă, cu numărul 13 se numește:",
                type: "mcq",
                points: 2,
                options: { a: "Belfast", b: "Dublin", c: "Londra", d: "Reykjavik" },
                correctOption: "b",
                baremText: "b (2p)"
              },
              {
                id: "I.C.2",
                prompt: "2. În statul al cărui oraș-capitală este marcat, pe hartă, cu numărul 14 se află portul maritim:",
                type: "mcq",
                points: 2,
                options: { a: "Hamburg", b: "Le Hâvre", c: "Marsilia", d: "Pireu" },
                correctOption: "a",
                baremText: "a (2p)"
              },
              {
                id: "I.C.3",
                prompt: "3. Orașul marcat, pe hartă, cu numărul 9 este capitala statului numit:",
                type: "mcq",
                points: 2,
                options: { a: "Belarus", b: "Estonia", c: "Letonia", d: "Lituania" },
                correctOption: "d",
                baremText: "d (2p)"
              },
              {
                id: "I.C.4",
                prompt: "4. Statul marcat, pe hartă, cu litera B se numește:",
                type: "mcq",
                points: 2,
                options: { a: "Austria", b: "Cehia", c: "Elveția", d: "Slovenia" },
                correctOption: "c",
                baremText: "c (2p)"
              },
              {
                id: "I.C.5",
                prompt: "5. Versantul estic al Alpilor (Munților) Scandinaviei se află în statul marcat, pe hartă, cu litera:",
                type: "mcq",
                points: 2,
                options: { a: "F", b: "H", c: "I", d: "J" },
                correctOption: "c",
                baremText: "c (2p)"
              }
            ]
          },
          {
            letter: "D",
            instruction: "Prezentați trei deosebiri între clima statului marcat, pe hartă, cu litera A şi clima statului marcat, pe hartă, cu litera D.",
            notes: [
              "Nota 1: Deosebirile se pot referi la oricare dintre următoarele elemente de climă: factori genetici, tip de climă, temperaturi medii anuale/vara/iarna, amplitudine termică, precipitaţii medii anuale/vara/iarna, vânturi cu frecvenţă ridicată, alte aspecte climatice.",
              "Nota 2: Punctajul complet va fi acordat numai dacă deosebirile vor fi prezentate comparativ şi nu separat.",
              "Nota 3: Nu este necesară precizarea numelor statelor, se poate face referire la statele respective cu literele cu care sunt marcate pe hartă."
            ],
            maxPoints: 6,
            items: [
              {
                id: "I.D",
                prompt: "Prezentați cele trei deosebiri comparative între clima statului A și clima statului D:",
                type: "open_text",
                points: 6,
                pointSteps: [0, 1, 2, 3, 4, 5, 6],
                baremText: "Se acordă câte 2p pentru fiecare deosebire corect formulată între clima statului marcat, pe hartă, cu litera A (Republica Moldova) şi clima statului marcat, pe hartă, cu litera D (Regatul Unit al Marii Britanii și Irlandei de Nord). Pentru prezentarea separată a celor două state se acordă jumătate de punctaj. Pentru fiecare răspuns parțial corect/incomplet se acordă câte 1p (ex. fără valori concrete pentru temperaturi/precipitații).",
                modelAnswer: "1. Tipul de climă: în statul A (Republica Moldova) este specific climatul temperat-continental (cu nuanțe de tranziție/ariditate), în timp ce în statul D (Regatul Unit) predomină climatul temperat-oceanic.\n2. Precipitațiile medii anuale: în statul D cantitățile medii anuale de precipitații sunt mai bogate (peste 800–1000 mm/an, ajungând în vest la peste 1500 mm/an), comparativ cu statul A, unde precipitațiile sunt mai reduse (450–600 mm/an).\n3. Amplitudinea termică anuală: în statul A amplitudinea termică anuală este mai mare (peste 20–25 °C, cu veri calde și ierni reci), spre deosebire de statul D, unde amplitudinea termică anuală este mai redusă (circa 10–12 °C, cu veri răcoroase și ierni blânde) datorită influenței Oceanului Atlantic și a Curentului Atlanticului de Nord."
              }
            ]
          },
          {
            letter: "E",
            instruction: "Răspundeți la următoarele cerințe:",
            maxPoints: 4,
            items: [
              {
                id: "I.E.1",
                prompt: "1. Prezentați un factor care a influențat dezvoltarea turismului în statul al cărui oraș-capitală este marcat, pe hartă, cu numărul 2.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "Se acordă 2p pentru un factor corect prezentat (statul este Grecia, capitala Atena – nr. 2). Pentru răspuns parțial corect/incomplet se acordă 1p. În situația în care candidatul precizează, de exemplu, doar insule/relief/climă/vestigii istorice/obiective religioase/prețuri etc., fără însă a explica complet influența factorului, se acordă 1p.",
                modelAnswer: "Dezvoltarea turismului în Grecia (al cărei oraș-capitală este marcat cu nr. 2 – Atena) este favorizată de clima mediteraneană, caracterizată prin veri lungi, calde și însorite, care prelungește sezonul estival și atrage un număr mare de turiști pe litoralul și în insulele sale."
              },
              {
                id: "I.E.2",
                prompt: "2. Explicați faptul că statul a cărui capitală este orașul marcat, pe hartă, cu numărul 11 obține energia electrică predominant din surse geotermale.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "Se acordă 2p pentru o explicație corectă (statul este Islanda, capitala Reykjavik – nr. 11). Pentru răspuns parțial corect/incomplet se acordă 1p. În situația în care candidatul precizează, de exemplu, doar vulcani activi/gheizere etc., fără însă a oferi o explicație completă, se acordă 1p.",
                modelAnswer: "Islanda (capitala Reykjavik, nr. 11) este situată pe Dorsala Medio-Atlantică, o zonă de divergență a plăcilor tectonice cu intensă activitate vulcanică activă și numeroase izvoare termale/gheizere, ceea ce permite captarea căldurii interne a Pământului în centrale geotermale pentru producerea energiei electrice."
              }
            ]
          }
        ]
      },
      II: {
        title: "SUBIECTUL al II-lea",
        maxPoints: 30,
        mapImage: "assets/images/2023-var-05/map_ro.png",
        mapCaption: "Harta de mai sus se referă la subiectul II A – D. Pe hartă sunt marcate unităţi de relief cu litere, oraşe cu numere de la 1 la 6 şi râuri cu numere de la 7 la 12.",
        sections: [
          {
            letter: "A",
            instruction: "Precizaţi:",
            maxPoints: 4,
            items: [
              {
                id: "II.A.1",
                prompt: "1. numele oraşului marcat, pe hartă, cu numărul 4;",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Vaslui"],
                numericRange: null,
                unit: "",
                baremText: "4 – Vaslui (2p)"
              },
              {
                id: "II.A.2",
                prompt: "2. numele râului marcat, pe hartă, cu numărul 10.",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Jiu", "Jiul"],
                numericRange: null,
                unit: "",
                baremText: "10 – Jiu (2p)"
              }
            ]
          },
          {
            letter: "B",
            instruction: "Scrieţi, pe foaia de examen, răspunsurile corecte care completează afirmaţiile de mai jos:",
            maxPoints: 6,
            items: [
              {
                id: "II.B.1",
                prompt: "1. Râul marcat, pe hartă, cu numărul 8 se numește ...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Argeș", "Arges", "Argeșul"],
                numericRange: null,
                unit: "",
                baremText: "8 – Argeș (2p)"
              },
              {
                id: "II.B.2",
                prompt: "2. Orașul marcat, pe hartă, cu numărul 3 se numește...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Zalău", "Zalau"],
                numericRange: null,
                unit: "",
                baremText: "3 – Zalău (2p)"
              },
              {
                id: "II.B.3",
                prompt: "3. În subunitatea de relief marcată, pe hartă, cu litera A pătrund influențe climatice ...",
                type: "short_text",
                points: 2,
                acceptedAnswers: [
                  "scandinavo-baltice",
                  "baltice",
                  "continentale",
                  "de ariditate",
                  "est-europene",
                  "est europene"
                ],
                numericRange: null,
                unit: "",
                baremText: "(scandinavo)-baltice (se acceptă și continentale/de ariditate/est europene) (2p)"
              }
            ]
          },
          {
            letter: "C",
            instruction: "Scrieţi, pe foaia de examen, litera corespunzătoare răspunsului corect pentru fiecare dintre afirmaţiile de mai jos:",
            maxPoints: 10,
            items: [
              {
                id: "II.C.1",
                prompt: "1. Orașul marcat, pe hartă, cu numărul 6 se numește:",
                type: "mcq",
                points: 2,
                options: { a: "Buzău", b: "Pitești", c: "Ploiești", d: "Târgoviște" },
                correctOption: "c",
                baremText: "c (2p)"
              },
              {
                id: "II.C.2",
                prompt: "2. Râul marcat, pe hartă, cu numărul 12 străbate orașul:",
                type: "mcq",
                points: 2,
                options: { a: "Cluj-Napoca", b: "Bistrița", c: "Sibiu", d: "Târgu Mureș" },
                correctOption: "a",
                baremText: "a (2p)"
              },
              {
                id: "II.C.3",
                prompt: "3. Brațul Dunării marcat, pe hartă, cu numărul 11 se numește:",
                type: "mcq",
                points: 2,
                options: { a: "Borcea", b: "Chilia", c: "Sfântu Gheorghe", d: "Sulina" },
                correctOption: "c",
                baremText: "c (2p)"
              },
              {
                id: "II.C.4",
                prompt: "4. În unitatea de relief marcată, pe hartă, cu litera H se exploatează:",
                type: "mcq",
                points: 2,
                options: { a: "aur și argint", b: "gaz metan", c: "minereu de fier", d: "petrol și gaze naturale" },
                correctOption: "d",
                baremText: "d (2p)"
              },
              {
                id: "II.C.5",
                prompt: "5. Orașul marcat, pe hartă, cu numărul 2 se numește:",
                type: "mcq",
                points: 2,
                options: { a: "Alba Iulia", b: "Deva", c: "Reșița", d: "Târgu Jiu" },
                correctOption: "b",
                baremText: "b (2p)"
              }
            ]
          },
          {
            letter: "D",
            instruction: "Prezentați trei deosebiri între relieful unităţii marcate, pe hartă, cu litera B şi relieful unităţii marcate, pe hartă, cu litera E.",
            notes: [
              "Nota 1: Deosebirile se pot referi la oricare dintre următoarele aspecte ale reliefului: mod de formare, categorii/tipuri de roci pe care s-a format relieful, altitudini, gradul de fragmentare, trepte de relief, tipuri genetice de relief, orientarea culmilor şi a văilor principale, dispunerea depresiunilor, alte aspecte specifice ale reliefului.",
              "Nota 2: Punctajul complet va fi acordat numai dacă cele trei deosebiri vor fi prezentate comparativ şi nu separat.",
              "Nota 3: Nu este necesară precizarea numelor unităților de relief, se poate face referire la unităţile de relief respective cu literele cu care sunt marcate pe hartă."
            ],
            maxPoints: 6,
            items: [
              {
                id: "II.D",
                prompt: "Prezentați cele trei deosebiri comparative între relieful unității B și relieful unității E:",
                type: "open_text",
                points: 6,
                pointSteps: [0, 1, 2, 3, 4, 5, 6],
                baremText: "Se acordă câte 2p pentru fiecare deosebire corect formulată între relieful unității marcate, pe hartă, cu litera B (Grupa Retezat-Godeanu) şi relieful unității marcate, pe hartă, cu litera E (Podișul/Piemontul Getic). Pentru tratarea separată se acordă jumătate din punctaj. Pentru răspuns parțial corect/incomplet se acordă 1p (ex. fără precizarea valorilor concrete ale altitudinilor).",
                modelAnswer: "1. Altitudini: unitatea B (Grupa Retezat-Godeanu) are altitudini mult mai mari, depășind 2500 m (Vf. Peleaga – 2509 m), în timp ce unitatea E (Podișul Getic) are altitudini mai reduse, cuprinse între 200 m și 700 m (maxim 772 m).\n2. Mod de formare: unitatea B s-a format prin încrețirea scoarței terestre în orogeneza alpină, pe când unitatea E s-a format prin sedimentare (depunerea de pietrișuri și nisipuri aduse de râuri la poalele munților – piemont).\n3. Tipuri de roci și relief: în unitatea B predomină rocile dure (șisturi cristaline, granite, calcare) și se întâlnește relief glaciar și carstic, pe când în unitatea E predomină rocile sedimentare friabile (pietrișuri, nisipuri, argile) și se dezvoltă relief fluvial (văi largi, interfluvii netede – platforme) și alunecări de teren."
              }
            ]
          },
          {
            letter: "E",
            instruction: "Prezentați două cauze ale scăderii numerice a populației din România.",
            maxPoints: 4,
            items: [
              {
                id: "II.E",
                prompt: "Prezentați cele două cauze ale scăderii numerice a populației din România:",
                type: "open_text",
                points: 4,
                pointSteps: [0, 1, 2, 3, 4],
                baremText: "Se acordă 4p, câte 2p pentru fiecare cauză corect prezentată. Pentru fiecare răspuns parțial corect/incomplet se acordă câte 1p. În situația în care candidatul precizează, de exemplu, doar natalitate scăzută/mortalitate ridicată/emigrație etc., fără însă a explica complet fenomenul, se acordă 1p.",
                modelAnswer: "1. Bilanțul natural negativ (scăderea natalității și menținerea unei mortalități ridicate), cauzat de îmbătrânirea demografică, costul ridicat al creșterii copiilor și schimbarea mentalității familiale, determină un număr mai mare de decese decât de nașteri.\n2. Soldul migratoriu negativ (emigrația externă ridicată), determinat de plecarea unui număr mare de tineri și persoane active în statele Europei de Vest în căutarea unor locuri de muncă mai bine plătite și a unui nivel de trai mai ridicat."
              }
            ]
          }
        ]
      },
      III: {
        title: "SUBIECTUL al III-lea",
        maxPoints: 30,
        chartImage: "assets/images/2023-var-05/chart.png",
        chartCaption: "Reprezentarea grafică de mai jos se referă la subiectul III A-B și prezintă numărul de locuitori din câteva state din Uniunea Europeană, la 1 ianuarie 2023. (Sursa: Eurostat)",
        sections: [
          {
            letter: "A",
            instruction: "Precizați:",
            maxPoints: 4,
            items: [
              {
                id: "III.A.1",
                prompt: "1. numele statului cu cel mai mare număr de locuitori, precum și numărul de locuitori din acest stat;",
                type: "multi_short_text",
                points: 2,
                fields: [
                  { label: "Statul", points: 1, acceptedAnswers: ["Germania"] },
                  { label: "Numărul de locuitori", points: 1, acceptedAnswers: [], numericRange: [82000000, 84000000], unit: "loc." }
                ],
                baremText: "Germania – 1p; se acceptă orice valoare cuprinsă între 82.000.000 loc. și 84.000.000 loc. – 1p."
              },
              {
                id: "III.A.2",
                prompt: "2. numele a două state cu o populație mai mică de 20 milioane de locuitori.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "Se acordă 2p, câte 1p pentru oricare două state dintre: Belgia/Țările de Jos/Ungaria.",
                modelAnswer: "Belgia și Ungaria (se acceptă oricare două dintre: Belgia, Țările de Jos, Ungaria)."
              }
            ]
          },
          {
            letter: "B",
            instruction: "Calculați:",
            maxPoints: 6,
            items: [
              {
                id: "III.B.1",
                prompt: "1. Calculați diferența între numărul de locuitori din Țările de Jos și numărul de locuitori din Belgia.",
                type: "short_text",
                points: 2,
                acceptedAnswers: [],
                numericRange: [5000000, 6500000],
                unit: "loc.",
                baremText: "Se acceptă orice valoare cuprinsă între 5.000.000 loc. și 6.500.000 loc. – 2p."
              },
              {
                id: "III.B.2",
                prompt: "2. Calculați diferența între numărul de locuitori din Spania și numărul de locuitori din Ungaria.",
                type: "short_text",
                points: 2,
                acceptedAnswers: [],
                numericRange: [37000000, 39000000],
                unit: "loc.",
                baremText: "Se acceptă orice valoare cuprinsă între 37.000.000 loc. și 39.000.000 loc. – 2p."
              },
              {
                id: "III.B.3",
                prompt: "3. Calculați diferența între numărul de locuitori din Germania și numărul de locuitori din Italia.",
                type: "short_text",
                points: 2,
                acceptedAnswers: [],
                numericRange: [23000000, 26000000],
                unit: "loc.",
                baremText: "Se acceptă orice valoare cuprinsă între 23.000.000 loc. și 26.000.000 loc. – 2p."
              }
            ]
          },
          {
            letter: "C",
            instruction: "Pentru Franța, precizaţi:",
            maxPoints: 10,
            items: [
              {
                id: "III.C.1",
                prompt: "1. numele a două state vecine membre ale Uniunii Europene;",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "2 state vecine membre ale Uniunii Europene – 2p (câte 1p pentru fiecare).",
                modelAnswer: "Germania, Spania (alte variante corecte: Italia, Belgia, Luxemburg)."
              },
              {
                id: "III.C.2",
                prompt: "2. numele a trei ape curgătoare;",
                type: "open_text",
                points: 3,
                pointSteps: [0, 1, 2, 3],
                baremText: "3 ape curgătoare – 3p (câte 1p pentru fiecare).",
                modelAnswer: "Sena, Loara, Ron (alte variante corecte: Garonne, Rin, Moselle)."
              },
              {
                id: "III.C.3",
                prompt: "3. numele a trei orașe;",
                type: "open_text",
                points: 3,
                pointSteps: [0, 1, 2, 3],
                baremText: "3 orașe – 3p (câte 1p pentru fiecare).",
                modelAnswer: "Paris, Lyon, Marsilia (alte variante corecte: Bordeaux, Toulouse, Nisa, Strasbourg, Lille, Nantes)."
              },
              {
                id: "III.C.4",
                prompt: "4. două tipuri de climă.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "2 tipuri de climă – 2p (câte 1p pentru fiecare).",
                modelAnswer: "Climă temperat-oceanică și climă mediteraneană (alte variante corecte: climă montană/alpină, climă temperat-continentală de tranziție)."
              }
            ]
          },
          {
            letter: "D",
            instruction: "Tabelul de mai jos se referă la subiectul III D-E și prezintă altitudinea maximă a unor lanțuri montane din Europa. Precizați altitudinea maximă a munților formați în:",
            table: {
              headers: ["Lanțul montan", "Alpi", "Alpii Scandinaviei", "Carpați", "Pădurea Neagră", "Pirinei", "Ural"],
              rows: [
                ["Altitudinea maximă", "4807 m", "2469 m", "2655 m", "1424 m", "3404 m", "1895 m"]
              ]
            },
            maxPoints: 6,
            items: [
              {
                id: "III.D.1",
                prompt: "1. orogeneza alpină;",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["4807 m", "4807", "4.807 m", "4.807"],
                numericRange: [4807, 4807],
                unit: "m",
                baremText: "4807 m – 2p."
              },
              {
                id: "III.D.2",
                prompt: "2. orogeneza hercinică;",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["1895 m", "1895", "1.895 m", "1.895"],
                numericRange: [1895, 1895],
                unit: "m",
                baremText: "1895 m – 2p."
              },
              {
                id: "III.D.3",
                prompt: "3. orogeneza caledoniană/caledonică.",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["2469 m", "2469", "2.469 m", "2.469"],
                numericRange: [2469, 2469],
                unit: "m",
                baremText: "2469 m – 2p."
              }
            ]
          },
          {
            letter: "E",
            instruction: "Precizați numele:",
            maxPoints: 4,
            items: [
              {
                id: "III.E.1",
                prompt: "1. celui mai înalt vârf din Munții Carpați din România, precum și altitudinea sa;",
                type: "multi_short_text",
                points: 2,
                fields: [
                  { label: "Vârful", points: 1, acceptedAnswers: ["Moldoveanu", "Vârful Moldoveanu", "Vf. Moldoveanu"] },
                  { label: "Altitudinea (m)", points: 1, acceptedAnswers: ["2544 m", "2544", "2.544 m", "2.544"], numericRange: [2544, 2544], unit: "m" }
                ],
                baremText: "Vârful Moldoveanu – 1p; 2544 m – 1p."
              },
              {
                id: "III.E.2",
                prompt: "2. a două state pe teritoriul cărora se desfășoară Munții Carpați (cu excepția României).",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "2 state pe teritoriul cărora se desfășoară Munții Carpați (cu excepția României) – 2p (câte 1p pentru fiecare).",
                modelAnswer: "Slovacia, Polonia (alte variante corecte: Ucraina, Cehia, Ungaria, Serbia, Austria)."
              }
            ]
          }
        ]
      }
    }
  },

  // =========================================================================
  // 2. 2023 - Sesiunea de toamnă (Varianta 7)
  // =========================================================================
  {
    id: "2023-var-07",
    year: 2023,
    session: "Sesiunea de toamnă",
    variant: "Varianta 7",
    pdfSubject: "assets/pdfs/E_d_geografie_2023_var_07_LRO.pdf",
    pdfBarem: "assets/pdfs/E_d_geografie_2023_bar_07_LRO.pdf",
    subjects: {
      I: {
        title: "SUBIECTUL I",
        maxPoints: 30,
        mapImage: "assets/images/2023-var-07/map_eu.png",
        mapCaption: "Harta de mai sus se referă la subiectul I A – E. Pe hartă sunt marcate state cu litere şi oraşe-capitală cu numere.",
        sections: [
          {
            letter: "A",
            instruction: "Precizaţi:",
            maxPoints: 4,
            items: [
              {
                id: "I.A.1",
                prompt: "1. numele statului marcat, pe hartă, cu litera H;",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Germania"],
                numericRange: null,
                unit: "",
                baremText: "H – Germania (2p)"
              },
              {
                id: "I.A.2",
                prompt: "2. numele oraşului-capitală marcat, pe hartă, cu numărul 7.",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Sofia"],
                numericRange: null,
                unit: "",
                baremText: "7 – Sofia (2p)"
              }
            ]
          },
          {
            letter: "B",
            instruction: "Scrieţi, pe foaia de examen, răspunsurile corecte care completează afirmaţiile de mai jos:",
            maxPoints: 6,
            items: [
              {
                id: "I.B.1",
                prompt: "1. Orașul-capitală marcat, pe hartă, cu numărul 4 se numește ...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Budapesta"],
                numericRange: null,
                unit: "",
                baremText: "4 – Budapesta (2p)"
              },
              {
                id: "I.B.2",
                prompt: "2. Orașele Bălți, Tighina și Chișinău se află în statul marcat, pe hartă, cu litera ...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["A"],
                numericRange: null,
                unit: "",
                baremText: "A (2p)"
              },
              {
                id: "I.B.3",
                prompt: "3. Statul marcat, pe hartă, cu litera E se numește ...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Finlanda"],
                numericRange: null,
                unit: "",
                baremText: "E – Finlanda (2p)"
              }
            ]
          },
          {
            letter: "C",
            instruction: "Scrieţi, pe foaia de examen, litera corespunzătoare răspunsului corect pentru fiecare dintre afirmaţiile de mai jos:",
            maxPoints: 10,
            items: [
              {
                id: "I.C.1",
                prompt: "1. Orașul-capitală marcat, pe hartă, cu numărul 12 se numește:",
                type: "mcq",
                points: 2,
                options: { a: "Bratislava", b: "Praga", c: "Varșovia", d: "Viena" },
                correctOption: "b",
                baremText: "b (2p)"
              },
              {
                id: "I.C.2",
                prompt: "2. Orașul-capitală marcat, pe hartă, cu numărul 3 este străbătut de fluviul:",
                type: "mcq",
                points: 2,
                options: { a: "Garonne", b: "Rhin (Rin)", c: "Sena", d: "Tamisa" },
                correctOption: "c",
                baremText: "c (2p)"
              },
              {
                id: "I.C.3",
                prompt: "3. Orașul marcat, pe hartă, cu numărul 5 este capitala statului:",
                type: "mcq",
                points: 2,
                options: { a: "Albania", b: "Bosnia și Herțegovina", c: "Croația", d: "Muntenegru" },
                correctOption: "c",
                baremText: "c (2p)"
              },
              {
                id: "I.C.4",
                prompt: "4. Pe teritoriul statului marcat, pe hartă, cu litera C se desfășoară Munții:",
                type: "mcq",
                points: 2,
                options: { a: "Alpi", b: "Apenini", c: "Carpați", d: "Rodopi" },
                correctOption: "c",
                baremText: "c (2p)"
              },
              {
                id: "I.C.5",
                prompt: "5. Statul marcat, pe hartă, cu litera J se numește:",
                type: "mcq",
                points: 2,
                options: { a: "Belarus", b: "Estonia", c: "Letonia", d: "Lituania" },
                correctOption: "d",
                baremText: "d (2p)"
              }
            ]
          },
          {
            letter: "D",
            instruction: "Prezentați trei deosebiri între clima statului marcat, pe hartă, cu litera B şi clima statului marcat, pe hartă, cu litera F.",
            notes: [
              "Nota 1: Deosebirile se pot referi la oricare dintre următoarele elemente de climă: factori genetici, tip de climă, temperaturi medii anuale/vara/iarna, amplitudine termică, precipitaţii medii anuale/vara/iarna, vânturi cu frecvenţă ridicată, alte aspecte climatice.",
              "Nota 2: Punctajul complet va fi acordat numai dacă deosebirile vor fi prezentate comparativ şi nu separat.",
              "Nota 3: Nu este necesară precizarea numelor statelor, se poate face referire la statele respective cu literele cu care sunt marcate pe hartă."
            ],
            maxPoints: 6,
            items: [
              {
                id: "I.D",
                prompt: "Prezentați cele trei deosebiri comparative între clima statului B și clima statului F:",
                type: "open_text",
                points: 6,
                pointSteps: [0, 1, 2, 3, 4, 5, 6],
                baremText: "Se acordă câte 2p pentru fiecare deosebire corect prezentată între clima statului marcat, pe hartă, cu litera B (Regatul Unit al Marii Britanii și Irlandei de Nord) şi clima statului marcat, pe hartă, cu litera F (Grecia). Pentru prezentarea separată a celor două state se acordă jumătate de punctaj. Pentru răspuns parțial corect/incomplet se acordă 1p.",
                modelAnswer: "1. Tipul de climă: în statul B (Regatul Unit) predomină climatul temperat-oceanic, pe când în statul F (Grecia) predomină climatul subtropical (mediteranean).\n2. Temperaturile medii anuale: în statul B temperaturile medii anuale sunt mai scăzute (8–11 °C), comparativ cu statul F, unde temperaturile medii anuale sunt mai ridicate (16–19 °C).\n3. Regimul precipitațiilor: în statul B precipitațiile sunt bogate și cad relativ uniform pe tot parcursul anului (800–1500 mm/an), în timp ce în statul F precipitațiile sunt mai reduse (400–800 mm/an) și cad predominant iarna, verile fiind secetoase."
              }
            ]
          },
          {
            letter: "E",
            instruction: "Răspundeți la următoarele cerințe:",
            maxPoints: 4,
            items: [
              {
                id: "I.E.1",
                prompt: "1. Prezentați o cauză care determină valorile reduse ale densității populației în statul al cărui oraș-capitală este marcat, pe hartă, cu numărul 14.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "Se acordă 2p pentru o cauză corect prezentată (Islanda, capitala Reykjavik – nr. 14). Pentru răspuns parțial corect/incomplet se acordă 1p. În situația în care candidatul precizează, de exemplu, doar climă/relief/vulcani/ghețari, fără însă a explica complet cauza, se acordă 1p.",
                modelAnswer: "În Islanda (capitala Reykjavik, nr. 14), climatul subpolar aspru, cu temperaturi scăzute și suprafețe întinse acoperite de ghețari și terenuri vulcanice neproductive, face ca interiorul insulei să fie aproape nelocuit, populația concentrându-se pe fâșiile litorale."
              },
              {
                id: "I.E.2",
                prompt: "2. Prezentați o cauză care determină valorile ridicate ale densității populației în statul al cărui oraș-capitală este marcat, pe hartă, cu numărul 9.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "Se acordă 2p pentru o cauză corect prezentată (Belgia, capitala Bruxelles – nr. 9). Pentru răspuns parțial corect/incomplet se acordă 1p. În situația în care candidatul precizează, de exemplu, doar relief/climă/economie dezvoltată, fără însă a explica complet cauza, se acordă 1p.",
                modelAnswer: "În Belgia (capitala Bruxelles, nr. 9), nivelul ridicat de dezvoltare economică, gradul mare de urbanizare și poziția favorabilă în inima Europei de Vest, cu relief predominant jos de câmpie și climă blândă temperat-oceanică, au favorizat o concentrare foarte mare a populației pe o suprafață relativ redusă."
              }
            ]
          }
        ]
      },
      II: {
        title: "SUBIECTUL al II-lea",
        maxPoints: 30,
        mapImage: "assets/images/2023-var-07/map_ro.png",
        mapCaption: "Harta de mai sus se referă la subiectul II A – E. Pe hartă sunt marcate unităţi de relief cu litere, oraşe cu numere de la 1 la 6 şi râuri cu numere de la 7 la 12.",
        sections: [
          {
            letter: "A",
            instruction: "Precizaţi:",
            maxPoints: 4,
            items: [
              {
                id: "II.A.1",
                prompt: "1. numărul cu care este marcat, pe hartă, orașul Cluj-Napoca;",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["2"],
                numericRange: [2, 2],
                unit: "",
                baremText: "2 (2p)"
              },
              {
                id: "II.A.2",
                prompt: "2. numele râului marcat, pe hartă, cu numărul 10.",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Prut", "Prutul"],
                numericRange: null,
                unit: "",
                baremText: "10 – Prut (2p)"
              }
            ]
          },
          {
            letter: "B",
            instruction: "Scrieţi, pe foaia de examen, răspunsurile corecte care completează afirmaţiile de mai jos:",
            maxPoints: 6,
            items: [
              {
                id: "II.B.1",
                prompt: "1. Râul marcat, pe hartă, cu numărul 8 se numește ...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Trotuș", "Trotus", "Trotușul"],
                numericRange: null,
                unit: "",
                baremText: "8 – Trotuș (2p)"
              },
              {
                id: "II.B.2",
                prompt: "2. Orașul marcat, pe hartă, cu numărul 6 se numește...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Vaslui"],
                numericRange: null,
                unit: "",
                baremText: "6 – Vaslui (2p)"
              },
              {
                id: "II.B.3",
                prompt: "3. În subunitatea de relief marcată, pe hartă, cu litera B pătrund influențe climatice ...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["oceanice", "vestice", "oceanice (vestice)"],
                numericRange: null,
                unit: "",
                baremText: "oceanice (2p)"
              }
            ]
          },
          {
            letter: "C",
            instruction: "Scrieţi, pe foaia de examen, litera corespunzătoare răspunsului corect pentru fiecare dintre afirmaţiile de mai jos:",
            maxPoints: 10,
            items: [
              {
                id: "II.C.1",
                prompt: "1. Râul Bistrița străbate orașul marcat, pe hartă, cu numărul:",
                type: "mcq",
                points: 2,
                options: { a: "1", b: "3", c: "4", d: "5" },
                correctOption: "a",
                baremText: "a (2p)"
              },
              {
                id: "II.C.2",
                prompt: "2. Orașul marcat, pe hartă, cu numărul 5 se numește:",
                type: "mcq",
                points: 2,
                options: { a: "Alexandria", b: "Călărași", c: "Giurgiu", d: "Slobozia" },
                correctOption: "c",
                baremText: "c (2p)"
              },
              {
                id: "II.C.3",
                prompt: "3. Râul marcat, pe hartă, cu numărul 12 străbate orașul:",
                type: "mcq",
                points: 2,
                options: { a: "Arad", b: "Baia Mare", c: "Sibiu", d: "Timișoara" },
                correctOption: "a",
                baremText: "a (2p)"
              },
              {
                id: "II.C.4",
                prompt: "4. Petrol, gaze naturale și cărbuni se exploatează din unitatea de relief marcată, pe hartă, cu litera:",
                type: "mcq",
                points: 2,
                options: { a: "A", b: "B", c: "E", d: "H" },
                correctOption: "a",
                baremText: "a (2p)"
              },
              {
                id: "II.C.5",
                prompt: "5. Orașul marcat, pe hartă, cu numărul 3 este străbătut de râul:",
                type: "mcq",
                points: 2,
                options: { a: "Argeș", b: "Dâmbovița", c: "Jiu", d: "Olt" },
                correctOption: "d",
                baremText: "d (2p)"
              }
            ]
          },
          {
            letter: "D",
            instruction: "Prezentați trei deosebiri între relieful unităţii marcate, pe hartă, cu litera F şi relieful unităţii marcate, pe hartă, cu litera G.",
            notes: [
              "Nota 1: Deosebirile se pot referi la oricare dintre următoarele aspecte ale reliefului: mod de formare, categorii/tipuri de roci pe care s-a format relieful, altitudini, gradul de fragmentare, trepte de relief, tipuri genetice de relief, orientarea culmilor şi a văilor principale, dispunerea depresiunilor, alte aspecte specifice ale reliefului.",
              "Nota 2: Punctajul complet va fi acordat numai dacă cele trei deosebiri vor fi prezentate comparativ şi nu separat.",
              "Nota 3: Nu este necesară precizarea numelor unităților de relief, se poate face referire la unităţile de relief respective cu literele cu care sunt marcate pe hartă."
            ],
            maxPoints: 6,
            items: [
              {
                id: "II.D",
                prompt: "Prezentați cele trei deosebiri comparative între relieful unității F și relieful unității G:",
                type: "open_text",
                points: 6,
                pointSteps: [0, 1, 2, 3, 4, 5, 6],
                baremText: "Se acordă câte 2p pentru fiecare deosebire corect prezentată între relieful unității marcate, pe hartă, cu litera F (Podișul Târnavelor) şi relieful unității marcate, pe hartă, cu litera G (Grupa Sudică a Carpaților Orientali/Carpații Curburii). Pentru tratarea separată se acordă jumătate din punctaj. Pentru răspuns parțial corect/incomplet se acordă 1p.",
                modelAnswer: "1. Altitudini: unitatea F (Podișul Târnavelor) are altitudini mai mici, cuprinse între 400 m și 700 m (maxim cca 750 m), comparativ cu unitatea G (Carpații Curburii), care are altitudini mai mari, ce depășesc 1900 m (Vf. Ciucaș – 1954 m).\n2. Mod de formare: unitatea F s-a format prin sedimentare într-un bazin lacustru/marin și ulterior cutare ușoară (domuri gazeifere), în timp ce unitatea G s-a format prin încrețirea scoarței terestre în orogeneza alpină.\n3. Tipuri de relief și roci: în unitatea F predomină rocile sedimentare moi (argile, marne, nisipuri) cu alunecări de teren și relief de cueste, pe când în unitatea G predomină rocile sedimentare cutate de tip fliș (conglomerate, gresii, calcare), cu relief petrografic spectaculos (ex. conglomerate în Ciucaș) și depresiuni intramontane întinse (ex. Depresiunea Brașov)."
              }
            ]
          },
          {
            letter: "E",
            instruction: "Prezentați două cauze care explică faptul că subunitatea de relief marcată, pe hartă, cu litera D este o importantă regiune agricolă.",
            maxPoints: 4,
            items: [
              {
                id: "II.E",
                prompt: "Prezentați cele două cauze pentru subunitatea D (Câmpia Bărăganului / Câmpia Română de Est):",
                type: "open_text",
                points: 4,
                pointSteps: [0, 1, 2, 3, 4],
                baremText: "Se acordă 4p, câte 2p pentru fiecare cauză corect prezentată. Pentru fiecare răspuns parțial corect/incomplet se acordă câte 1p. În situația în care candidatul precizează, de exemplu, doar relief/climă/râuri/soluri etc., fără însă a prezenta complet cauzele, se acordă 1p.",
                modelAnswer: "1. Prezența solurilor foarte fertile din clasa cernisolurilor (cernoziomuri), care asigură condiții optime pentru obținerea unor producții ridicate de cereale și plante tehnice.\n2. Relieful neted, slab fragmentat, de câmpie joasă, care permite mecanizarea lucrărilor agricole pe suprafețe extinse și amenajarea sistemelor de irigații."
              }
            ]
          }
        ]
      },
      III: {
        title: "SUBIECTUL al III-lea",
        maxPoints: 30,
        chartImage: "assets/images/2023-var-07/chart.png",
        chartCaption: "Reprezentarea grafică de mai jos se referă la subiectul III A-B și prezintă speranţa medie de viaţă la naştere (durata medie de viață) în câteva state din Uniunea Europeană, în anul 2019. (Sursa: Eurostat)",
        sections: [
          {
            letter: "A",
            instruction: "Precizați:",
            maxPoints: 4,
            items: [
              {
                id: "III.A.1",
                prompt: "1. numele statului cu cea mai ridicată speranţă medie de viaţă la naştere, precum și valoarea acesteia;",
                type: "multi_short_text",
                points: 2,
                fields: [
                  { label: "Statul", points: 1, acceptedAnswers: ["Spania"] },
                  { label: "Valoarea (ani)", points: 1, acceptedAnswers: ["84", "84 de ani", "84 ani"], numericRange: [84, 84], unit: "ani" }
                ],
                baremText: "Spania – 1p; 84 de ani – 1p."
              },
              {
                id: "III.A.2",
                prompt: "2. numele statului cu cea mai scăzută speranţă medie de viaţă la naştere, precum și valoarea acesteia.",
                type: "multi_short_text",
                points: 2,
                fields: [
                  { label: "Statul", points: 1, acceptedAnswers: ["Bulgaria"] },
                  { label: "Valoarea (ani)", points: 1, acceptedAnswers: ["75,1", "75.1"], numericRange: [75, 75.2], unit: "ani" }
                ],
                baremText: "Bulgaria – 1p; se acceptă orice valoare cuprinsă între 75 ani și 75,2 ani / 75 de ani și 2-3 luni – 1p."
              }
            ]
          },
          {
            letter: "B",
            instruction: "Răspundeți la următoarele cerințe:",
            maxPoints: 6,
            items: [
              {
                id: "III.B.1",
                prompt: "1. Prezentați un factor sau o cauză care determină înregistrarea unei speranțe medii de viață la naștere (o durată medie de viață) mai ridicate în Suedia față de cea din Bulgaria.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "Se acordă 2p pentru un factor sau o cauză corect prezentat(ă) comparativ. Pentru răspuns parțial corect/incomplet se acordă 1p. În situația în care candidatul precizează, de exemplu, doar condiții sanitare/economice/nivel de trai etc., fără însă a face o comparație completă, se acordă 1p.",
                modelAnswer: "Nivelul de trai mai ridicat și sistemul medical mai performant din Suedia, comparativ cu Bulgaria, asigură un acces mai bun la servicii medicale de calitate, prevenție și tratamente moderne, determinând o speranță medie de viață mai mare în Suedia."
              },
              {
                id: "III.B.2",
                prompt: "2. Precizați valoarea speranței medii de viață la naștere (durata medie de viață) din România.",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["75,6", "75.6", "75,6 ani", "75.6 ani"],
                numericRange: [75.5, 75.7],
                unit: "ani",
                baremText: "Se acceptă orice valoare cuprinsă între 75,5 ani și 75,7 ani / 75 de ani și 6 luni-8 luni – 2p."
              },
              {
                id: "III.B.3",
                prompt: "3. Precizați valoarea speranței medii de viață la naștere (durata medie de viață) din Cehia.",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["79,3", "79.3", "79,3 ani", "79.3 ani"],
                numericRange: [79.2, 79.4],
                unit: "ani",
                baremText: "Se acceptă orice valoare cuprinsă între 79,2 ani și 79,4 ani / 79 de ani și 2 luni-5 luni – 2p."
              }
            ]
          },
          {
            letter: "C",
            instruction: "Pentru Italia, precizaţi:",
            maxPoints: 10,
            items: [
              {
                id: "III.C.1",
                prompt: "1. numele unui stat vecin, membru al Uniunii Europene;",
                type: "short_text",
                points: 1,
                acceptedAnswers: ["Franța", "Franta", "Austria", "Slovenia"],
                numericRange: null,
                unit: "",
                baremText: "Un stat vecin, membru al Uniunii Europene – 1p (Franța, Austria sau Slovenia)."
              },
              {
                id: "III.C.2",
                prompt: "2. numele a două unități de relief;",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "2 unități de relief – 2p (câte 1p pentru fiecare).",
                modelAnswer: "Munții Alpi, Munții Apenini (alte variante corecte: Câmpia Padului)."
              },
              {
                id: "III.C.3",
                prompt: "3. numele a două cursuri de apă;",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "2 cursuri de apă – 2p (câte 1p pentru fiecare).",
                modelAnswer: "Pad (Po), Tibru (alte variante corecte: Arno, Adige)."
              },
              {
                id: "III.C.4",
                prompt: "4. numele a trei orașe;",
                type: "open_text",
                points: 3,
                pointSteps: [0, 1, 2, 3],
                baremText: "3 orașe – 3p (câte 1p pentru fiecare).",
                modelAnswer: "Roma, Milano, Veneția (alte variante corecte: Torino, Napoli, Florența, Genova, Palermo, Bologna)."
              },
              {
                id: "III.C.5",
                prompt: "5. două culturi agricole specifice.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "2 culturi agricole specifice – 2p (câte 1p pentru fiecare).",
                modelAnswer: "Viță-de-vie, măslin (alte variante corecte: citrice, grâu, orez, porumb, legume)."
              }
            ]
          },
          {
            letter: "D",
            instruction: "Tabelul de mai jos prezintă numărul de pasageri îmbarcați/debarcați pe aeroporturile din România, în perioada 2000 – 2020. (Sursa: Institutul Național de Statistică)",
            table: {
              headers: ["Categorie", "2000", "2010", "2019", "2020"],
              rows: [
                ["Îmbarcați", "1.153.921", "5.115.068", "11.650.033", "3.649.461"],
                ["Debarcați", "1.204.182", "5.013.129", "11.543.280", "3.536.995"]
              ]
            },
            maxPoints: 6,
            items: [
              {
                id: "III.D.1",
                prompt: "1. Precizați anul în care s-a înregistrat un număr de pasageri debarcați mai mare decât cel al pasagerilor îmbarcați.",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["2000", "anul 2000"],
                numericRange: [2000, 2000],
                unit: "",
                baremText: "anul 2000 – 2p."
              },
              {
                id: "III.D.2",
                prompt: "2. Precizați numărul total de pasageri din România, în anul 2010.",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["10.128.197", "10128197", "10.128.197 pasageri", "10128197 pasageri"],
                numericRange: [10128197, 10128197],
                unit: "pasageri",
                baremText: "10.128.197 pasageri – 2p."
              },
              {
                id: "III.D.3",
                prompt: "3. Prezentați o cauză care a determinat scăderea numărului de pasageri în transportul aeroportuar din România în anul 2020.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "Se acordă 2p pentru o cauză corect prezentată. Pentru răspuns parțial corect/incomplet se acordă 1p. În situația în care candidatul precizează, de exemplu, doar pandemia de covid 19, fără însă a explica complet cauza, se acordă 1p.",
                modelAnswer: "Izbucnirea pandemiei de COVID-19 în anul 2020 a dus la impunerea de restricții de călătorie, închiderea temporară a frontierelor și suspendarea zborurilor comerciale, reducând drastic circulația pasagerilor pe aeroporturi."
              }
            ]
          },
          {
            letter: "E",
            instruction: "Precizați numele a patru state care au fost admise în Uniunea Europeană în anul 2004.",
            maxPoints: 4,
            items: [
              {
                id: "III.E",
                prompt: "Precizați numele a patru state admise în UE în anul 2004:",
                type: "open_text",
                points: 4,
                pointSteps: [0, 1, 2, 3, 4],
                baremText: "Se acordă 4p, câte 1p pentru fiecare stat admis în Uniunea Europeană în anul 2004, corect precizat, dintre: Cehia, Cipru, Estonia, Letonia, Lituania, Malta, Polonia, Slovacia, Slovenia, Ungaria.",
                modelAnswer: "Polonia, Ungaria, Cehia, Slovacia (alte variante corecte: Cipru, Estonia, Letonia, Lituania, Malta, Slovenia)."
              }
            ]
          }
        ]
      }
    }
  },

  // =========================================================================
  // 3. 2023 - Sesiunea specială (Varianta 6)
  // =========================================================================
  {
    id: "2023-var-06",
    year: 2023,
    session: "Sesiunea specială",
    variant: "Varianta 6",
    pdfSubject: "assets/pdfs/E_d_geografie_2023_var_06_LRO.pdf",
    pdfBarem: "assets/pdfs/E_d_geografie_2023_bar_06_LRO.pdf",
    subjects: {
      I: {
        title: "SUBIECTUL I",
        maxPoints: 30,
        mapImage: "assets/images/2023-var-06/map_eu.png",
        mapCaption: "Harta de mai sus se referă la subiectul I A – E. Pe hartă sunt marcate state cu litere şi oraşe-capitală cu numere.",
        sections: [
          {
            letter: "A",
            instruction: "Precizaţi:",
            maxPoints: 4,
            items: [
              {
                id: "I.A.1",
                prompt: "1. numele statului marcat, pe hartă, cu litera B;",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Republica Moldova", "Moldova"],
                numericRange: null,
                unit: "",
                baremText: "B – Republica Moldova (2p)"
              },
              {
                id: "I.A.2",
                prompt: "2. numele oraşului-capitală marcat, pe hartă, cu numărul 10.",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Londra"],
                numericRange: null,
                unit: "",
                baremText: "10 – Londra (2p)"
              }
            ]
          },
          {
            letter: "B",
            instruction: "Scrieţi, pe foaia de examen, răspunsurile corecte care completează afirmaţiile de mai jos:",
            maxPoints: 6,
            items: [
              {
                id: "I.B.1",
                prompt: "1. Orașul-capitală marcat, pe hartă, cu numărul 9 se numește...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Belgrad"],
                numericRange: null,
                unit: "",
                baremText: "9 – Belgrad (2p)"
              },
              {
                id: "I.B.2",
                prompt: "2. Orașul marcat, pe hartă, cu numărul 7 este capitala statului numit ...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Austria"],
                numericRange: null,
                unit: "",
                baremText: "Austria (2p)"
              },
              {
                id: "I.B.3",
                prompt: "3. Statul marcat, pe hartă, cu litera I se numește...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Cehia", "Republica Cehă", "Republica Ceha"],
                numericRange: null,
                unit: "",
                baremText: "I – Republica Cehă / Cehia (2p)"
              }
            ]
          },
          {
            letter: "C",
            instruction: "Scrieţi, pe foaia de examen, litera corespunzătoare răspunsului corect pentru fiecare dintre afirmaţiile de mai jos:",
            maxPoints: 10,
            items: [
              {
                id: "I.C.1",
                prompt: "1. Orașul-capitală marcat, pe hartă, cu numărul 3 se numește:",
                type: "mcq",
                points: 2,
                options: { a: "Ljubljana", b: "Podgorica", c: "Sarajevo", d: "Tirana" },
                correctOption: "a",
                baremText: "a (2p)"
              },
              {
                id: "I.C.2",
                prompt: "2. Câmpia Nord-Europeană se află și pe teritoriul statului al cărui oraș-capitală este marcat, pe hartă, cu numărul:",
                type: "mcq",
                points: 2,
                options: { a: "1", b: "6", c: "9", d: "11" },
                correctOption: "d",
                baremText: "d (2p)"
              },
              {
                id: "I.C.3",
                prompt: "3. Orașul-capitală al statului marcat, pe hartă, cu litera E se numește:",
                type: "mcq",
                points: 2,
                options: { a: "Chișinău", b: "Kiev", c: "Minsk", d: "Vilnius" },
                correctOption: "c",
                baremText: "c (2p)"
              },
              {
                id: "I.C.4",
                prompt: "4. Statul marcat, pe hartă, cu litera C se numește:",
                type: "mcq",
                points: 2,
                options: { a: "Estonia", b: "Finlanda", c: "Letonia", d: "Lituania" },
                correctOption: "c",
                baremText: "c (2p)"
              },
              {
                id: "I.C.5",
                prompt: "5. Orașele Porto și Lisabona se află în statul marcat, pe hartă, cu litera:",
                type: "mcq",
                points: 2,
                options: { a: "A", b: "G", c: "H", d: "J" },
                correctOption: "b",
                baremText: "b (2p)"
              }
            ]
          },
          {
            letter: "D",
            instruction: "Prezentați trei deosebiri între clima statului marcat, pe hartă, cu litera A şi clima statului marcat, pe hartă, cu litera H.",
            notes: [
              "Nota 1: Deosebirile se pot referi la oricare dintre următoarele elemente de climă: factori genetici, tip de climă, temperaturi medii anuale/vara/iarna, amplitudine termică, precipitaţii medii anuale/vara/iarna, vânturi cu frecvenţă ridicată, alte aspecte climatice.",
              "Nota 2: Punctajul complet va fi acordat numai dacă deosebirile vor fi prezentate comparativ şi nu separat.",
              "Nota 3: Nu este necesară precizarea numelor statelor, se poate face referire la statele respective cu literele cu care sunt marcate pe hartă."
            ],
            maxPoints: 6,
            items: [
              {
                id: "I.D",
                prompt: "Prezentați cele trei deosebiri comparative între clima statului A și clima statului H:",
                type: "open_text",
                points: 6,
                pointSteps: [0, 1, 2, 3, 4, 5, 6],
                baremText: "Se acordă câte 2p pentru fiecare deosebire corect formulată între clima statului marcat, pe hartă, cu litera A (Italia) şi clima statului marcat, pe hartă, cu litera H (Norvegia). Pentru prezentarea separată a celor două state se acordă jumătate de punctaj. Pentru răspuns parțial corect/incomplet se acordă 1p.",
                modelAnswer: "1. Tipul de climă: în statul A (Italia) predomină climatul mediteranean (subtropical), în timp ce în statul H (Norvegia) predomină climatul temperat-oceanic (în vest/sud) și climatul subpolar (în nord).\n2. Temperaturile medii anuale: în statul A temperaturile medii anuale sunt mai ridicate (14–18 °C), comparativ cu statul H, unde temperaturile medii anuale sunt mai scăzute (0–7 °C).\n3. Precipitațiile medii anuale: în statul H cantitățile de precipitații pe țărmul vestic sunt foarte bogate (peste 1500–2000 mm/an) și cad pe tot parcursul anului, pe când în statul A precipitațiile sunt mai reduse (500–800 mm/an în zonele joase) și cad predominant iarna, verile fiind secetoase."
              }
            ]
          },
          {
            letter: "E",
            instruction: "Pentru statul marcat, pe hartă, cu litera D, precizați numele a:",
            maxPoints: 4,
            items: [
              {
                id: "I.E.1",
                prompt: "1. două unități de relief;",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "2 unități de relief din Franța – 2p (câte 1p pentru fiecare).",
                modelAnswer: "Masivul Central Francez, Munții Alpi (alte variante corecte: Munții Pirinei, Munții Vosgi, Munții Jura, Bazinul Parizian, Bazinul Aquitaniei, Masivul Armorican)."
              },
              {
                id: "I.E.2",
                prompt: "2. două ape curgătoare.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "2 ape curgătoare din Franța – 2p (câte 1p pentru fiecare).",
                modelAnswer: "Sena, Loara (alte variante corecte: Ron, Garonne, Rin)."
              }
            ]
          }
        ]
      },
      II: {
        title: "SUBIECTUL al II-lea",
        maxPoints: 30,
        mapImage: "assets/images/2023-var-06/map_ro.png",
        mapCaption: "Harta de mai sus se referă la subiectul II A – E. Pe hartă sunt marcate unităţi de relief cu litere, oraşe cu numere de la 1 la 6 şi râuri cu numere de la 7 la 12.",
        sections: [
          {
            letter: "A",
            instruction: "Precizaţi:",
            maxPoints: 4,
            items: [
              {
                id: "II.A.1",
                prompt: "1. numele oraşului marcat, pe hartă, cu numărul 5;",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Buzău", "Buzau"],
                numericRange: null,
                unit: "",
                baremText: "5 – Buzău (2p)"
              },
              {
                id: "II.A.2",
                prompt: "2. numele râului marcat, pe hartă, cu numărul 10.",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Jiu", "Jiul"],
                numericRange: null,
                unit: "",
                baremText: "10 – Jiu (2p)"
              }
            ]
          },
          {
            letter: "B",
            instruction: "Scrieţi, pe foaia de examen, răspunsurile corecte care completează afirmaţiile de mai jos:",
            maxPoints: 6,
            items: [
              {
                id: "II.B.1",
                prompt: "1. Râul marcat, pe hartă, cu numărul 8 se numește ...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Someș", "Somes", "Someșul"],
                numericRange: null,
                unit: "",
                baremText: "8 – Someș (2p)"
              },
              {
                id: "II.B.2",
                prompt: "2. Orașul marcat, pe hartă, cu numărul 1 se numește...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Botoșani", "Botosani"],
                numericRange: null,
                unit: "",
                baremText: "1 – Botoșani (2p)"
              },
              {
                id: "II.B.3",
                prompt: "3. În unitatea de relief marcată, pe hartă, cu litera F pătrund influențe climatice ...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["submediteraneene", "mediteraneene"],
                numericRange: null,
                unit: "",
                baremText: "submediteraneene (2p)"
              }
            ]
          },
          {
            letter: "C",
            instruction: "Scrieţi, pe foaia de examen, litera corespunzătoare răspunsului corect pentru fiecare dintre afirmaţiile de mai jos:",
            maxPoints: 10,
            items: [
              {
                id: "II.C.1",
                prompt: "1. Râul Bistrița este marcat, pe hartă, cu numărul:",
                type: "mcq",
                points: 2,
                options: { a: "7", b: "9", c: "11", d: "12" },
                correctOption: "c",
                baremText: "c (2p)"
              },
              {
                id: "II.C.2",
                prompt: "2. Orașul marcat, pe hartă, cu numărul 6 se numește:",
                type: "mcq",
                points: 2,
                options: { a: "Alexandria", b: "Călărași", c: "Giurgiu", d: "Slobozia" },
                correctOption: "b",
                baremText: "b (2p)"
              },
              {
                id: "II.C.3",
                prompt: "3. Râul marcat, pe hartă, cu numărul 12 străbate orașul:",
                type: "mcq",
                points: 2,
                options: { a: "București", b: "Pitești", c: "Ploiești", d: "Târgoviște" },
                correctOption: "a",
                baremText: "a (2p)"
              },
              {
                id: "II.C.4",
                prompt: "4. Subcarpații Moldovei reprezintă unitatea de relief marcată, pe hartă, cu litera:",
                type: "mcq",
                points: 2,
                options: { a: "E", b: "F", c: "G", d: "H" },
                correctOption: "d",
                baremText: "d (2p)"
              },
              {
                id: "II.C.5",
                prompt: "5. Orașul marcat, pe hartă, cu numărul 2 este străbătut de râul:",
                type: "mcq",
                points: 2,
                options: { a: "Bega", b: "Crișul Alb", c: "Crișul Negru", d: "Crișul Repede" },
                correctOption: "d",
                baremText: "d (2p)"
              }
            ]
          },
          {
            letter: "D",
            instruction: "Prezentați trei deosebiri între relieful unităţii marcate, pe hartă, cu litera A şi relieful unităţii marcate, pe hartă, cu litera E.",
            notes: [
              "Nota 1: Deosebirile se pot referi la oricare dintre următoarele aspecte ale reliefului: mod de formare, categorii/tipuri de roci pe care s-a format relieful, altitudini, gradul de fragmentare, trepte de relief, tipuri genetice de relief, orientarea culmilor şi a văilor principale, dispunerea depresiunilor, alte aspecte specifice ale reliefului.",
              "Nota 2: Punctajul complet va fi acordat numai dacă cele trei deosebiri vor fi prezentate comparativ şi nu separat.",
              "Nota 3: Nu este necesară precizarea numelor unităților de relief, se poate face referire la unităţile de relief respective cu literele cu care sunt marcate pe hartă."
            ],
            maxPoints: 6,
            items: [
              {
                id: "II.D",
                prompt: "Prezentați cele trei deosebiri comparative între relieful unității A și relieful unității E:",
                type: "open_text",
                points: 6,
                pointSteps: [0, 1, 2, 3, 4, 5, 6],
                baremText: "Se acordă câte 2p pentru fiecare deosebire corect formulată între relieful unității marcate, pe hartă, cu litera A (Grupa Făgăraș) şi relieful unității marcate, pe hartă, cu litera E (Podișul Bârladului). Pentru tratarea separată se acordă jumătate din punctaj. Pentru răspuns parțial corect/incomplet se acordă 1p.",
                modelAnswer: "1. Altitudini: unitatea A (Grupa Făgăraș) are altitudini foarte mari, depășind 2500 m (Vf. Moldoveanu – 2544 m), comparativ cu unitatea E (Podișul Bârladului), care are altitudini mult mai mici, în general între 200 m și 500 m (maxim 564 m).\n2. Mod de formare: unitatea A s-a format prin încrețirea scoarței terestre în orogeneza alpină, pe când unitatea E s-a format prin sedimentare (depunerea sedimentelor în fosta Mare Sarmatică) și eroziune fluvială.\n3. Tipuri de roci și relief: în unitatea A predomină rocile dure (șisturi cristaline) și este prezent relieful glaciar (circuri, văi glaciare, creste ascuțite), pe când în unitatea E predomină rocile sedimentare friabile (nisipuri, argile, marne, pietrișuri) și predomină relieful structural de cueste și alunecările de teren."
              }
            ]
          },
          {
            letter: "E",
            instruction: "Prezentați două premise naturale care favorizează cultivarea cerealelor în subunitatea de relief marcată, pe hartă, cu litera C.",
            maxPoints: 4,
            items: [
              {
                id: "II.E",
                prompt: "Prezentați cele două premise naturale pentru subunitatea C (Câmpia Olt-Argeș / Câmpia Boianului / Câmpia Română):",
                type: "open_text",
                points: 4,
                pointSteps: [0, 1, 2, 3, 4],
                baremText: "Se acordă 4p, câte 2p pentru fiecare premisă naturală corect prezentată. Pentru fiecare răspuns parțial corect/incomplet se acordă câte 1p. În situația în care candidatul precizează, de exemplu, doar relief/soluri/climă etc., fără însă a explica complet modul în care acestea favorizează cultivarea cerealelor, se acordă 1p.",
                modelAnswer: "1. Relieful neted, de câmpie joasă, slab fragmentat, care favorizează utilizarea mecanizată a terenurilor agricole pe suprafețe extinse.\n2. Solurile fertile din clasa cernisolurilor (cernoziomuri și soluri brun-roșcate/preluvosoluri), care oferă nutrienții necesari obținerii unor recolte bogate de grâu și porumb."
              }
            ]
          }
        ]
      },
      III: {
        title: "SUBIECTUL al III-lea",
        maxPoints: 30,
        chartImage: "assets/images/2023-var-06/chart.png",
        chartCaption: "Reprezentarea grafică de mai jos se referă la subiectul III A-B și prezintă procentul persoanelor angajate în turism, pe sexe, pentru câteva state din Uniunea Europeană, la nivelul anului 2020. (Sursa: Eurostat)",
        sections: [
          {
            letter: "A",
            instruction: "Precizați:",
            maxPoints: 4,
            items: [
              {
                id: "III.A.1",
                prompt: "1. numele statului care înregistrează cel mai ridicat procent de bărbați angajați în turism, precum și valoarea acestui procent;",
                type: "multi_short_text",
                points: 2,
                fields: [
                  { label: "Statul", points: 1, acceptedAnswers: ["Malta"] },
                  { label: "Valoarea (%)", points: 1, acceptedAnswers: [], numericRange: [63, 65], unit: "%" }
                ],
                baremText: "Malta – 1p; se acceptă orice valoare cuprinsă între 63% și 65% – 1p."
              },
              {
                id: "III.A.2",
                prompt: "2. numele statului care înregistrează un procent egal de bărbați și de femei angajați în turism, precum și valoarea acestui procent.",
                type: "multi_short_text",
                points: 2,
                fields: [
                  { label: "Statul", points: 1, acceptedAnswers: ["Belgia"] },
                  { label: "Valoarea (%)", points: 1, acceptedAnswers: [], numericRange: [49, 51], unit: "%" }
                ],
                baremText: "Belgia – 1p; se acceptă orice valoare cuprinsă între 49% și 51% – 1p."
              }
            ]
          },
          {
            letter: "B",
            instruction: "Calculați:",
            maxPoints: 6,
            items: [
              {
                id: "III.B.1",
                prompt: "1. Calculați diferența dintre procentul de bărbați și procentul de femei angajați în turism, în Grecia.",
                type: "short_text",
                points: 2,
                acceptedAnswers: [],
                numericRange: [9, 11],
                unit: "%",
                baremText: "Se acceptă orice valoare cuprinsă între 9% și 11% – 2p."
              },
              {
                id: "III.B.2",
                prompt: "2. Calculați diferența dintre procentul de femei angajate în turism, în România și în Slovenia.",
                type: "short_text",
                points: 2,
                acceptedAnswers: [],
                numericRange: [4, 8],
                unit: "%",
                baremText: "Se acceptă orice valoare cuprinsă între 4% și 8% – 2p."
              },
              {
                id: "III.B.3",
                prompt: "3. Calculați diferența dintre procentul de bărbați angajați în turism, în Franța și în România.",
                type: "short_text",
                points: 2,
                acceptedAnswers: [],
                numericRange: [10.5, 14],
                unit: "%",
                baremText: "Se acceptă orice valoare cuprinsă între 10,5% și 14% – 2p."
              }
            ]
          },
          {
            letter: "C",
            instruction: "Pentru Germania, precizaţi numele a:",
            maxPoints: 10,
            items: [
              {
                id: "III.C.1",
                prompt: "1. două state vecine membre ale Uniunii Europene;",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "2 state vecine membre ale Uniunii Europene – 2p (câte 1p pentru fiecare).",
                modelAnswer: "Franța, Polonia (alte variante corecte: Danemarca, Țările de Jos, Belgia, Luxemburg, Austria, Cehia)."
              },
              {
                id: "III.C.2",
                prompt: "2. trei unități de relief;",
                type: "open_text",
                points: 3,
                pointSteps: [0, 1, 2, 3],
                baremText: "3 unități de relief – 3p (câte 1p pentru fiecare).",
                modelAnswer: "Câmpia Germano-Polonă (Nord-Europeană), Munții Pădurea Neagră, Alpii Bavariei (alte variante corecte: Podișul Bavariei, Munții Harz, Masivul Șistos Renan, Munții Metaliferi)."
              },
              {
                id: "III.C.3",
                prompt: "3. două ape curgătoare;",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "2 ape curgătoare – 2p (câte 1p pentru fiecare).",
                modelAnswer: "Rin, Dunărea (alte variante corecte: Elba, Oder, Weser, Main, Moselle)."
              },
              {
                id: "III.C.4",
                prompt: "4. trei orașe.",
                type: "open_text",
                points: 3,
                pointSteps: [0, 1, 2, 3],
                baremText: "3 orașe – 3p (câte 1p pentru fiecare).",
                modelAnswer: "Berlin, Hamburg, München (alte variante corecte: Frankfurt pe Main, Köln, Stuttgart, Düsseldorf, Leipzig, Dresda)."
              }
            ]
          },
          {
            letter: "D",
            instruction: "Tabelul de mai jos prezintă numărul de născuți vii, la nivelul unor orașe europene, pentru anii 2015 și 2020. (Sursa: Eurostat)",
            table: {
              headers: ["Anul", "Barcelona", "Budapesta", "Hamburg", "Lyon", "Plovdiv"],
              rows: [
                ["2015", "33.809", "16.086", "19.768", "19.679", "3.631"],
                ["2020", "28.353", "14.623", "20.431", "17.846", "3.205"]
              ]
            },
            maxPoints: 6,
            items: [
              {
                id: "III.D.1",
                prompt: "1. Precizați numele orașului care a avut o evoluție pozitivă a numărului de născuți vii în perioada dată.",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Hamburg"],
                numericRange: null,
                unit: "",
                baremText: "Hamburg – 2p."
              },
              {
                id: "III.D.2",
                prompt: "2. Calculaţi cu cât a scăzut numărul de născuți vii în orașul din Bulgaria în perioada dată.",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["426", "426 născuți vii", "426 nascuti vii"],
                numericRange: [426, 426],
                unit: "născuți vii",
                baremText: "426 născuți vii – 2p."
              },
              {
                id: "III.D.3",
                prompt: "3. Calculaţi cu cât a scăzut numărul de născuți vii în orașul din Spania în perioada dată.",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["5.456", "5456", "5.456 născuți vii", "5456 născuți vii"],
                numericRange: [5456, 5456],
                unit: "născuți vii",
                baremText: "5.456 născuți vii – 2p."
              }
            ]
          },
          {
            letter: "E",
            instruction: "Precizați numele a patru state fondatoare ale Uniunii Europene.",
            maxPoints: 4,
            items: [
              {
                id: "III.E",
                prompt: "Precizați numele a patru state fondatoare ale Uniunii Europene:",
                type: "open_text",
                points: 4,
                pointSteps: [0, 1, 2, 3, 4],
                baremText: "4 state fondatoare ale Uniunii Europene – 4p (câte 1p pentru fiecare: Franța, Germania, Italia, Belgia, Țările de Jos/Olanda, Luxemburg).",
                modelAnswer: "Franța, Germania, Italia, Belgia (alte variante corecte: Țările de Jos/Olanda, Luxemburg)."
              }
            ]
          }
        ]
      }
    }
  },

  // =========================================================================
  // 4. 2023 - Simulare clasa a XII-a
  // =========================================================================
  {
    id: "2023-simulare",
    year: 2023,
    session: "Simulare clasa a XII-a",
    variant: "Simulare",
    pdfSubject: "assets/pdfs/E_d_geografie_2023_var_simulare_LRO.pdf",
    pdfBarem: "assets/pdfs/E_d_geografie_2023_bar_simulare_LRO.pdf",
    subjects: {
      I: {
        title: "SUBIECTUL I",
        maxPoints: 30,
        mapImage: "assets/images/2023-simulare/map_eu.png",
        mapCaption: "Harta de mai sus se referă la subiectul I A – E. Pe hartă sunt marcate state cu litere şi oraşe-capitală cu numere.",
        sections: [
          {
            letter: "A",
            instruction: "Precizaţi:",
            maxPoints: 4,
            items: [
              {
                id: "I.A.1",
                prompt: "1. numele statului marcat, pe hartă, cu litera J;",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Spania"],
                numericRange: null,
                unit: "",
                baremText: "J – Spania (2p)"
              },
              {
                id: "I.A.2",
                prompt: "2. numele oraşului-capitală marcat, pe hartă, cu numărul 10.",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["București", "Bucuresti"],
                numericRange: null,
                unit: "",
                baremText: "10 – București (2p)"
              }
            ]
          },
          {
            letter: "B",
            instruction: "Scrieţi, pe foaia de examen, răspunsurile corecte care completează afirmaţiile de mai jos:",
            maxPoints: 6,
            items: [
              {
                id: "I.B.1",
                prompt: "1. Orașul-capitală marcat, pe hartă, cu numărul 15 se numește ...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Kiev", "Kyiv"],
                numericRange: null,
                unit: "",
                baremText: "15 – Kiev (2p)"
              },
              {
                id: "I.B.2",
                prompt: "2. Statul marcat, pe hartă, cu litera A se numește ...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Danemarca"],
                numericRange: null,
                unit: "",
                baremText: "A – Danemarca (2p)"
              },
              {
                id: "I.B.3",
                prompt: "3. Orașul marcat, pe hartă, cu numărul 3 este capitala statului numit ...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Portugalia"],
                numericRange: null,
                unit: "",
                baremText: "Portugalia (2p)"
              }
            ]
          },
          {
            letter: "C",
            instruction: "Scrieţi, pe foaia de examen, litera corespunzătoare răspunsului corect pentru fiecare dintre afirmaţiile de mai jos:",
            maxPoints: 10,
            items: [
              {
                id: "I.C.1",
                prompt: "1. Orașul-capitală marcat, pe hartă, cu numărul 5 se numește:",
                type: "mcq",
                points: 2,
                options: { a: "Copenhaga", b: "Helsinki", c: "Oslo", d: "Stockholm" },
                correctOption: "c",
                baremText: "c (2p)"
              },
              {
                id: "I.C.2",
                prompt: "2. Cel mai mare port fluvial după traficul de mărfuri, Duisburg, se află în statul al cărui oraș-capitală este marcat, pe hartă, cu numărul:",
                type: "mcq",
                points: 2,
                options: { a: "6", b: "7", c: "8", d: "9" },
                correctOption: "c",
                baremText: "c (2p)"
              },
              {
                id: "I.C.3",
                prompt: "3. Munții Alpi se desfășoară pe teritoriul statului marcat, pe hartă, cu litera:",
                type: "mcq",
                points: 2,
                options: { a: "D", b: "F", c: "G", d: "I" },
                correctOption: "d",
                baremText: "d (2p)"
              },
              {
                id: "I.C.4",
                prompt: "4. Statul marcat, pe hartă, cu litera H se numește:",
                type: "mcq",
                points: 2,
                options: { a: "Belarus", b: "Estonia", c: "Letonia", d: "Lituania" },
                correctOption: "b",
                baremText: "b (2p)"
              },
              {
                id: "I.C.5",
                prompt: "5. Orașul-capitală marcat, pe hartă, cu numărul 12 este străbătut de fluviul:",
                type: "mcq",
                points: 2,
                options: { a: "Dunărea", b: "Elba", c: "Sena", d: "Tamisa" },
                correctOption: "d",
                baremText: "d (2p)"
              }
            ]
          },
          {
            letter: "D",
            instruction: "Prezentați trei deosebiri între clima statului marcat, pe hartă, cu litera B şi clima statului marcat, pe hartă, cu litera C.",
            notes: [
              "Nota 1: Deosebirile se pot referi la oricare dintre următoarele elemente de climă: factori genetici, tip de climă, temperaturi medii anuale/vara/iarna, amplitudine termică, precipitaţii medii anuale/vara/iarna, vânturi cu frecvenţă ridicată, alte aspecte climatice.",
              "Nota 2: Punctajul complet va fi acordat numai dacă deosebirile vor fi prezentate comparativ şi nu separat.",
              "Nota 3: Nu este necesară precizarea numelor statelor, se poate face referire la statele respective cu literele cu care sunt marcate pe hartă."
            ],
            maxPoints: 6,
            items: [
              {
                id: "I.D",
                prompt: "Prezentați cele trei deosebiri comparative între clima statului B și clima statului C:",
                type: "open_text",
                points: 6,
                pointSteps: [0, 1, 2, 3, 4, 5, 6],
                baremText: "Se acordă câte 2p pentru fiecare deosebire corect formulată între clima Greciei (B) şi clima Irlandei (C). Pentru prezentarea separată se acordă jumătate de punctaj. Pentru răspuns parțial corect/incomplet se acordă 1p.",
                modelAnswer: "1. Tipul de climă: în statul B (Grecia) predomină climatul mediteranean (subtropical), în timp ce în statul C (Irlanda) predomină climatul temperat-oceanic.\n2. Temperaturile medii anuale: în statul B temperaturile medii anuale sunt mai ridicate (16–19 °C), comparativ cu statul C, unde temperaturile medii anuale sunt mai scăzute (9–11 °C).\n3. Precipitațiile medii anuale: în statul C cantitățile medii anuale de precipitații sunt mai bogate (1000–1500 mm/an) și cad uniform pe tot parcursul anului, pe când în statul B sunt mai reduse (400–800 mm/an) și cad predominant iarna, verile fiind secetoase."
              }
            ]
          },
          {
            letter: "E",
            instruction: "Pentru statul marcat, pe hartă, cu litera E, precizați numele a:",
            maxPoints: 4,
            items: [
              {
                id: "I.E.1",
                prompt: "1. două unități de relief;",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "Se acordă câte 1p pentru numele fiecărei unități de relief precizată corect din Ungaria (2x1p = 2p).",
                modelAnswer: "Câmpia Panonică (Marea Câmpie Ungară / Alföld), Munții Bakony (alte variante corecte: Munții Matra, Munții Bükk, Câmpia Mică Ungară / Kisalföld, Munții Mecsek)."
              },
              {
                id: "I.E.2",
                prompt: "2. două orașe.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "Se acordă câte 1p pentru numele fiecărui oraș precizat corect din Ungaria (2x1p = 2p).",
                modelAnswer: "Budapesta, Debrecen (alte variante corecte: Szeged, Miskolc, Pécs, Győr)."
              }
            ]
          }
        ]
      },
      II: {
        title: "SUBIECTUL al II-lea",
        maxPoints: 30,
        mapImage: "assets/images/2023-simulare/map_ro.png",
        mapCaption: "Harta de mai sus se referă la subiectul II A – E. Pe hartă sunt marcate unităţi de relief cu litere, oraşe cu numere de la 1 la 6 şi râuri cu numere de la 7 la 12.",
        sections: [
          {
            letter: "A",
            instruction: "Precizaţi:",
            maxPoints: 4,
            items: [
              {
                id: "II.A.1",
                prompt: "1. numele oraşului marcat, pe hartă, cu numărul 5;",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Tulcea"],
                numericRange: null,
                unit: "",
                baremText: "5 – Tulcea (2p)"
              },
              {
                id: "II.A.2",
                prompt: "2. numele râului marcat, pe hartă, cu numărul 11.",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Buzău", "Buzau", "Buzăul"],
                numericRange: null,
                unit: "",
                baremText: "11 – Buzău (2p)"
              }
            ]
          },
          {
            letter: "B",
            instruction: "Scrieţi, pe foaia de examen, răspunsurile corecte care completează afirmaţiile de mai jos:",
            maxPoints: 6,
            items: [
              {
                id: "II.B.1",
                prompt: "1. Brațul Dunării marcat, pe hartă, cu numărul 12 se numește ...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Chilia"],
                numericRange: null,
                unit: "",
                baremText: "12 – Chilia (2p)"
              },
              {
                id: "II.B.2",
                prompt: "2. Gaz metan se exploatează din unitatea de relief marcată, pe hartă, cu litera ...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["F"],
                numericRange: null,
                unit: "",
                baremText: "F (2p)"
              },
              {
                id: "II.B.3",
                prompt: "3. Orașul marcat, pe hartă, cu numărul 3 se numește ...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Arad"],
                numericRange: null,
                unit: "",
                baremText: "3 – Arad (2p)"
              }
            ]
          },
          {
            letter: "C",
            instruction: "Scrieţi, pe foaia de examen, litera corespunzătoare răspunsului corect pentru fiecare dintre afirmaţiile de mai jos:",
            maxPoints: 10,
            items: [
              {
                id: "II.C.1",
                prompt: "1. Orașul marcat, pe hartă, cu numărul 6 este străbătut de râul numit:",
                type: "mcq",
                points: 2,
                options: { a: "Mureș", b: "Olt", c: "Târnava Mare", d: "Trotuș" },
                correctOption: "b",
                baremText: "b (2p)"
              },
              {
                id: "II.C.2",
                prompt: "2. Minereuri neferoase complexe există în subsolul unității de relief marcate, pe hartă, cu litera:",
                type: "mcq",
                points: 2,
                options: { a: "A", b: "B", c: "E", d: "H" },
                correctOption: "d",
                baremText: "d (2p)"
              },
              {
                id: "II.C.3",
                prompt: "3. Orașul marcat, pe hartă, cu numărul 4 se numește:",
                type: "mcq",
                points: 2,
                options: { a: "Pitești", b: "Ploiești", c: "Slatina", d: "Târgoviște" },
                correctOption: "d",
                baremText: "d (2p)"
              },
              {
                id: "II.C.4",
                prompt: "4. Influențe climatice oceanice pătrund în unitatea de relief marcată, pe hartă, cu litera:",
                type: "mcq",
                points: 2,
                options: { a: "A", b: "B", c: "C", d: "D" },
                correctOption: "a",
                baremText: "a (2p)"
              },
              {
                id: "II.C.5",
                prompt: "5. Cel mai mare oraș, ca număr de locuitori, pe care îl străbate râul marcat, pe hartă, cu numărul 9 se numește:",
                type: "mcq",
                points: 2,
                options: { a: "Alexandria", b: "București", c: "Giurgiu", d: "Pitești" },
                correctOption: "b",
                baremText: "b (2p)"
              }
            ]
          },
          {
            letter: "D",
            instruction: "Prezentați trei deosebiri între relieful unităţii marcate, pe hartă, cu litera C şi relieful unităţii marcate, pe hartă, cu litera G.",
            notes: [
              "Nota 1: Deosebirile se pot referi la oricare dintre următoarele aspecte ale reliefului: mod de formare, categorii/tipuri de roci pe care s-a format relieful, altitudini, gradul de fragmentare, trepte de relief, tipuri genetice de relief, orientarea culmilor şi a văilor principale, dispunerea depresiunilor, alte aspecte specifice ale reliefului.",
              "Nota 2: Punctajul complet va fi acordat numai dacă cele trei deosebiri vor fi prezentate comparativ şi nu separat.",
              "Nota 3: Nu este necesară precizarea numelor unităților de relief, se poate face referire la unităţile de relief respective cu literele cu care sunt marcate pe hartă."
            ],
            maxPoints: 6,
            items: [
              {
                id: "II.D",
                prompt: "Prezentați cele trei deosebiri comparative între relieful unității C și relieful unității G:",
                type: "open_text",
                points: 6,
                pointSteps: [0, 1, 2, 3, 4, 5, 6],
                baremText: "Se acordă câte 2p pentru fiecare deosebire corect formulată între relieful Câmpiei Olteniei (C) şi relieful Munților Banatului (G). Pentru tratarea separată se acordă jumătate din punctaj. Pentru răspuns parțial corect/incomplet se acordă 1p.",
                modelAnswer: "1. Altitudini: unitatea C (Câmpia Olteniei) are altitudini reduse, sub 200 m (în general 30–180 m), comparativ cu unitatea G (Munții Banatului), unde altitudinile depășesc 1400 m (Vf. Piatra Goznei – 1447 m).\n2. Mod de formare: unitatea C s-a format prin sedimentare (depuneri aluviale și eoliene în Cuaternar), în timp ce unitatea G s-a format prin încrețirea scoarței terestre în orogeneza alpină.\n3. Tipuri de relief și roci: în unitatea C predomină rocile sedimentare neconsolidate (nisipuri, loess, pietrișuri) cu relief eolian (dune de nisip) și terase fluviale, pe când în unitatea G predomină rocile dure (șisturi cristaline, calcare, granite) cu relief carstic bine dezvoltat (chei, peșteri, ponoare) și depresiuni intramontane."
              }
            ]
          },
          {
            letter: "E",
            instruction: "Răspundeți la următoarele cerințe:",
            maxPoints: 4,
            items: [
              {
                id: "II.E.1",
                prompt: "1. Explicați lipsa hidrocentralelor în subunitatea de relief marcată, pe hartă, cu litera D.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "Se acordă 2p pentru o explicație corectă a lipsei hidrocentralelor din Podișul Dobrogei de Sud. Pentru răspuns parțial corect/incomplet se acordă 1p (doar relieful/clima/rețeaua hidrografică fără explicație completă).",
                modelAnswer: "În Podișul Dobrogei de Sud (D), clima semiaridă cu precipitații reduse (sub 450 mm/an), substratul calcaros permeabil și relieful jos, cu pante reduse, determină lipsa unor râuri cu debite mari și căderi de apă suficiente pentru amenajarea de hidrocentrale."
              },
              {
                id: "II.E.2",
                prompt: "2. Prezentați o premisă naturală care favorizează cultivarea cerealelor în subunitatea de relief marcată, pe hartă, cu litera B.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "Se acordă 2p pentru prezentarea unei premise naturale care favorizează cultivarea cerealelor în Câmpia Moldovei. Pentru răspuns parțial corect/incomplet se acordă 1p.",
                modelAnswer: "Prezența solurilor foarte fertile din clasa cernisolurilor (cernoziomuri), formate pe depozite loessoide în condiții de climă temperat-continentală, asigură condiții favorabile pentru obținerea unor producții bogate de cereale în Câmpia Moldovei (B)."
              }
            ]
          }
        ]
      },
      III: {
        title: "SUBIECTUL al III-lea",
        maxPoints: 30,
        chartImage: "assets/images/2023-simulare/chart.png",
        chartCaption: "Reprezentarea grafică de mai jos se referă la subiectul III A-B și prezintă lungimea țărmului pentru câteva state europene. (Sursa: Comisia Europeană)",
        sections: [
          {
            letter: "A",
            instruction: "Precizați:",
            maxPoints: 4,
            items: [
              {
                id: "III.A.1",
                prompt: "1. numele a două state insulare care au lungimea țărmului sub 1.700 km;",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "Cipru – 1p; Irlanda – 1p.",
                modelAnswer: "Cipru și Irlanda."
              },
              {
                id: "III.A.2",
                prompt: "2. numele statului din Europa Centrală cu cea mai mare lungime a țărmului, precum și valoarea acesteia.",
                type: "multi_short_text",
                points: 2,
                fields: [
                  { label: "Statul", points: 1, acceptedAnswers: ["Germania"] },
                  { label: "Valoarea (km)", points: 1, acceptedAnswers: [], numericRange: [3600, 3700], unit: "km" }
                ],
                baremText: "Germania – 1p; se acceptă orice valoare cuprinsă între 3.600 și 3.700 km – 1p."
              }
            ]
          },
          {
            letter: "B",
            instruction: "Răspundeți la următoarele cerințe:",
            maxPoints: 6,
            items: [
              {
                id: "III.B.1",
                prompt: "1. Calculați cu cât este mai mare lungimea țărmului din Italia față de lungimea țărmului din Portugalia.",
                type: "short_text",
                points: 2,
                acceptedAnswers: [],
                numericRange: [7800, 8000],
                unit: "km",
                baremText: "Se acceptă orice valoare cuprinsă între 7.800 și 8.000 km – 2p."
              },
              {
                id: "III.B.2",
                prompt: "2. Precizați numele unei mări la care are țărm Germania.",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Marea Nordului", "Marea Baltică", "Marea Baltica"],
                numericRange: null,
                unit: "",
                baremText: "Se acordă 2p pentru oricare dintre Marea Nordului sau Marea Baltică."
              },
              {
                id: "III.B.3",
                prompt: "3. Precizați numele mării la care are țărm Croația.",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Marea Adriatică", "Marea Adriatica", "Marea Mediterană", "Marea Mediterana"],
                numericRange: null,
                unit: "",
                baremText: "Se acordă 2p pentru Marea Adriatică (se acceptă și Marea Mediterană)."
              }
            ]
          },
          {
            letter: "C",
            instruction: "Pentru Serbia, precizaţi numele:",
            maxPoints: 10,
            items: [
              {
                id: "III.C.1",
                prompt: "1. a trei state vecine;",
                type: "open_text",
                points: 3,
                pointSteps: [0, 1, 2, 3],
                baremText: "3 state vecine – 3p (câte 1p pentru fiecare).",
                modelAnswer: "România, Ungaria, Bulgaria (alte variante corecte: Croația, Bosnia și Herțegovina, Muntenegru, Macedonia de Nord, Albania)."
              },
              {
                id: "III.C.2",
                prompt: "2. a două unități de relief;",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "2 unități de relief – 2p (câte 1p pentru fiecare).",
                modelAnswer: "Câmpia Panonică (Voivodina), Alpii Dinarici (alte variante corecte: Munții Carpați / Carpații Sârbești, Munții Balcani)."
              },
              {
                id: "III.C.3",
                prompt: "3. a două cursuri de apă;",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "2 cursuri de apă – 2p (câte 1p pentru fiecare).",
                modelAnswer: "Dunărea, Sava (alte variante corecte: Tisa, Morava, Drina, Timiș)."
              },
              {
                id: "III.C.4",
                prompt: "4. unei hidrocentrale construite în colaborare cu România;",
                type: "short_text",
                points: 1,
                acceptedAnswers: [
                  "Porțile de Fier I",
                  "Portile de Fier I",
                  "Porțile de Fier 1",
                  "Portile de Fier 1",
                  "Porțile de Fier II",
                  "Portile de Fier II",
                  "Porțile de Fier 2",
                  "Portile de Fier 2",
                  "Porțile de Fier"
                ],
                numericRange: null,
                unit: "",
                baremText: "Porțile de Fier I / Porțile de Fier II – 1p."
              },
              {
                id: "III.C.5",
                prompt: "5. a două orașe.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "2 orașe – 2p (câte 1p pentru fiecare).",
                modelAnswer: "Belgrad, Novi Sad (alte variante corecte: Niš, Kragujevac, Subotica)."
              }
            ]
          },
          {
            letter: "D",
            instruction: "Tabelul de mai jos prezintă cantitatea totală de mărfuri transportate în România pe căi ferate și căi rutiere, în anii 1990 și 2021. (Sursa: Institutul Național de Statistică; *Valorile au fost rotunjite.)",
            table: {
              headers: ["Tip de transport", "1990", "2021"],
              rows: [
                ["Transport feroviar", "219 milioane tone", "57 milioane tone"],
                ["Transport rutier", "1.934 milioane tone", "307 milioane tone"]
              ]
            },
            maxPoints: 6,
            items: [
              {
                id: "III.D.1",
                prompt: "1. Calculaţi cu cât a scăzut cantitatea de mărfuri transportate pe căile rutiere în anul 2021 față de anul 1990.",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["1.627 milioane tone", "1627 milioane tone", "1.627", "1627"],
                numericRange: [1627, 1627],
                unit: "milioane tone",
                baremText: "1.627 milioane tone – 2p."
              },
              {
                id: "III.D.2",
                prompt: "2. Calculaţi cu cât a fost mai mare cantitatea de mărfuri transportate pe căi rutiere decât cea transportată pe căi feroviare în anul 2021.",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["250 milioane tone", "250"],
                numericRange: [250, 250],
                unit: "milioane tone",
                baremText: "250 milioane tone – 2p."
              },
              {
                id: "III.D.3",
                prompt: "3. Prezentați o consecință a faptului că transporturile rutiere sunt mult mai utilizate pentru transportul mărfurilor în comparație cu transporturile feroviare.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "Se acordă 2p pentru o consecință corect prezentată. Pentru răspuns parțial corect/incomplet se acordă 1p. În situația în care candidatul precizează, de exemplu, doar poluare/aglomerarea traficului/accesibilitatea mai mare etc., fără însă a prezenta complet consecința, se acordă 1p.",
                modelAnswer: "Utilizarea predominantă a transportului rutier de mărfuri determină creșterea emisiilor de gaze cu efect de seră și a poluării atmosferice și fonice, contribuind la degradarea calității aerului și a drumurilor publice."
              }
            ]
          },
          {
            letter: "E",
            instruction: "Răspundeți la următoarele cerințe:",
            maxPoints: 4,
            items: [
              {
                id: "III.E.1",
                prompt: "1. Prezentați un avantaj economic al faptului că România este o țară carpatică.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "Se acordă 2p pentru un avantaj economic corect prezentat. Pentru răspuns parțial corect/incomplet se acordă 1p. În situația în care candidatul precizează, de exemplu, doar resurse/turism/păduri/păstorit, hidroenergie etc., fără însă a prezenta complet avantajul economic, se acordă 1p.",
                modelAnswer: "Prezența Munților Carpați oferă un potențial hidroenergetic ridicat (datorită râurilor cu debite și pante mari), permițând construirea de hidrocentrale care asigură o parte importantă din energia electrică a țării."
              },
              {
                id: "III.E.2",
                prompt: "2. Prezentați un factor care determină procesul de îmbătrânire demografică a populației Europei în ultimele decenii.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "Se acordă 2p pentru un factor corect prezentat. Pentru răspuns parțial corect/incomplet se acordă 1p. În situația în care candidatul precizează, de exemplu, doar natalitate/bilanț (spor) natural/nivel de trai/condiții sanitare/migrație etc., fără însă a prezenta o explicație completă, se acordă 1p.",
                modelAnswer: "Scăderea accentuată a ratei natalității, determinată de emanciparea femeii, planificarea familială și costul ridicat al creșterii copiilor, reduce ponderea populației tinere și duce la creșterea ponderii populației vârstnice."
              }
            ]
          }
        ]
      }
    }
  },

  // =========================================================================
  // 5. 2023 - Model oficial
  // =========================================================================
  {
    id: "2023-model",
    year: 2023,
    session: "Model oficial",
    variant: "Model",
    pdfSubject: "assets/pdfs/E_d_geografie_2023_var_model.pdf",
    pdfBarem: "assets/pdfs/E_d_geografie_2023_bar_model.pdf",
    subjects: {
      I: {
        title: "SUBIECTUL I",
        maxPoints: 30,
        mapImage: "assets/images/2023-model/map_eu.png",
        mapCaption: "Harta de mai sus se referă la subiectul I A – D. Pe hartă sunt marcate state cu litere şi oraşe-capitală cu numere.",
        sections: [
          {
            letter: "A",
            instruction: "Precizaţi:",
            maxPoints: 4,
            items: [
              {
                id: "I.A.1",
                prompt: "1. numele statului marcat, pe hartă, cu litera A;",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Ungaria"],
                numericRange: null,
                unit: "",
                baremText: "A – Ungaria (2p)"
              },
              {
                id: "I.A.2",
                prompt: "2. numele oraşului-capitală marcat, pe hartă, cu numărul 7.",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Chișinău", "Chisinau"],
                numericRange: null,
                unit: "",
                baremText: "7 – Chișinău (2p)"
              }
            ]
          },
          {
            letter: "B",
            instruction: "Scrieţi, pe foaia de examen, răspunsurile corecte care completează afirmaţiile de mai jos:",
            maxPoints: 6,
            items: [
              {
                id: "I.B.1",
                prompt: "1. Kiev este orașul-capitală marcat, pe hartă, cu numărul ...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["8"],
                numericRange: [8, 8],
                unit: "",
                baremText: "8 (2p)"
              },
              {
                id: "I.B.2",
                prompt: "2. Statul marcat, pe hartă, cu litera J se numește ...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Germania"],
                numericRange: null,
                unit: "",
                baremText: "J – Germania (2p)"
              },
              {
                id: "I.B.3",
                prompt: "3. Orașul-capitală marcat, pe hartă, cu numărul 3 se numește ...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Londra"],
                numericRange: null,
                unit: "",
                baremText: "3 – Londra (2p)"
              }
            ]
          },
          {
            letter: "C",
            instruction: "Scrieţi, pe foaia de examen, litera corespunzătoare răspunsului corect pentru fiecare dintre afirmaţiile de mai jos:",
            maxPoints: 10,
            items: [
              {
                id: "I.C.1",
                prompt: "1. Oraşul Minsk este capitala statului marcat, pe hartă, cu litera:",
                type: "mcq",
                points: 2,
                options: { a: "B", b: "E", c: "F", d: "H" },
                correctOption: "b",
                baremText: "b (2p)"
              },
              {
                id: "I.C.2",
                prompt: "2. Oraşul marcat, pe hartă, cu numărul 11 este capitala statului:",
                type: "mcq",
                points: 2,
                options: { a: "Austria", b: "Cehia", c: "Slovacia", d: "Slovenia" },
                correctOption: "c",
                baremText: "c (2p)"
              },
              {
                id: "I.C.3",
                prompt: "3. Capitala statului marcat, pe hartă, cu litera C se numeşte:",
                type: "mcq",
                points: 2,
                options: { a: "Ljubljana", b: "Podgorica", c: "Skopje", d: "Tirana" },
                correctOption: "c",
                baremText: "c (2p)"
              },
              {
                id: "I.C.4",
                prompt: "4. Statul marcat, pe hartă, cu litera I este situat în Peninsula:",
                type: "mcq",
                points: 2,
                options: { a: "Balcanică", b: "Iberică", c: "Italică", d: "Scandinavă" },
                correctOption: "b",
                baremText: "b (2p)"
              },
              {
                id: "I.C.5",
                prompt: "5. Vulcani activi se găsesc în statul al cărui oraș-capitală este marcat, pe hartă, cu numărul:",
                type: "mcq",
                points: 2,
                options: { a: "2", b: "4", c: "5", d: "10" },
                correctOption: "d",
                baremText: "d (2p)"
              }
            ]
          },
          {
            letter: "D",
            instruction: "Prezentați trei deosebiri între clima statului marcat, pe hartă, cu litera D şi clima statului marcat, pe hartă, cu litera G.",
            notes: [
              "Nota 1: Deosebirile se pot referi la oricare dintre următoarele elemente de climă: factori genetici, tip de climă, temperaturi medii anuale/vara/iarna, amplitudine termică, precipitaţii medii anuale/vara/iarna, vânturi cu frecvenţă ridicată, alte aspecte climatice.",
              "Nota 2: Punctajul complet va fi acordat numai dacă deosebirile vor fi prezentate comparativ şi nu separat.",
              "Nota 3: Nu este necesară precizarea numelor statelor, se poate face referire la statele respective cu literele cu care sunt marcate pe hartă."
            ],
            maxPoints: 6,
            items: [
              {
                id: "I.D",
                prompt: "Prezentați cele trei deosebiri comparative între clima statului D și clima statului G:",
                type: "open_text",
                points: 6,
                pointSteps: [0, 1, 2, 3, 4, 5, 6],
                baremText: "Se acordă câte 2p pentru fiecare deosebire corect formulată între clima Norvegiei (D) şi clima Italiei (G). Pentru prezentarea separată se acordă jumătate de punctaj. Pentru răspuns parțial corect/incomplet se acordă 1p.",
                modelAnswer: "1. Tipul de climă: în statul D (Norvegia) predomină climatul temperat-oceanic și cel subpolar, pe când în statul G (Italia) predomină climatul mediteranean (subtropical).\n2. Temperaturile medii anuale: în statul D temperaturile medii anuale sunt mai scăzute (0–7 °C), comparativ cu statul G, unde temperaturile medii anuale sunt mai ridicate (14–18 °C).\n3. Precipitațiile: în statul D precipitațiile sunt foarte bogate pe litoralul vestic (peste 1500–2000 mm/an) și cad tot anul, în timp ce în statul G precipitațiile sunt mai reduse (500–800 mm/an în zonele joase) și cad predominant iarna, verile fiind secetoase."
              }
            ]
          },
          {
            letter: "E",
            instruction: "Prezentați o cauză:",
            maxPoints: 4,
            items: [
              {
                id: "I.E.1",
                prompt: "1. care determină valorile ridicate ale densităţii populaţiei în regiunea Europei de Vest.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "Se acordă 2p pentru o cauză corect prezentată. Pentru răspuns parțial corect/incomplet se acordă 1p. În situația în care candidatul precizează, de exemplu, doar relief/climă/dezvoltare economică etc., fără însă a prezenta cauza complet, se acordă 1p.",
                modelAnswer: "Nivelul ridicat de dezvoltare economică și industrializarea timpurie din Europa de Vest au determinat o urbanizare intensă și au atras numeroși imigranți, generând o concentrare mare a populației pe unitatea de suprafață."
              },
              {
                id: "I.E.2",
                prompt: "2. a prezenţei reliefului glaciar în Munții Alpi.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "Se acordă 2p pentru o cauză corect prezentată. Pentru răspuns parțial corect/incomplet se acordă 1p. În situația în care candidatul precizează, de exemplu, doar relief/climă etc., fără însă a prezenta cauza complet, se acordă 1p.",
                modelAnswer: "Altitudinile foarte mari ale Munților Alpi (peste 3000–4800 m) determină temperaturi scăzute care au permis instalarea ghețarilor în glaciațiunea cuaternară și menținerea ghețarilor montani actuali, care modelează versanții și formează circuri, văi și creste glaciare."
              }
            ]
          }
        ]
      },
      II: {
        title: "SUBIECTUL al II-lea",
        maxPoints: 30,
        mapImage: "assets/images/2023-model/map_ro.png",
        mapCaption: "Harta de mai sus se referă la subiectul II A – E. Pe hartă sunt marcate unităţi de relief cu litere, oraşe cu numere de la 1 la 6 şi râuri cu numere de la 7 la 12.",
        sections: [
          {
            letter: "A",
            instruction: "Precizaţi:",
            maxPoints: 4,
            items: [
              {
                id: "II.A.1",
                prompt: "1. numele oraşului marcat, pe hartă, cu numărul 2;",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Arad"],
                numericRange: null,
                unit: "",
                baremText: "2 – Arad (2p)"
              },
              {
                id: "II.A.2",
                prompt: "2. numele râului marcat, pe hartă, cu numărul 10.",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Prut", "Prutul"],
                numericRange: null,
                unit: "",
                baremText: "10 – Prut (2p)"
              }
            ]
          },
          {
            letter: "B",
            instruction: "Scrieţi, pe foaia de examen, răspunsurile corecte care completează afirmaţiile de mai jos:",
            maxPoints: 6,
            items: [
              {
                id: "II.B.1",
                prompt: "1. Munții Făgăraș se află în subunitatea de relief marcată, pe hartă, cu litera ...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["H"],
                numericRange: null,
                unit: "",
                baremText: "H (2p)"
              },
              {
                id: "II.B.2",
                prompt: "2. Orașul marcat, pe hartă, cu numărul 5 se numește ...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Galați", "Galati"],
                numericRange: null,
                unit: "",
                baremText: "Galați (2p)"
              },
              {
                id: "II.B.3",
                prompt: "3. Râul marcat, pe hartă, cu numărul 8 se numește ...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Someș", "Somes", "Someșul"],
                numericRange: null,
                unit: "",
                baremText: "8 – Someș (2p)"
              }
            ]
          },
          {
            letter: "C",
            instruction: "Scrieţi, pe foaia de examen, litera corespunzătoare răspunsului corect pentru fiecare dintre afirmaţiile de mai jos:",
            maxPoints: 10,
            items: [
              {
                id: "II.C.1",
                prompt: "1. Influențe climatice oceanice pătrund în subunitatea de relief marcată, pe hartă, cu litera:",
                type: "mcq",
                points: 2,
                options: { a: "A", b: "B", c: "C", d: "F" },
                correctOption: "c",
                baremText: "c (2p)"
              },
              {
                id: "II.C.2",
                prompt: "2. Râul marcat, pe hartă, cu numărul 12:",
                type: "mcq",
                points: 2,
                options: {
                  a: "izvorăște din Carpații de Curbură",
                  b: "izvorăște din Subcarpații Moldovei",
                  c: "străbate orașul Deva",
                  d: "străbate orașul Sibiu"
                },
                correctOption: "c",
                baremText: "c (2p)"
              },
              {
                id: "II.C.3",
                prompt: "3. Oraşul marcat, pe hartă, cu numărul 3 se numeşte:",
                type: "mcq",
                points: 2,
                options: { a: "Baia Mare", b: "Oradea", c: "Satu Mare", d: "Zalău" },
                correctOption: "d",
                baremText: "d (2p)"
              },
              {
                id: "II.C.4",
                prompt: "4. Râul marcat, pe hartă, cu numărul 9 străbate oraşul:",
                type: "mcq",
                points: 2,
                options: { a: "Alexandria", b: "București", c: "Giurgiu", d: "Pitești" },
                correctOption: "b",
                baremText: "b (2p)"
              },
              {
                id: "II.C.5",
                prompt: "5. Din apropierea orașului marcat, pe hartă, cu numărul 1 se exploatează:",
                type: "mcq",
                points: 2,
                options: { a: "gaz metan", b: "marmură", c: "minereu de fier", d: "petrol" },
                correctOption: "d",
                baremText: "d (2p)"
              }
            ]
          },
          {
            letter: "D",
            instruction: "Prezentați trei deosebiri între relieful unităţii marcate, pe hartă, cu litera E şi relieful unităţii marcate, pe hartă, cu litera G.",
            notes: [
              "Nota 1: Deosebirile se pot referi la oricare dintre următoarele aspecte ale reliefului: mod de formare, categorii/tipuri de roci pe care s-a format relieful, altitudini, gradul de fragmentare, trepte de relief, tipuri genetice de relief, orientarea culmilor şi a văilor principale, dispunerea depresiunilor, alte aspecte specifice ale reliefului.",
              "Nota 2: Punctajul complet va fi acordat numai dacă cele trei deosebiri vor fi prezentate comparativ şi nu separat.",
              "Nota 3: Nu este necesară precizarea numelor unităților de relief, se poate face referire la unităţile de relief respective cu literele cu care sunt marcate pe hartă."
            ],
            maxPoints: 6,
            items: [
              {
                id: "II.D",
                prompt: "Prezentați cele trei deosebiri comparative între relieful unității E și relieful unității G:",
                type: "open_text",
                points: 6,
                pointSteps: [0, 1, 2, 3, 4, 5, 6],
                baremText: "Se acordă câte 2p pentru fiecare deosebire corect formulată între relieful Subcarpaților Curburii (E) şi relieful Munților Banatului (G). Pentru tratarea separată se acordă jumătate din punctaj. Pentru răspuns parțial corect/incomplet se acordă 1p.",
                modelAnswer: "1. Altitudini: unitatea G (Munții Banatului) are altitudini mai mari, ajungând la 1447 m (Vf. Piatra Goznei), comparativ cu unitatea E (Subcarpații Curburii), care are altitudini mai mici, de regulă între 400 m și 900 m (maxim 996 m – Măgura Odobești).\n2. Tipuri de roci: în unitatea E predomină rocile sedimentare cutate (argile, marne, nisipuri, gresii, conglomerate, sare), pe când în unitatea G predomină rocile dure (șisturi cristaline, granite și calcare).\n3. Tipuri de relief specific: în unitatea E se dezvoltă intens alunecările de teren, torenții și vulcanii noroioși (Berca), pe când în unitatea G este bine dezvoltat relieful carstic (chei – Cheile Nerei, Cheile Carașului, peșteri)."
              }
            ]
          },
          {
            letter: "E",
            instruction: "Prezentaţi două cauze ale absenţei amenajărilor hidroenergetice pe râurile care străbat unitatea de relief marcată, pe hartă, cu litera A.",
            maxPoints: 4,
            items: [
              {
                id: "II.E",
                prompt: "Prezentați cele două cauze pentru unitatea A (Podișul Dobrogei):",
                type: "open_text",
                points: 4,
                pointSteps: [0, 1, 2, 3, 4],
                baremText: "Se acordă 4p, câte 2p pentru fiecare cauză corect prezentată. Pentru răspuns parțial corect/incomplet se acordă 1p. În situația în care candidatul precizează, de exemplu, doar relief/climă etc., fără însă a prezenta cauza complet, se acordă 1p.",
                modelAnswer: "1. Clima temperat-continentală cu pronunțat caracter de ariditate (precipitații reduse, sub 450 mm/an) determină debite foarte mici ale râurilor interioare, multe dintre ele având scurgere temporară și secând vara.\n2. Relieful jos de podiș (cu altitudini predominant sub 300–400 m) și pantele reduse de scurgere nu oferă căderi de apă suficiente pentru obținerea unui potențial hidroenergetic rentabil."
              }
            ]
          }
        ]
      },
      III: {
        title: "SUBIECTUL al III-lea",
        maxPoints: 30,
        chartImage: "assets/images/2023-model/chart.png",
        chartCaption: "Reprezentarea grafică de mai jos se referă la subiectul III A - B şi prezintă rata natalităţii şi rata mortalităţii în câteva state ale Uniunii Europene, în anul 2008, exprimate la mia de locuitori (‰). (Sursa: Institutul Naţional de Statistică)",
        sections: [
          {
            letter: "A",
            instruction: "Precizaţi:",
            maxPoints: 4,
            items: [
              {
                id: "III.A.1",
                prompt: "1. valoarea cea mai mare a ratei natalităţii, precum şi numele statului în care s-a înregistrat;",
                type: "multi_short_text",
                points: 2,
                fields: [
                  { label: "Valoarea (‰)", points: 1, acceptedAnswers: [], numericRange: [16.9, 17.1], unit: "‰" },
                  { label: "Statul", points: 1, acceptedAnswers: ["Irlanda"] }
                ],
                baremText: "Se acceptă orice valoare cuprinsă între 16,9 și 17,1 ‰ – 1p; Irlanda – 1p."
              },
              {
                id: "III.A.2",
                prompt: "2. valoarea cea mai mare a ratei mortalităţii, precum şi numele statului în care s-a înregistrat.",
                type: "multi_short_text",
                points: 2,
                fields: [
                  { label: "Valoarea (‰)", points: 1, acceptedAnswers: [], numericRange: [13.5, 13.9], unit: "‰" },
                  { label: "Statul", points: 1, acceptedAnswers: ["Letonia"] }
                ],
                baremText: "Se acceptă orice valoare cuprinsă între 13,5 și 13,9 ‰ – 1p; Letonia – 1p."
              }
            ]
          },
          {
            letter: "B",
            instruction: "Calculați:",
            maxPoints: 6,
            items: [
              {
                id: "III.B.1",
                prompt: "1. bilanțul (sporul) natural în România.",
                type: "short_text",
                points: 2,
                acceptedAnswers: [],
                numericRange: [-2, -1.5],
                unit: "‰",
                baremText: "Se acceptă orice valoare cuprinsă între -1,5 și -2 ‰ – 2p."
              },
              {
                id: "III.B.2",
                prompt: "2. bilanțul (sporul) natural în Portugalia.",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["0", "0‰", "0 ‰"],
                numericRange: [-0.1, 0.1],
                unit: "‰",
                baremText: "0 ‰ (se acceptă orice valoare cuprinsă între 0,1 și -0,1 ‰) – 2p."
              },
              {
                id: "III.B.3",
                prompt: "3. bilanțul (sporul) natural în Malta.",
                type: "short_text",
                points: 2,
                acceptedAnswers: [],
                numericRange: [2, 2.4],
                unit: "‰",
                baremText: "Se acceptă orice valoare cuprinsă între 2 și 2,4 ‰ – 2p."
              }
            ]
          },
          {
            letter: "C",
            instruction: "Pentru Grecia, precizaţi:",
            maxPoints: 10,
            items: [
              {
                id: "III.C.1",
                prompt: "1. numele a două insule sau arhipelaguri (pot fi o insulă și un arhipelag) care aparţin acestui stat;",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "2 insule / arhipelaguri (pot fi o insulă și un arhipelag) – 2p (câte 1p pentru fiecare).",
                modelAnswer: "Creta, Insulele Ciclade (alte variante corecte: Rodos, Corfu, Eubeea, Santorini, Mykonos, Insulele Ionice, Sporade, Dodecanez)."
              },
              {
                id: "III.C.2",
                prompt: "2. numele a trei oraşe;",
                type: "open_text",
                points: 3,
                pointSteps: [0, 1, 2, 3],
                baremText: "3 orașe – 3p (câte 1p pentru fiecare).",
                modelAnswer: "Atena, Salonic, Pireu (alte variante corecte: Patras, Heraklion, Larisa, Kavala)."
              },
              {
                id: "III.C.3",
                prompt: "3. numele a două unităţi de relief;",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "2 unități de relief – 2p (câte 1p pentru fiecare).",
                modelAnswer: "Munții Pindului, Munții Olimp (alte variante corecte: Munții Rodopi, Câmpia Tesaliei, Câmpia Salonicului)."
              },
              {
                id: "III.C.4",
                prompt: "4. numele a două obiective turistice;",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "2 obiective turistice – 2p (câte 1p pentru fiecare).",
                modelAnswer: "Acropola din Atena (Partenonul), Mănăstirile Meteora (alte variante corecte: Muntele Athos, Oracolul din Delfi, Palatul din Knossos, Olympia)."
              },
              {
                id: "III.C.5",
                prompt: "5. un tip de cultură agricolă specifică.",
                type: "short_text",
                points: 1,
                acceptedAnswers: [
                  "măslin",
                  "maslin",
                  "măslini",
                  "maslini",
                  "viță-de-vie",
                  "vita-de-vie",
                  "viță de vie",
                  "vita de vie",
                  "citrice",
                  "tutun",
                  "bumbac",
                  "smochini",
                  "grâu",
                  "grau"
                ],
                numericRange: null,
                unit: "",
                baremText: "Un tip de cultură agricolă specifică – 1p (ex. măslin, viță-de-vie, citrice, tutun, bumbac)."
              }
            ]
          },
          {
            letter: "D",
            instruction: "Aveţi în vedere următorul tabel: (Sursa: EU transport in figures, Statistical pocketbook, 2013)",
            table: {
              headers: ["Statul", "Suprafața (km²)", "Lungimea rețelei feroviare totală (km)", "din care electrificată (km)"],
              rows: [
                ["Germania", "357.114", "33.576", "19.826"],
                ["Norvegia", "323.802", "4.154", "2.551"]
              ]
            },
            maxPoints: 6,
            items: [
              {
                id: "III.D.1",
                prompt: "1. Calculaţi lungimea rețelei feroviare neelectrificate din Germania.",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["13.750 km", "13750 km", "13.750", "13750"],
                numericRange: [13750, 13750],
                unit: "km",
                baremText: "13.750 km – 2p."
              },
              {
                id: "III.D.2",
                prompt: "2. Prezentați două cauze care explică lungimea mai redusă a reţelei feroviare în Norvegia față de Germania, în condiţiile în care cele două state au suprafeţe apropiate ca mărime.",
                type: "open_text",
                points: 4,
                pointSteps: [0, 1, 2, 3, 4],
                baremText: "Se acordă 4p, câte 2p pentru fiecare cauză corect prezentată. Pentru răspuns parțial corect/incomplet se acordă 1p. În situația în care candidatul precizează, de exemplu, doar relief/climă/nr. locuitori etc., fără însă a prezenta cauza complet, se acordă 1p.",
                modelAnswer: "1. Relieful predominant montan și accidentat al Norvegiei (Alpii Scandinaviei, fiorduri adânci), comparativ cu relieful mai jos și mai accesibil al Germaniei (Câmpia Germano-Polonă, podișuri și munți joși), face construcția căilor ferate mult mai dificilă și costisitoare în Norvegia.\n2. Numărul mult mai mic de locuitori și densitatea redusă a populației în Norvegia (cca 5 milioane locuitori) față de Germania (peste 80 milioane locuitori) determină o cerere mai scăzută pentru transportul feroviar și o rețea mai puțin densă."
              }
            ]
          },
          {
            letter: "E",
            instruction: "Uniunea Europeană reprezintă o entitate politică, socială şi economică, formată, în prezent, din 27 de state. Precizaţi:",
            maxPoints: 4,
            items: [
              {
                id: "III.E.1",
                prompt: "1. două simboluri (însemne) ale Uniunii Europene;",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "2 simboluri (însemne) ale Uniunii Europene – 2p (câte 1p pentru fiecare) (oricare două dintre: drapel, imn, Ziua Europei, moneda, deviza etc.).",
                modelAnswer: "Drapelul Uniunii Europene și Imnul Europei (Oda Bucuriei) (alte variante corecte: Ziua Europei – 9 mai, moneda unică euro, deviza „Unitate în diversitate”)."
              },
              {
                id: "III.E.2",
                prompt: "2. numele a două state considerate membre fondatoare ale Uniunii Europene.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "2 state considerate membre fondatoare ale Uniunii Europene – 2p (câte 1p pentru fiecare) (oricare două dintre: Germania, Franța, Italia, Belgia, Luxemburg, Nederland/Netherlands/Țările de Jos/Olanda).",
                modelAnswer: "Franța și Germania (alte variante corecte: Italia, Belgia, Luxemburg, Țările de Jos/Olanda)."
              }
            ]
          }
        ]
      }
    }
  }
);
