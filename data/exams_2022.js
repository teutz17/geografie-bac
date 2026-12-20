window.BAC_EXAMS = window.BAC_EXAMS || [];
window.BAC_EXAMS.push(
  // =========================================================================
  // 1. 2022 - Sesiunea de vară - Varianta 1
  // =========================================================================
  {
    id: "2022-var-01",
    year: 2022,
    session: "Sesiunea de vară",
    variant: "Varianta 1",
    pdfSubject: "assets/pdfs/E_d_geografie_2022_var_01_LRO.pdf",
    pdfBarem: "assets/pdfs/E_d_geografie_2022_bar_01_LRO.pdf",
    subjects: {
      I: {
        title: "SUBIECTUL I",
        maxPoints: 30,
        mapImage: "assets/images/2022-var-01/map_eu.png",
        mapCaption: "Harta de mai sus se referă la subiectul I A – D. Pe hartă sunt marcate state cu litere și orașe-capitală cu numere.",
        sections: [
          {
            letter: "A",
            instruction: "Precizați:",
            maxPoints: 4,
            items: [
              {
                id: "I.A.1",
                prompt: "1. numele statului marcat, pe hartă, cu litera E;",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Portugalia"],
                numericRange: null,
                unit: "",
                baremText: "1. E – Portugalia (2p)"
              },
              {
                id: "I.A.2",
                prompt: "2. numele orașului-capitală marcat, pe hartă, cu numărul 13.",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Praga"],
                numericRange: null,
                unit: "",
                baremText: "2. 13 – Praga (2p)"
              }
            ]
          },
          {
            letter: "B",
            instruction: "Scrieți, pe foaia de examen, răspunsurile corecte care completează afirmațiile de mai jos:",
            maxPoints: 6,
            items: [
              {
                id: "I.B.1",
                prompt: "1. Orașul-capitală Roma este marcat, pe hartă, cu numărul ...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["1"],
                numericRange: [1, 1],
                unit: "",
                baremText: "1. 1 (2p)"
              },
              {
                id: "I.B.2",
                prompt: "2. Statul marcat, pe hartă, cu litera H se numește ...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Serbia"],
                numericRange: null,
                unit: "",
                baremText: "2. H – Serbia (2p)"
              },
              {
                id: "I.B.3",
                prompt: "3. Orașul-capitală marcat, pe hartă, cu numărul 14 se numește ...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Madrid"],
                numericRange: null,
                unit: "",
                baremText: "3. 14 – Madrid (2p)"
              }
            ]
          },
          {
            letter: "C",
            instruction: "Scrieți, pe foaia de examen, litera corespunzătoare răspunsului corect pentru fiecare dintre afirmațiile de mai jos:",
            maxPoints: 10,
            items: [
              {
                id: "I.C.1",
                prompt: "1. Orașul-capitală Zagreb este marcat, pe hartă, cu numărul:",
                type: "mcq",
                points: 2,
                options: { a: "3", b: "6", c: "7", d: "11" },
                correctOption: "c",
                baremText: "1. c (2p)"
              },
              {
                id: "I.C.2",
                prompt: "2. Fluviul Tamisa străbate orașul-capitală marcat, pe hartă, cu numărul:",
                type: "mcq",
                points: 2,
                options: { a: "1", b: "12", c: "13", d: "14" },
                correctOption: "b",
                baremText: "2. b (2p)"
              },
              {
                id: "I.C.3",
                prompt: "3. Orașul-capitală marcat, pe hartă, cu numărul 9 se numește:",
                type: "mcq",
                points: 2,
                options: { a: "Copenhaga", b: "Praga", c: "Tallinn", d: "Varșovia" },
                correctOption: "c",
                baremText: "3. c (2p)"
              },
              {
                id: "I.C.4",
                prompt: "4. Vegetație de tip maquis se află în sudul statului marcat, pe hartă, cu litera:",
                type: "mcq",
                points: 2,
                options: { a: "A", b: "B", c: "C", d: "F" },
                correctOption: "b",
                baremText: "4. b (2p)"
              },
              {
                id: "I.C.5",
                prompt: "5. Orașul-capitală al statului marcat, pe hartă, cu litera G se numește:",
                type: "mcq",
                points: 2,
                options: { a: "Belgrad", b: "Chișinău", c: "Skopje", d: "Tirana" },
                correctOption: "b",
                baremText: "5. b (2p)"
              }
            ]
          },
          {
            letter: "D",
            instruction: "Prezentați trei deosebiri între clima statului marcat, pe hartă, cu litera D și clima statului marcat, pe hartă, cu litera J.",
            notes: [
              "Nota 1: Deosebirile se pot referi la oricare dintre următoarele elemente de climă: factori genetici, tip de climă, temperaturi medii anuale/vara/iarna, amplitudine termică, precipitații medii anuale/vara/iarna, vânturi cu frecvență ridicată, alte aspecte climatice.",
              "Nota 2: Punctajul complet va fi acordat numai dacă deosebirile vor fi prezentate comparativ și nu separat.",
              "Nota 3: Nu este necesară precizarea numelor statelor, se poate face referire la statele respective cu literele cu care sunt marcate pe hartă."
            ],
            maxPoints: 6,
            items: [
              {
                id: "I.D",
                prompt: "Prezentați cele trei deosebiri comparative între clima statului D (Norvegia) și clima statului J (Grecia):",
                type: "open_text",
                points: 6,
                pointSteps: [0, 1, 2, 3, 4, 5, 6],
                baremText: "Se acordă câte 2p pentru fiecare deosebire corect formulată între clima Norvegiei și clima Greciei. Pentru prezentarea separată a celor două state se acordă jumătate de punctaj. Pentru fiecare răspuns parțial corect/incomplet se acordă câte 1p.",
                modelAnswer: "1. Tipul de climă: în statul D (Norvegia) predomină clima temperată oceanică în vest și subpolară/montană în nord și la altitudini mari, în timp ce în statul J (Grecia) predomină clima mediteraneeană (subtropicală).\n2. Temperaturile medii anuale: în statul D temperaturile medii anuale sunt mai scăzute (sub 5–7°C, chiar sub 0°C în nord), comparativ cu statul J, unde temperaturile medii anuale depășesc 16–18°C.\n3. Precipitațiile medii anuale și regimul lor: în statul D precipitațiile sunt bogate pe versanții vestici (peste 1.000–2.000 mm/an) și cad pe tot parcursul anului, pe când în statul J precipitațiile sunt mai reduse (400–800 mm/an) și cad preponderent iarna, verile fiind secetoase."
              }
            ]
          },
          {
            letter: "E",
            instruction: "Precizați numele a:",
            maxPoints: 4,
            items: [
              {
                id: "I.E.1",
                prompt: "1. două state pe teritoriul cărora se află Munții Alpi;",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "1. Se acordă 2p, câte 1p pentru fiecare stat pe teritoriul căruia se află Munții Alpi.",
                modelAnswer: "Elveția și Austria (sau Franța, Italia, Germania, Slovenia, Liechtenstein, Monaco)."
              },
              {
                id: "I.E.2",
                prompt: "2. două orașe-port la Marea Neagră.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "2. Se acordă 2p, câte 1p pentru fiecare oraș-port la Marea Neagră.",
                modelAnswer: "Constanța și Varna (sau Mangalia, Burgas, Odesa, Sevastopol, Novorossiisk, Batumi, Trabzon, Samsun)."
              }
            ]
          }
        ]
      },
      II: {
        title: "SUBIECTUL al II-lea",
        maxPoints: 30,
        mapImage: "assets/images/2022-var-01/map_ro.png",
        mapCaption: "Harta de mai sus se referă la subiectul II A – E. Pe hartă sunt marcate unități de relief cu litere, râuri cu numere de la 1 la 6 și orașe cu numere de la 7 la 12.",
        sections: [
          {
            letter: "A",
            instruction: "Precizați:",
            maxPoints: 4,
            items: [
              {
                id: "II.A.1",
                prompt: "1. numele orașului marcat, pe hartă, cu numărul 12;",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Vaslui"],
                numericRange: null,
                unit: "",
                baremText: "1. 12 – Vaslui (2p)"
              },
              {
                id: "II.A.2",
                prompt: "2. numele râului marcat, pe hartă, cu numărul 6.",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Ialomița"],
                numericRange: null,
                unit: "",
                baremText: "2. 6 – Ialomița (2p)"
              }
            ]
          },
          {
            letter: "B",
            instruction: "Scrieți, pe foaia de examen, răspunsurile corecte care completează afirmațiile de mai jos:",
            maxPoints: 6,
            items: [
              {
                id: "II.B.1",
                prompt: "1. Râul marcat, pe hartă, cu numărul 4 se numește ...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Prut"],
                numericRange: null,
                unit: "",
                baremText: "1. 4 – Prut (2p)"
              },
              {
                id: "II.B.2",
                prompt: "2. Munți formați în orogeneza hercinică se găsesc în unitatea de relief marcată, pe hartă, cu litera ...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["A"],
                numericRange: null,
                unit: "",
                baremText: "2. A (2p)"
              },
              {
                id: "II.B.3",
                prompt: "3. Orașul marcat, pe hartă, cu numărul 8 se numește ...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Deva"],
                numericRange: null,
                unit: "",
                baremText: "3. 8 – Deva (2p)"
              }
            ]
          },
          {
            letter: "C",
            instruction: "Scrieți, pe foaia de examen, litera corespunzătoare răspunsului corect pentru fiecare dintre afirmațiile de mai jos:",
            maxPoints: 10,
            items: [
              {
                id: "II.C.1",
                prompt: "1. Orașul Brăila este marcat, pe hartă, cu numărul:",
                type: "mcq",
                points: 2,
                options: { a: "7", b: "9", c: "10", d: "12" },
                correctOption: "c",
                baremText: "1. c (2p)"
              },
              {
                id: "II.C.2",
                prompt: "2. Este străbătută de râul Someș subunitatea de relief marcată, pe hartă, cu litera:",
                type: "mcq",
                points: 2,
                options: { a: "A", b: "E", c: "G", d: "H" },
                correctOption: "b",
                baremText: "2. b (2p)"
              },
              {
                id: "II.C.3",
                prompt: "3. Orașul marcat, pe hartă, cu numărul 11 este străbătut de râul:",
                type: "mcq",
                points: 2,
                options: { a: "Argeș", b: "Dâmbovița", c: "Ialomița", d: "Prahova" },
                correctOption: "b",
                baremText: "3. b (2p)"
              },
              {
                id: "II.C.4",
                prompt: "4. Râul marcat, pe hartă, cu numărul 3 se numește:",
                type: "mcq",
                points: 2,
                options: { a: "Crișul Alb", b: "Crișul Negru", c: "Crișul Repede", d: "Mureș" },
                correctOption: "a",
                baremText: "4. a (2p)"
              },
              {
                id: "II.C.5",
                prompt: "5. Străbate două bazine carbonifere râul marcat, pe hartă, cu numărul:",
                type: "mcq",
                points: 2,
                options: { a: "1", b: "2", c: "3", d: "5" },
                correctOption: "a",
                baremText: "5. a (2p)"
              }
            ]
          },
          {
            letter: "D",
            instruction: "Prezentați trei deosebiri între relieful unității marcate, pe hartă, cu litera C și relieful unității marcate, pe hartă, cu litera F.",
            notes: [
              "Nota 1: Deosebirile se pot referi la oricare dintre următoarele aspecte ale reliefului: mod de formare, categorii/tipuri de roci pe care s-a format relieful, altitudini, gradul de fragmentare, trepte de relief, tipuri genetice de relief, orientarea culmilor și a văilor principale, dispunerea depresiunilor, alte aspecte specifice ale reliefului.",
              "Nota 2: Punctajul complet va fi acordat numai dacă cele trei deosebiri vor fi prezentate comparativ și nu separat.",
              "Nota 3: Nu este necesară precizarea numelor unităților de relief, se poate face referire la unitățile de relief respective cu literele cu care sunt marcate pe hartă."
            ],
            maxPoints: 6,
            items: [
              {
                id: "II.D",
                prompt: "Prezentați cele trei deosebiri comparative între relieful unității C (Grupa Centrală a Carpaților Orientali / Carpații Moldo-Transilvani) și relieful unității F (Subcarpații Curburii):",
                type: "open_text",
                points: 6,
                pointSteps: [0, 1, 2, 3, 4, 5, 6],
                baremText: "Se acordă câte 2p pentru fiecare deosebire corect formulată între relieful Grupei Centrale a Carpaților Orientali (Carpații Moldo-Transilvani) și relieful Subcarpaților Curburii. Pentru tratarea separată se acordă jumătate din punctaj. Pentru fiecare răspuns parțial corect/incomplet se acordă câte 1p.",
                modelAnswer: "1. Altitudini: în unitatea C (Carpații Moldo-Transilvani) altitudinile depășesc 2.000 m (2.100 m în Vf. Pietrosu Călimani), în timp ce în unitatea F (Subcarpații Curburii) altitudinile sunt mai reduse, ajungând în jur de 900–1.000 m (996 m în Măgura Odobești).\n2. Tipuri de roci: unitatea C este alcătuită din trei fâșii paralele de roci (vulcanice în vest, șisturi cristaline în centru și fliș sedimentar în est), spre deosebire de unitatea F, alcătuită exclusiv din roci sedimentare cutate (argile, marne, nisipuri, pietrișuri, gresii, conglomerate).\n3. Tipuri genetice de relief: în unitatea C se întâlnește relief vulcanic (conuri și cratere vulcanice) și relief carstic (chei precum Cheile Bicazului), pe când în unitatea F este specific relieful pe structuri cutate, cu două șiruri de dealuri și două șiruri de depresiuni, precum și vulcanii noroioși și alunecările de teren."
              }
            ]
          },
          {
            letter: "E",
            instruction: "Precizați două:",
            maxPoints: 4,
            items: [
              {
                id: "II.E.1",
                prompt: "1. resurse naturale din subunitatea de relief marcată, pe hartă, cu litera B;",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "1. Se acordă 2p, câte 1p pentru fiecare resursă naturală care se exploatează din sectorul central al Câmpiei Române.",
                modelAnswer: "Petrol și gaze naturale (gaze asociate) (sau soluri fertile de tip cernoziom, ape subterane, nisipuri și pietrișuri de balastieră)."
              },
              {
                id: "II.E.2",
                prompt: "2. influențe climatice care se resimt în unitatea de relief marcată, pe hartă, cu litera D.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "2. Se acordă 2p, câte 1p pentru fiecare influență climatică resimțită în Câmpia de Vest.",
                modelAnswer: "Influențe oceanice (vestice) și influențe submediteraneene (în partea de sud)."
              }
            ]
          }
        ]
      },
      III: {
        title: "SUBIECTUL al III-lea",
        maxPoints: 30,
        chartImage: "assets/images/2022-var-01/chart.png",
        chartCaption: "Reprezentarea grafică de mai jos se referă la subiectul III A-B și prezintă suprafața (exprimată în hectare) cultivată cu cereale în patru state europene în anul 2019. Sursa: Eurostat, 2020",
        sections: [
          {
            letter: "A",
            instruction: "Precizați:",
            maxPoints: 4,
            items: [
              {
                id: "III.A.1",
                prompt: "1. valoarea cea mai mare a suprafeței cultivate cu cereale, precum și numele statului în care se înregistrează;",
                type: "multi_short_text",
                points: 2,
                fields: [
                  { label: "Valoarea (ha)", points: 1, numericRange: [9200000, 9500000] },
                  { label: "Statul", points: 1, acceptedAnswers: ["Franța"] }
                ],
                baremText: "1. se acceptă orice valoare cuprinsă între 9.200.000 și 9.500.000 ha – 1p; Franța – 1p."
              },
              {
                id: "III.A.2",
                prompt: "2. valoarea cea mai mică a suprafeței cultivate cu cereale, precum și numele statului în care se înregistrează.",
                type: "multi_short_text",
                points: 2,
                fields: [
                  { label: "Valoarea (ha)", points: 1, numericRange: [900000, 1100000] },
                  { label: "Statul", points: 1, acceptedAnswers: ["Suedia"] }
                ],
                baremText: "2. se acceptă orice valoare cuprinsă între 900.000 și 1.100.000 ha – 1p; Suedia – 1p."
              }
            ]
          },
          {
            letter: "B",
            instruction: "Rezolvă următoarele cerințe:",
            maxPoints: 6,
            items: [
              {
                id: "III.B.1",
                prompt: "1. Calculați cu cât este mai mare suprafața cultivată cu cereale în România decât în Italia.",
                type: "short_text",
                points: 2,
                acceptedAnswers: [],
                numericRange: [2300000, 2600000],
                unit: "ha",
                baremText: "1. se acceptă orice valoare cuprinsă între 2.300.000 și 2.600.000 ha – 2p."
              },
              {
                id: "III.B.2",
                prompt: "2. Prezentați un factor natural care determină suprafața redusă cultivată cu cereale în Suedia.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "2. se acordă 2p pentru un factor natural corect prezentat. Pentru răspuns parțial corect/incomplet (doar relief/clima/soluri etc., fără prezentare completă) se acordă 1p.",
                modelAnswer: "Clima rece (temperat-rece și subpolară), determinată de poziția la latitudini nordice mari, cu veri scurte și temperaturi medii reduse, nu permite coacerea cerealelor pe suprafețe extinse, limitând terenurile arabile la partea sudică a țării (sau solurile acide, slab fertile de tip podzol / relieful muntos și glaciar)."
              },
              {
                id: "III.B.3",
                prompt: "3. Precizați numele a două unități de relief din România unde se cultivă cereale pe suprafețe mari.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "3. se acordă 2p, câte 1p pentru fiecare unitate de relief din România unde se cultivă cereale pe suprafețe mari.",
                modelAnswer: "Câmpia Română și Câmpia de Vest (sau Podișul Dobrogei, Podișul Moldovei / Câmpia Moldovei, Dealurile de Vest)."
              }
            ]
          },
          {
            letter: "C",
            instruction: "Pentru Ungaria, precizați numele a:",
            maxPoints: 10,
            items: [
              {
                id: "III.C.1",
                prompt: "1. trei state vecine;",
                type: "open_text",
                points: 3,
                pointSteps: [0, 1, 2, 3],
                baremText: "1. 3 state vecine – 3p (câte 1p pentru fiecare).",
                modelAnswer: "România, Slovacia, Austria (sau Ucraina, Serbia, Croația, Slovenia)."
              },
              {
                id: "III.C.2",
                prompt: "2. două unități de relief;",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "2. 2 unități de relief – 2p (câte 1p pentru fiecare).",
                modelAnswer: "Câmpia Panonică (Alföld / Marea Câmpie Ungară, Kisalföld / Mica Câmpie Ungară) și Munții Matra (sau Munții Bakony, Munții Bükk, Munții Mecsek)."
              },
              {
                id: "III.C.3",
                prompt: "3. trei cursuri de apă;",
                type: "open_text",
                points: 3,
                pointSteps: [0, 1, 2, 3],
                baremText: "3. 3 cursuri de apă – 3p (câte 1p pentru fiecare).",
                modelAnswer: "Dunărea, Tisa, Mureș (sau Drava, Rába, Criș, Someș)."
              },
              {
                id: "III.C.4",
                prompt: "4. două orașe.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "4. 2 orașe – 2p (câte 1p pentru fiecare).",
                modelAnswer: "Budapesta și Debrecen (sau Szeged, Miskolc, Pécs, Győr)."
              }
            ]
          },
          {
            letter: "D",
            instruction: "Tabelul de mai jos se referă la subiectul III D-E și prezintă temperaturile medii ale lunilor ianuarie și iulie, precum și temperatura medie anuală înregistrate la stațiile meteorologice din două orașe-capitală europene, marcate cu literele A și B. (Sursa: https://climatecharts.net/)",
            table: {
              headers: [
                "Oraș-capitală",
                "Temperatura medie a lunii ianuarie",
                "Temperatura medie a lunii iulie",
                "Temperatura medie anuală"
              ],
              rows: [
                ["A", "-5,0°C", "17,8°C", "5,4°C"],
                ["B", "12,5°C", "26,5°C", "18,7°C"]
              ]
            },
            maxPoints: 6,
            items: [
              {
                id: "III.D.1",
                prompt: "1. Calculați valoarea amplitudinii termice anuale pentru fiecare dintre cele două orașe.",
                type: "multi_short_text",
                points: 4,
                fields: [
                  { label: "Orașul A (°C)", points: 2, acceptedAnswers: ["22,8°C", "22,8", "22.8°C", "22.8"], numericRange: [22.79, 22.81] },
                  { label: "Orașul B (°C)", points: 2, acceptedAnswers: ["14°C", "14,0°C", "14", "14,0", "14.0"], numericRange: [13.99, 14.01] }
                ],
                baremText: "1. Orașul A 22,8°C – 2p; Orașul B 14°C – 2p."
              },
              {
                id: "III.D.2",
                prompt: "2. Precizați care este orașul A și care este orașul B dintre următoarele: București, Helsinki, Valletta.",
                type: "multi_short_text",
                points: 2,
                fields: [
                  { label: "Orașul A", points: 1, acceptedAnswers: ["Helsinki"] },
                  { label: "Orașul B", points: 1, acceptedAnswers: ["Valletta", "Valetta"] }
                ],
                baremText: "2. A = Helsinki – 1p; B = Valletta – 1p."
              }
            ]
          },
          {
            letter: "E",
            instruction: "Rezolvă următoarele cerințe pe baza tabelului de la punctul D:",
            maxPoints: 4,
            items: [
              {
                id: "III.E.1",
                prompt: "1. Precizați tipul de climă specific pentru orașul-capitală marcat, în tabel, cu litera B.",
                type: "short_text",
                points: 2,
                acceptedAnswers: [
                  "climă mediteraneeană",
                  "mediteraneeană",
                  "climă subtropicală",
                  "subtropicală",
                  "climă mediteraneană",
                  "mediteraneană",
                  "climat mediteraneean",
                  "climat subtropical"
                ],
                numericRange: null,
                unit: "",
                baremText: "1. climă mediteraneeană (subtropicală) – 2p."
              },
              {
                id: "III.E.2",
                prompt: "2. Prezentați o cauză a diferenței dintre valorile temperaturii medii anuale din cele două orașe.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "2. Se acordă 2p pentru o cauză corect prezentată. Pentru răspuns parțial corect/incomplet (doar latitudinea/poziția geografică/radiația solară etc., fără explicație completă) se acordă 1p.",
                modelAnswer: "Poziția geografică (diferența de latitudine): orașul B (Valletta) este situat la o latitudine sudică mult mai mică (circa 35°N), unde razele solare cad sub un unghi mai mare și radiația solară este ridicată, determinând o temperatură medie anuală mare (18,7°C), în timp ce orașul A (Helsinki) este situat la o latitudine nordică mare (circa 60°N), unde radiația solară este redusă, rezultând o temperatură medie anuală scăzută (5,4°C)."
              }
            ]
          }
        ]
      }
    }
  },

  // =========================================================================
  // 2. 2022 - Sesiunea de toamnă - Varianta 5
  // =========================================================================
  {
    id: "2022-var-05",
    year: 2022,
    session: "Sesiunea de toamnă",
    variant: "Varianta 5",
    pdfSubject: "assets/pdfs/E_d_geografie_2022_var_05_LRO.pdf",
    pdfBarem: "assets/pdfs/E_d_geografie_2022_bar_05_LRO.pdf",
    subjects: {
      I: {
        title: "SUBIECTUL I",
        maxPoints: 30,
        mapImage: "assets/images/2022-var-05/map_eu.png",
        mapCaption: "Harta de mai sus se referă la subiectul I A – E. Pe hartă sunt marcate state cu litere și orașe-capitală cu numere.",
        sections: [
          {
            letter: "A",
            instruction: "Precizați:",
            maxPoints: 4,
            items: [
              {
                id: "I.A.1",
                prompt: "1. numele statului marcat, pe hartă, cu litera I;",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Spania"],
                numericRange: null,
                unit: "",
                baremText: "1. I – Spania (2p)"
              },
              {
                id: "I.A.2",
                prompt: "2. numele orașului-capitală marcat, pe hartă, cu numărul 2.",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Viena"],
                numericRange: null,
                unit: "",
                baremText: "2. 2 – Viena (2p)"
              }
            ]
          },
          {
            letter: "B",
            instruction: "Scrieți, pe foaia de examen, răspunsurile corecte care completează afirmațiile de mai jos:",
            maxPoints: 6,
            items: [
              {
                id: "I.B.1",
                prompt: "1. Orașul-capitală marcat, pe hartă, cu numărul 11 se numește...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Lisabona"],
                numericRange: null,
                unit: "",
                baremText: "1. 11 – Lisabona (2p)"
              },
              {
                id: "I.B.2",
                prompt: "2. Fluviul Dunărea izvorăște de pe teritoriul statului marcat, pe hartă, cu litera ...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["F"],
                numericRange: null,
                unit: "",
                baremText: "2. F (2p)"
              },
              {
                id: "I.B.3",
                prompt: "3. Statul marcat, pe hartă, cu litera J se numește...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Croația"],
                numericRange: null,
                unit: "",
                baremText: "3. J – Croația (2p)"
              }
            ]
          },
          {
            letter: "C",
            instruction: "Scrieți, pe foaia de examen, litera corespunzătoare răspunsului corect pentru fiecare dintre afirmațiile de mai jos:",
            maxPoints: 10,
            items: [
              {
                id: "I.C.1",
                prompt: "1. Orașul-capitală al statului marcat, pe hartă, cu litera E se numește:",
                type: "mcq",
                points: 2,
                options: { a: "Riga", b: "Tallinn", c: "Varșovia", d: "Vilnius" },
                correctOption: "d",
                baremText: "1. d (2p)"
              },
              {
                id: "I.C.2",
                prompt: "2. Orașul-capitală marcat, pe hartă, cu numărul 14 este străbătut de fluviul:",
                type: "mcq",
                points: 2,
                options: { a: "Pad", b: "Rin (Rhin)", c: "Sena", d: "Tamisa" },
                correctOption: "c",
                baremText: "2. c (2p)"
              },
              {
                id: "I.C.3",
                prompt: "3. În statul marcat, pe hartă, cu litera B se află Munții:",
                type: "mcq",
                points: 2,
                options: { a: "Alpii Scandinaviei", b: "Apenini", c: "Carpați", d: "Pirinei" },
                correctOption: "b",
                baremText: "3. b (2p)"
              },
              {
                id: "I.C.4",
                prompt: "4. Statul marcat, pe hartă, cu litera D se numește:",
                type: "mcq",
                points: 2,
                options: { a: "Austria", b: "Cehia", c: "Slovacia", d: "Ungaria" },
                correctOption: "c",
                baremText: "4. c (2p)"
              },
              {
                id: "I.C.5",
                prompt: "5. Orașul-capitală marcat, pe hartă, cu numărul 10 se numește:",
                type: "mcq",
                points: 2,
                options: { a: "Copenhaga", b: "Helsinki", c: "Oslo", d: "Stockholm" },
                correctOption: "d",
                baremText: "5. d (2p)"
              }
            ]
          },
          {
            letter: "D",
            instruction: "Prezentați trei deosebiri între clima statului marcat, pe hartă, cu litera A și clima statului marcat, pe hartă, cu litera G.",
            notes: [
              "Nota 1: Deosebirile se pot referi la oricare dintre următoarele elemente de climă: factori genetici, tip de climă, temperaturi medii anuale/vara/iarna, amplitudine termică, precipitații medii anuale/vara/iarna, vânturi cu frecvență ridicată, alte aspecte climatice.",
              "Nota 2: Punctajul complet va fi acordat numai dacă deosebirile vor fi prezentate comparativ și nu separat.",
              "Nota 3: Nu este necesară precizarea numelor statelor, se poate face referire la statele respective cu literele cu care sunt marcate pe hartă."
            ],
            maxPoints: 6,
            items: [
              {
                id: "I.D",
                prompt: "Prezentați cele trei deosebiri comparative între clima statului A (Norvegia) și clima statului G (Republica Moldova):",
                type: "open_text",
                points: 6,
                pointSteps: [0, 1, 2, 3, 4, 5, 6],
                baremText: "Se acordă câte 2p pentru fiecare deosebire corect formulată între clima Norvegiei și clima Republicii Moldova. Pentru prezentarea separată se acordă jumătate de punctaj. Pentru fiecare răspuns parțial corect/incomplet se acordă câte 1p.",
                modelAnswer: "1. Tipul de climă: în statul A (Norvegia) predomină clima temperată oceanică în vest și subpolară/montană în nord și la altitudini mari, în timp ce în statul G (Republica Moldova) predomină clima temperat-continentală.\n2. Precipitațiile medii anuale: în statul A precipitațiile sunt bogate pe țărmul vestic (1.000–2.000 mm/an), comparativ cu statul G, unde precipitațiile sunt mult mai reduse (400–600 mm/an).\n3. Temperaturile medii anuale: în statul A temperaturile medii anuale sunt mai scăzute (între 0°C și 7°C, chiar negative în nord), pe când în statul G temperaturile medii anuale sunt mai ridicate (8–10°C)."
              }
            ]
          },
          {
            letter: "E",
            instruction: "Precizați numele a:",
            maxPoints: 4,
            items: [
              {
                id: "I.E.1",
                prompt: "1. două orașe din statul marcat, pe hartă, cu litera H.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "1. Se acordă 2p, câte 1p pentru fiecare oraș din Bulgaria.",
                modelAnswer: "Sofia și Plovdiv (sau Varna, Burgas, Ruse, Stara Zagora, Pleven)."
              },
              {
                id: "I.E.2",
                prompt: "2. două unități de relief din statul marcat, pe hartă, cu litera H.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "2. Se acordă 2p, câte 1p pentru fiecare unitate de relief din Bulgaria.",
                modelAnswer: "Munții Balcani (Stara Planina) și Munții Rodopi (sau Munții Rila, Munții Pirin, Podișul Prebalcanic, Câmpia Traciei / Mariței)."
              }
            ]
          }
        ]
      },
      II: {
        title: "SUBIECTUL al II-lea",
        maxPoints: 30,
        mapImage: "assets/images/2022-var-05/map_ro.png",
        mapCaption: "Harta de mai sus se referă la subiectul II A – E. Pe hartă sunt marcate unități de relief cu litere, râuri cu numere de la 1 la 6 și orașe cu numere de la 7 la 12.",
        sections: [
          {
            letter: "A",
            instruction: "Precizați:",
            maxPoints: 4,
            items: [
              {
                id: "II.A.1",
                prompt: "1. numele orașului marcat, pe hartă, cu numărul 9;",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Călărași"],
                numericRange: null,
                unit: "",
                baremText: "1. 9 – Călărași (2p)"
              },
              {
                id: "II.A.2",
                prompt: "2. numele râului marcat, pe hartă, cu numărul 5.",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Argeș"],
                numericRange: null,
                unit: "",
                baremText: "2. 5 – Argeș (2p)"
              }
            ]
          },
          {
            letter: "B",
            instruction: "Scrieți, pe foaia de examen, răspunsurile corecte care completează afirmațiile de mai jos:",
            maxPoints: 6,
            items: [
              {
                id: "II.B.1",
                prompt: "1. Râul marcat, pe hartă, cu numărul 1 se numește ...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Buzău"],
                numericRange: null,
                unit: "",
                baremText: "1. 1 – Buzău (2p)"
              },
              {
                id: "II.B.2",
                prompt: "2. Orașul marcat, pe hartă, cu numărul 12 se numește...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Reșița"],
                numericRange: null,
                unit: "",
                baremText: "2. 12 – Reșița (2p)"
              },
              {
                id: "II.B.3",
                prompt: "3. Gaz metan se exploatează din subsolul unității de relief marcate, pe hartă, cu litera ...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["G"],
                numericRange: null,
                unit: "",
                baremText: "3. G (2p)"
              }
            ]
          },
          {
            letter: "C",
            instruction: "Scrieți, pe foaia de examen, litera corespunzătoare răspunsului corect pentru fiecare dintre afirmațiile de mai jos:",
            maxPoints: 10,
            items: [
              {
                id: "II.C.1",
                prompt: "1. Orașul marcat, pe hartă, cu numărul 7 este străbătut de râul:",
                type: "mcq",
                points: 2,
                options: { a: "Jiu", b: "Lotru", c: "Motru", d: "Olt" },
                correctOption: "a",
                baremText: "1. a (2p)"
              },
              {
                id: "II.C.2",
                prompt: "2. În unitatea de relief marcată, pe hartă, cu litera E pătrund influențe climatice:",
                type: "mcq",
                points: 2,
                options: { a: "(scandinavo)-baltice", b: "pontice", c: "oceanice", d: "submediteraneene" },
                correctOption: "b",
                baremText: "2. b (2p)"
              },
              {
                id: "II.C.3",
                prompt: "3. Râul marcat, pe hartă, cu numărul 3 străbate orașele:",
                type: "mcq",
                points: 2,
                options: { a: "Alba Iulia și Timișoara", b: "Deva și Sibiu", c: "Târgu Mureș și Arad", d: "Târgu Mureș și Timișoara" },
                correctOption: "c",
                baremText: "3. c (2p)"
              },
              {
                id: "II.C.4",
                prompt: "4. Solurile din clasa molisoluri (de tip cernoziom) ocupă suprafețe întinse în unitatea de relief marcată, pe hartă, cu litera:",
                type: "mcq",
                points: 2,
                options: { a: "A", b: "B", c: "D", d: "H" },
                correctOption: "a",
                baremText: "4. a (2p)"
              },
              {
                id: "II.C.5",
                prompt: "5. Orașul marcat, pe hartă, cu numărul 10 se numește:",
                type: "mcq",
                points: 2,
                options: { a: "Baia Mare", b: "Bistrița", c: "Cluj-Napoca", d: "Zalău" },
                correctOption: "c",
                baremText: "5. c (2p)"
              }
            ]
          },
          {
            letter: "D",
            instruction: "Prezentați trei deosebiri între relieful unității marcate, pe hartă, cu litera D și relieful unității marcate, pe hartă, cu litera F.",
            notes: [
              "Nota 1: Deosebirile se pot referi la oricare dintre următoarele aspecte ale reliefului: mod de formare, categorii/tipuri de roci pe care s-a format relieful, altitudini, gradul de fragmentare, trepte de relief, tipuri genetice de relief, orientarea culmilor și a văilor principale, dispunerea depresiunilor, alte aspecte specifice ale reliefului.",
              "Nota 2: Punctajul complet va fi acordat numai dacă cele trei deosebiri vor fi prezentate comparativ și nu separat.",
              "Nota 3: Nu este necesară precizarea numelor unităților de relief, se poate face referire la unitățile de relief respective cu literele cu care sunt marcate pe hartă."
            ],
            maxPoints: 6,
            items: [
              {
                id: "II.D",
                prompt: "Prezentați cele trei deosebiri comparative între relieful unității D (Grupa Centrală a Carpaților Orientali / Carpații Moldo-Transilvani) și relieful unității F (Podișul Sucevei):",
                type: "open_text",
                points: 6,
                pointSteps: [0, 1, 2, 3, 4, 5, 6],
                baremText: "Se acordă câte 2p pentru fiecare deosebire corect formulată între relieful Grupei Centrale a Carpaților Orientali (Carpații Moldo-Transilvani) și relieful Podișului Sucevei. Pentru tratarea separată se acordă jumătate din punctaj. Pentru fiecare răspuns parțial corect/incomplet se acordă câte 1p.",
                modelAnswer: "1. Altitudini: unitatea D (Carpații Moldo-Transilvani) are altitudini mari, depășind 2.000 m (2.100 m în Vf. Pietrosu Călimani), în timp ce unitatea F (Podișul Sucevei) are altitudini medii mai reduse, în general de 400–600 m (maximum 688 m în Dealul Ciungi).\n2. Mod de formare: unitatea D s-a format prin încrețirea scoarței terestre (orogeneza alpină) și erupții vulcanice, pe când unitatea F s-a format prin sedimentare (depunerea de sedimente aduse din Carpați în marea sarmatică) și modelare prin eroziune.\n3. Tipuri de roci: unitatea D prezintă o mare varietate petrografică (roci vulcanice, șisturi cristaline, fliș sedimentar), spre deosebire de unitatea F, alcătuită exclusiv din roci sedimentare (gresii, calcare oolitice, argile, nisipuri) dispuse în strate monoclinale."
              }
            ]
          },
          {
            letter: "E",
            instruction: "Rezolvă următoarele cerințe:",
            maxPoints: 4,
            items: [
              {
                id: "II.E.1",
                prompt: "1. Prezentați o cauză a producerii alunecărilor de teren în unitatea de relief marcată, pe hartă, cu litera H.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "1. Se acordă 2p pentru o cauză a producerii alunecărilor de teren în Subcarpații Curburii. Pentru menționarea doar a relief/precipitații/argilă/despăduriri etc., fără prezentarea completă a modului în care contribuie, se acordă 1p.",
                modelAnswer: "Alternanța stratelor de roci permeabile (nisipuri, pietrișuri) cu strate de roci impermeabile (argile, marne) pe versanți cu pantă accentuată: apa din precipitații se infiltrează până la stratul de argilă, care se îmbibă cu apă și devine un plan de alunecare, favorizând deplasarea maselor de roci (proces accentuat și de defrișări)."
              },
              {
                id: "II.E.2",
                prompt: "2. Precizați două resurse de subsol din unitatea de relief marcată, pe hartă, cu litera C.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "2. Se acordă 2p, câte 1p pentru fiecare resursă de subsol din Podișul Getic.",
                modelAnswer: "Lignit (cărbune brun/inferior) și petrol (sau gaze naturale)."
              }
            ]
          }
        ]
      },
      III: {
        title: "SUBIECTUL al III-lea",
        maxPoints: 30,
        chartImage: "assets/images/2022-var-05/chart.png",
        chartCaption: "Reprezentarea grafică de mai jos se referă la subiectul III A-B și prezintă bilanțul migratoriu în Regatul Unit al Marii Britanii și Irlandei de Nord și în România, în perioada 1990-2020. Sursa: https://population.un.org/wpp/DataQuery/",
        sections: [
          {
            letter: "A",
            instruction: "Precizați:",
            maxPoints: 4,
            items: [
              {
                id: "III.A.1",
                prompt: "1. valoarea maximă a bilanțului migratoriu în Regatul Unit al Marii Britanii și Irlandei de Nord, precum și perioada în care se înregistrează;",
                type: "multi_short_text",
                points: 2,
                fields: [
                  { label: "Valoarea (‰)", points: 1, numericRange: [7, 7.2] },
                  { label: "Perioada", points: 1, acceptedAnswers: ["2005-2010", "2005–2010", "2005 - 2010"] }
                ],
                baremText: "1. se acceptă orice valoare cuprinsă între 7 și 7,2‰ – 1p; 2005-2010 – 1p."
              },
              {
                id: "III.A.2",
                prompt: "2. valoarea minimă a bilanțului migratoriu și numele statului în care se înregistrează.",
                type: "multi_short_text",
                points: 2,
                fields: [
                  { label: "Valoarea (‰)", points: 1, numericRange: [-7.5, -7.1] },
                  { label: "Statul", points: 1, acceptedAnswers: ["România"] }
                ],
                baremText: "2. se acceptă orice valoare cuprinsă între -7,1 și -7,5‰ – 1p; România – 1p."
              }
            ]
          },
          {
            letter: "B",
            instruction: "Rezolvă următoarele cerințe:",
            maxPoints: 6,
            items: [
              {
                id: "III.B.1",
                prompt: "1. Calculați diferența dintre valoarea bilanțului migratoriu din Regatul Unit al Marii Britanii și Irlandei de Nord și valoarea bilanțului migratoriu din România în intervalul 2015-2020.",
                type: "short_text",
                points: 2,
                acceptedAnswers: [],
                numericRange: [7.6, 8.2],
                unit: "‰",
                baremText: "1. se acceptă orice valoare cuprinsă între 7,6 și 8,2‰ – 2p."
              },
              {
                id: "III.B.2",
                prompt: "2. Prezentați o cauză care explică bilanțul migratoriu negativ în România, în toată această perioadă.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "2. se acordă 2p pentru o cauză corect prezentată. Pentru răspuns parțial corect/incomplet se acordă 1p.",
                modelAnswer: "Nivelul de trai mai scăzut și salariile mai mici din România comparativ cu statele din Europa de Vest, ceea ce a determinat emigrarea masivă a populației active (în special a tinerilor) în căutarea unor locuri de muncă mai bine plătite."
              },
              {
                id: "III.B.3",
                prompt: "3. Prezentați o cauză care explică bilanțul migratoriu pozitiv în Regatul Unit al Marii Britanii și Irlandei de Nord, în toată această perioadă.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "3. se acordă 2p pentru o cauză corect prezentată. Pentru răspuns parțial corect/incomplet se acordă 1p.",
                modelAnswer: "Gradul ridicat de dezvoltare economică al Regatului Unit, care oferă numeroase locuri de muncă, salarii atractive și un nivel de trai ridicat, atrăgând un număr mare de imigranți din alte state europene și din fostele colonii."
              }
            ]
          },
          {
            letter: "C",
            instruction: "Pentru Serbia, precizați numele a:",
            maxPoints: 10,
            items: [
              {
                id: "III.C.1",
                prompt: "1. patru state vecine;",
                type: "open_text",
                points: 4,
                pointSteps: [0, 1, 2, 3, 4],
                baremText: "1. 4 state vecine – 4p (câte 1p pentru fiecare).",
                modelAnswer: "România, Bulgaria, Ungaria, Croația (sau Bosnia și Herțegovina, Muntenegru, Macedonia de Nord, Albania)."
              },
              {
                id: "III.C.2",
                prompt: "2. două unități de relief;",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "2. 2 unități de relief – 2p (câte 1p pentru fiecare).",
                modelAnswer: "Câmpia Panonică (Voivodina) și Munții Alpii Dinarici (sau Munții Balcani, Munții Carpații Sârbești, Munții Kopaonik)."
              },
              {
                id: "III.C.3",
                prompt: "3. două ape curgătoare;",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "3. 2 ape curgătoare – 2p (câte 1p pentru fiecare).",
                modelAnswer: "Dunărea și Sava (sau Tisa, Morava, Drina, Timiș)."
              },
              {
                id: "III.C.4",
                prompt: "4. două orașe.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "4. 2 orașe – 2p (câte 1p pentru fiecare).",
                modelAnswer: "Belgrad și Novi Sad (sau Niš, Kragujevac, Subotica)."
              }
            ]
          },
          {
            letter: "D",
            instruction: "Tabelul de mai jos prezintă valorile temperaturilor medii lunare în ianuarie și iulie, precum și temperatura medie anuală la două stații meteorologice din România. (Sursa: Clima României, 2008, Editura Academiei Române)",
            table: {
              headers: [
                "Stația meteorologică și altitudinea",
                "Temperatura medie în ianuarie",
                "Temperatura medie în iulie",
                "Temperatura medie anuală"
              ],
              rows: [
                ["Craiova, 192 m", "-2,0°C", "22,2°C", "10,7°C"],
                ["Satu Mare, 124 m", "-2,8°C", "20,1°C", "9,5°C"]
              ]
            },
            maxPoints: 6,
            items: [
              {
                id: "III.D.1",
                prompt: "1. Calculați valoarea amplitudinii termice anuale pentru Craiova.",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["24,2°C", "24,2", "24.2°C", "24.2"],
                numericRange: [24.19, 24.21],
                unit: "°C",
                baremText: "1. Craiova 24,2°C – 2p."
              },
              {
                id: "III.D.2",
                prompt: "2. Calculați valoarea amplitudinii termice anuale pentru Satu Mare.",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["22,9°C", "22,9", "22.9°C", "22.9"],
                numericRange: [22.89, 22.91],
                unit: "°C",
                baremText: "2. Satu Mare 22,9°C – 2p."
              },
              {
                id: "III.D.3",
                prompt: "3. Explicați faptul că la Craiova temperatura medie anuală este mai mare decât la Satu Mare.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "3. Se acordă 2p pentru o explicație corectă. Pentru răspuns parțial corect/incomplet (doar poziția geografică/diferență de latitudine/radiația solară/influență climatică etc., fără explicație completă) se acordă 1p.",
                modelAnswer: "Orașul Craiova este situat în sudul României, la o latitudine mai mică decât Satu Mare (situat în nord-vestul țării), primind o cantitate mai mare de radiație solară și fiind sub influența maselor de aer mai calde (submediteraneene), ceea ce determină o temperatură medie anuală mai ridicată (10,7°C față de 9,5°C)."
              }
            ]
          },
          {
            letter: "E",
            instruction: "Explicați:",
            maxPoints: 4,
            items: [
              {
                id: "III.E.1",
                prompt: "1. faptul că în Islanda pădurile ocupă suprafețe foarte reduse.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "1. Se acordă 2p pentru o explicație corectă. Pentru răspuns parțial corect/incomplet se acordă 1p.",
                modelAnswer: "Poziția geografică la latitudini nordice ridicate (în apropierea Cercului Polar de Nord) determină o climă subpolară rece, cu temperaturi medii scăzute, veri scurte și vânturi puternice, condiții neprielnice dezvoltării vegetației arboricole (la care se adaugă prezența ghețarilor, a solurilor vulcanice subțiri și defrișările istorice)."
              },
              {
                id: "III.E.2",
                prompt: "2. prezența lacurilor glaciare în Munții Carpați.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "2. Se acordă 2p pentru o explicație corectă. Pentru răspuns parțial corect/incomplet se acordă 1p.",
                modelAnswer: "În cuaternar, în etajul înalt al Munților Carpați (peste 1.800–2.000 m), ghețarii montani au săpat depresiuni numite circuri glaciare; după încălzirea climei și topirea ghețarilor, în aceste excavații s-a acumulat apa provenită din topirea zăpezilor și din precipitații, formându-se lacuri glaciare (ex. Bâlea, Bucura)."
              }
            ]
          }
        ]
      }
    }
  },

  // =========================================================================
  // 3. 2022 - Sesiunea specială - Varianta 4
  // =========================================================================
  {
    id: "2022-var-04",
    year: 2022,
    session: "Sesiunea specială",
    variant: "Varianta 4",
    pdfSubject: "assets/pdfs/E_d_geografie_2022_var_04_LRO.pdf",
    pdfBarem: "assets/pdfs/E_d_geografie_2022_bar_04_LRO.pdf",
    subjects: {
      I: {
        title: "SUBIECTUL I",
        maxPoints: 30,
        mapImage: "assets/images/2022-var-04/map_eu.png",
        mapCaption: "Harta de mai sus se referă la subiectul I A – E. Pe hartă sunt marcate state cu litere și orașe-capitală cu numere.",
        sections: [
          {
            letter: "A",
            instruction: "Precizați:",
            maxPoints: 4,
            items: [
              {
                id: "I.A.1",
                prompt: "1. numele statului marcat, pe hartă, cu litera D;",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Franța"],
                numericRange: null,
                unit: "",
                baremText: "1. D – Franța (2p)"
              },
              {
                id: "I.A.2",
                prompt: "2. numele orașului-capitală marcat, pe hartă, cu numărul 1.",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Helsinki"],
                numericRange: null,
                unit: "",
                baremText: "2. 1 – Helsinki (2p)"
              }
            ]
          },
          {
            letter: "B",
            instruction: "Scrieți, pe foaia de examen, răspunsurile corecte care completează afirmațiile de mai jos:",
            maxPoints: 6,
            items: [
              {
                id: "I.B.1",
                prompt: "1. Orașul-capitală marcat, pe hartă, cu numărul 11 se numește...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["București"],
                numericRange: null,
                unit: "",
                baremText: "1. 11 – București (2p)"
              },
              {
                id: "I.B.2",
                prompt: "2. Statul-enclavă Vatican se află pe teritoriul orașului-capitală marcat, pe hartă, cu numărul ...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["12"],
                numericRange: [12, 12],
                unit: "",
                baremText: "2. 12 (2p)"
              },
              {
                id: "I.B.3",
                prompt: "3. Statul marcat, pe hartă, cu litera A se numește...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Germania"],
                numericRange: null,
                unit: "",
                baremText: "3. A – Germania (2p)"
              }
            ]
          },
          {
            letter: "C",
            instruction: "Scrieți, pe foaia de examen, litera corespunzătoare răspunsului corect pentru fiecare dintre afirmațiile de mai jos:",
            maxPoints: 10,
            items: [
              {
                id: "I.C.1",
                prompt: "1. Orașul-capitală al statului marcat, pe hartă, cu litera E se numește:",
                type: "mcq",
                points: 2,
                options: { a: "Podgorica", b: "Sarajevo", c: "Skopje", d: "Tirana" },
                correctOption: "c",
                baremText: "1. c (2p)"
              },
              {
                id: "I.C.2",
                prompt: "2. Sunt străbătute de fluviul Dunărea orașele-capitală marcate, pe hartă, cu numerele:",
                type: "mcq",
                points: 2,
                options: { a: "2 și 10", b: "5 și 10", c: "5 și 6", d: "6 și 10" },
                correctOption: "b",
                baremText: "2. b (2p)"
              },
              {
                id: "I.C.3",
                prompt: "3. Versantul vestic al Alpilor (Munților) Scandinaviei se află în statul marcat, pe hartă, cu litera:",
                type: "mcq",
                points: 2,
                options: { a: "A", b: "B", c: "C", d: "D" },
                correctOption: "b",
                baremText: "3. b (2p)"
              },
              {
                id: "I.C.4",
                prompt: "4. Statul marcat, pe hartă, cu litera H se numește:",
                type: "mcq",
                points: 2,
                options: { a: "Belarus", b: "Estonia", c: "Letonia", d: "Lituania" },
                correctOption: "b",
                baremText: "4. b (2p)"
              },
              {
                id: "I.C.5",
                prompt: "5. Orașul-capitală marcat, pe hartă, cu numărul 14 se numește:",
                type: "mcq",
                points: 2,
                options: { a: "Bratislava", b: "Minsk", c: "Varșovia", d: "Zagreb" },
                correctOption: "c",
                baremText: "5. c (2p)"
              }
            ]
          },
          {
            letter: "D",
            instruction: "Prezentați trei deosebiri între clima statului marcat, pe hartă, cu litera G și clima statului marcat, pe hartă, cu litera J.",
            notes: [
              "Nota 1: Deosebirile se pot referi la oricare dintre următoarele elemente de climă: factori genetici, tip de climă, temperaturi medii anuale/vara/iarna, amplitudine termică, precipitații medii anuale/vara/iarna, vânturi cu frecvență ridicată, alte aspecte climatice.",
              "Nota 2: Punctajul complet va fi acordat numai dacă deosebirile vor fi prezentate comparativ și nu separat.",
              "Nota 3: Nu este necesară precizarea numelor statelor, se poate face referire la statele respective cu literele cu care sunt marcate pe hartă."
            ],
            maxPoints: 6,
            items: [
              {
                id: "I.D",
                prompt: "Prezentați cele trei deosebiri comparative între clima statului G (Regatul Unit al Marii Britanii și Irlandei de Nord) și clima statului J (Republica Moldova):",
                type: "open_text",
                points: 6,
                pointSteps: [0, 1, 2, 3, 4, 5, 6],
                baremText: "Se acordă câte 2p pentru fiecare deosebire corect formulată între clima Regatului Unit al Marii Britanii și Irlandei de Nord și clima Republicii Moldova. Pentru prezentarea separată se acordă jumătate de punctaj. Pentru fiecare răspuns parțial corect/incomplet se acordă câte 1p.",
                modelAnswer: "1. Tipul de climă: statul G (Regatul Unit) are o climă temperat-oceanică, în timp ce statul J (Republica Moldova) are o climă temperat-continentală.\n2. Precipitațiile medii anuale: în statul G precipitațiile sunt bogate (800–1.500 mm/an, depășind 2.000 mm/an în vest) și cad uniform pe parcursul anului, comparativ cu statul J, unde precipitațiile sunt reduse (400–600 mm/an) și cad mai ales vara.\n3. Amplitudinea termică anuală: în statul G amplitudinea termică anuală este mică (10–15°C), cu ierni blânde (2–5°C) și veri răcoroase, pe când în statul J amplitudinea termică anuală este mare (peste 20–25°C), cu ierni geroase (sub 0°C) și veri calde."
              }
            ]
          },
          {
            letter: "E",
            instruction: "Precizați numele a:",
            maxPoints: 4,
            items: [
              {
                id: "I.E.1",
                prompt: "1. două orașe din statul marcat, pe hartă, cu litera C.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "1. Se acordă 2p, câte 1p pentru fiecare oraș, corect precizat, din Bulgaria.",
                modelAnswer: "Sofia și Varna (sau Plovdiv, Burgas, Ruse, Pleven, Stara Zagora)."
              },
              {
                id: "I.E.2",
                prompt: "2. două unități de relief din statul marcat, pe hartă, cu litera C.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "2. Se acordă 2p, câte 1p pentru fiecare unitate de relief, corect precizată, din Bulgaria.",
                modelAnswer: "Munții Balcani (Stara Planina) și Munții Rila (sau Munții Rodopi, Munții Pirin, Podișul Prebalcanic, Câmpia Mariței)."
              }
            ]
          }
        ]
      },
      II: {
        title: "SUBIECTUL al II-lea",
        maxPoints: 30,
        mapImage: "assets/images/2022-var-04/map_ro.png",
        mapCaption: "Harta de mai sus se referă la subiectul II A – E. Pe hartă sunt marcate unități de relief cu litere, râuri cu numere de la 1 la 6 și orașe cu numere de la 7 la 12.",
        sections: [
          {
            letter: "A",
            instruction: "Precizați:",
            maxPoints: 4,
            items: [
              {
                id: "II.A.1",
                prompt: "1. numele orașului marcat, pe hartă, cu numărul 9;",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Iași"],
                numericRange: null,
                unit: "",
                baremText: "1. 9 – Iași (2p)"
              },
              {
                id: "II.A.2",
                prompt: "2. numele râului marcat, pe hartă, cu numărul 6.",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Siret"],
                numericRange: null,
                unit: "",
                baremText: "2. 6 – Siret (2p)"
              }
            ]
          },
          {
            letter: "B",
            instruction: "Scrieți, pe foaia de examen, răspunsurile corecte care completează afirmațiile de mai jos:",
            maxPoints: 6,
            items: [
              {
                id: "II.B.1",
                prompt: "1. Râul marcat, pe hartă, cu numărul 1 se numește ...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Someș"],
                numericRange: null,
                unit: "",
                baremText: "1. 1 – Someș (2p)"
              },
              {
                id: "II.B.2",
                prompt: "2. Cel mai mare oraș, ca număr de locuitori, pe care îl străbate râul marcat, pe hartă, cu numărul 4, se numește ...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Timișoara"],
                numericRange: null,
                unit: "",
                baremText: "2. Timișoara (2p)"
              },
              {
                id: "II.B.3",
                prompt: "3. Orașul marcat, pe hartă, cu numărul 10 se numește...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Sibiu"],
                numericRange: null,
                unit: "",
                baremText: "3. 10 – Sibiu (2p)"
              }
            ]
          },
          {
            letter: "C",
            instruction: "Scrieți, pe foaia de examen, litera corespunzătoare răspunsului corect pentru fiecare dintre afirmațiile de mai jos:",
            maxPoints: 10,
            items: [
              {
                id: "II.C.1",
                prompt: "1. Relief glaciar există în unitatea de relief marcată, pe hartă, cu litera:",
                type: "mcq",
                points: 2,
                options: { a: "A", b: "B", c: "C", d: "D" },
                correctOption: "b",
                baremText: "1. b (2p)"
              },
              {
                id: "II.C.2",
                prompt: "2. Gaz metan se exploatează din subsolul unității de relief marcate, pe hartă, cu litera:",
                type: "mcq",
                points: 2,
                options: { a: "E", b: "F", c: "G", d: "H" },
                correctOption: "c",
                baremText: "2. c (2p)"
              },
              {
                id: "II.C.3",
                prompt: "3. Orașul marcat, pe hartă, cu numărul 12 se numește:",
                type: "mcq",
                points: 2,
                options: { a: "Buzău", b: "Pitești", c: "Ploiești", d: "Târgoviște" },
                correctOption: "a",
                baremText: "3. a (2p)"
              },
              {
                id: "II.C.4",
                prompt: "4. Vegetația de silvostepă se află în unitatea de relief marcată, pe hartă, cu litera:",
                type: "mcq",
                points: 2,
                options: { a: "A", b: "B", c: "D", d: "E" },
                correctOption: "c",
                baremText: "4. c (2p)"
              },
              {
                id: "II.C.5",
                prompt: "5. Râul marcat, pe hartă, cu numărul 5 se numește:",
                type: "mcq",
                points: 2,
                options: { a: "Argeș", b: "Dâmbovița", c: "Ialomița", d: "Vedea" },
                correctOption: "a",
                baremText: "5. a (2p)"
              }
            ]
          },
          {
            letter: "D",
            instruction: "Prezentați trei deosebiri între relieful unității marcate, pe hartă, cu litera E și relieful unității marcate, pe hartă, cu litera H.",
            notes: [
              "Nota 1: Deosebirile se pot referi la oricare dintre următoarele aspecte ale reliefului: mod de formare, categorii/tipuri de roci pe care s-a format relieful, altitudini, gradul de fragmentare, trepte de relief, tipuri genetice de relief, orientarea culmilor și a văilor principale, dispunerea depresiunilor, alte aspecte specifice ale reliefului.",
              "Nota 2: Punctajul complet va fi acordat numai dacă cele trei deosebiri vor fi prezentate comparativ și nu separat.",
              "Nota 3: Nu este necesară precizarea numelor unităților de relief, se poate face referire la unitățile de relief respective cu literele cu care sunt marcate pe hartă."
            ],
            maxPoints: 6,
            items: [
              {
                id: "II.D",
                prompt: "Prezentați cele trei deosebiri comparative între relieful unității E (Grupa Sudică a Carpaților Orientali / Carpații Curburii) și relieful unității H (Podișul Bârladului):",
                type: "open_text",
                points: 6,
                pointSteps: [0, 1, 2, 3, 4, 5, 6],
                baremText: "Se acordă câte 2p pentru fiecare deosebire corect formulată între relieful Grupei Sudice a Carpaților Orientali (Carpații Curburii) și relieful Podișului Bârladului. Pentru tratarea separată se acordă jumătate din punctaj. Pentru fiecare răspuns parțial corect/incomplet se acordă câte 1p.",
                modelAnswer: "1. Altitudini: unitatea E (Carpații Curburii) are altitudini mai mari, ce ajung la 1.954 m (Vf. Ciucaș), în timp ce unitatea H (Podișul Bârladului) are altitudini mai reduse, sub 600 m (maximum 561 m în Dealul Doroșanu).\n2. Mod de formare: unitatea E s-a format prin încrețirea scoarței terestre în timpul orogenezei alpine (munți de încrețire), pe când unitatea H s-a format prin sedimentare (depunere de sedimente în marea sarmatică) și eroziune fluvială.\n3. Tipuri genetice de relief și structură: unitatea E este alcătuită din roci sedimentare cutate (fliș, conglomerate) cu relief pe conglomerate (ex. Ciucaș) și depresiuni intramontane mari (ex. Depresiunea Brașov), spre deosebire de unitatea H, alcătuită din strate monoclinale puțin înclinate spre sud-est, unde predomină cueste, platouri structurale și alunecări de teren."
              }
            ]
          },
          {
            letter: "E",
            instruction: "Rezolvă următoarele cerințe:",
            maxPoints: 4,
            items: [
              {
                id: "II.E.1",
                prompt: "1. Prezentați modul în care un factor natural a contribuit la formarea unității de relief marcate, pe hartă, cu litera F.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "1. Se acordă 2p pentru prezentarea modului în care un factor natural a contribuit la formarea Deltei Dunării. Pentru răspuns parțial corect/incomplet se acordă 1p.",
                modelAnswer: "Fluviul Dunărea a transportat o cantitate mare de aluviuni pe care le-a depus la vărsarea în Marea Neagră, colmatând treptat fostul golf marin (Golf al Dunării), în condițiile lipsei mareelor puternice și ale existenței unei platforme continentale întinse și cu adâncimi mici."
              },
              {
                id: "II.E.2",
                prompt: "2. Prezentați un factor natural (o premisă naturală) care favorizează cultivarea cerealelor în unitatea de relief marcată, pe hartă, cu litera C.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "2. Se acordă 2p pentru prezentarea unui factor (premisă) natural(ă) care favorizează cultivarea cerealelor în Câmpia Olteniei. Pentru răspuns parțial corect/incomplet se acordă 1p.",
                modelAnswer: "Relieful plan, neted și cu altitudini reduse al Câmpiei Olteniei permite mecanizarea ușoară a lucrărilor agricole pe suprafețe extinse (sau prezența solurilor fertile de tip molisoluri/cernoziomuri și a climei temperat-continentale cu veri calde și însorite)."
              }
            ]
          }
        ]
      },
      III: {
        title: "SUBIECTUL al III-lea",
        maxPoints: 30,
        chartImage: "assets/images/2022-var-04/chart.png",
        chartCaption: "Reprezentarea grafică de mai jos se referă la subiectul III A-B și prezintă temperatura și precipitațiile medii lunare la stația meteorologică din orașul Atena (Grecia). Sursa: Global Historical Climatology Network",
        sections: [
          {
            letter: "A",
            instruction: "Precizați:",
            maxPoints: 4,
            items: [
              {
                id: "III.A.1",
                prompt: "1. valoarea maximă a temperaturii medii lunare, precum și luna în care se înregistrează;",
                type: "multi_short_text",
                points: 2,
                fields: [
                  { label: "Valoarea (°C)", points: 1, numericRange: [27, 28] },
                  { label: "Luna", points: 1, acceptedAnswers: ["iulie", "VII"] }
                ],
                baremText: "1. se acceptă orice valoare cuprinsă între 27 și 28°C – 1p; iulie – 1p."
              },
              {
                id: "III.A.2",
                prompt: "2. valoarea maximă a precipitațiilor medii lunare, precum și luna în care se înregistrează.",
                type: "multi_short_text",
                points: 2,
                fields: [
                  { label: "Valoarea (mm)", points: 1, numericRange: [69, 70] },
                  { label: "Luna", points: 1, acceptedAnswers: ["decembrie", "XII"] }
                ],
                baremText: "2. se acceptă orice valoare cuprinsă între 69 și 70 mm – 1p; decembrie – 1p."
              }
            ]
          },
          {
            letter: "B",
            instruction: "Rezolvă următoarele cerințe:",
            maxPoints: 6,
            items: [
              {
                id: "III.B.1",
                prompt: "1. Calculați amplitudinea termică anuală.",
                type: "short_text",
                points: 2,
                acceptedAnswers: [],
                numericRange: [17, 19],
                unit: "°C",
                baremText: "1. se acceptă orice valoare cuprinsă între 17 și 19°C – 2p."
              },
              {
                id: "III.B.2",
                prompt: "2. Calculați diferența dintre valoarea maximă și valoarea minimă a precipitațiilor medii lunare.",
                type: "short_text",
                points: 2,
                acceptedAnswers: [],
                numericRange: [65, 68],
                unit: "mm",
                baremText: "2. se acceptă orice valoare cuprinsă între 65 și 68 mm – 2p."
              },
              {
                id: "III.B.3",
                prompt: "3. Explicați valoarea ridicată a temperaturilor medii în lunile de iarnă.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "3. Se acordă 2p pentru o explicație corectă. Pentru răspuns parțial corect/incomplet se acordă 1p.",
                modelAnswer: "Poziția geografică a orașului Atena la o latitudine sudică redusă (37°46'N) și în apropierea Mării Mediterane, care se răcește lent și cedează căldură atmosferei în sezonul rece, determinând o climă mediteraneeană cu ierni blânde (temperaturi medii de 9–12°C)."
              }
            ]
          },
          {
            letter: "C",
            instruction: "Pentru Ungaria, precizați numele:",
            maxPoints: 10,
            items: [
              {
                id: "III.C.1",
                prompt: "1. a patru state vecine;",
                type: "open_text",
                points: 4,
                pointSteps: [0, 1, 2, 3, 4],
                baremText: "1. 4 state vecine – 4p (câte 1p pentru fiecare).",
                modelAnswer: "România, Slovacia, Austria, Serbia (sau Ucraina, Croația, Slovenia)."
              },
              {
                id: "III.C.2",
                prompt: "2. unei unități de relief;",
                type: "open_text",
                points: 1,
                pointSteps: [0, 1],
                baremText: "2. o unitate de relief – 1p.",
                modelAnswer: "Câmpia Panonică (sau Munții Matra, Munții Bakony, Munții Bükk)."
              },
              {
                id: "III.C.3",
                prompt: "3. a două ape curgătoare;",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "3. 2 ape curgătoare – 2p (câte 1p pentru fiecare).",
                modelAnswer: "Dunărea și Tisa (sau Mureș, Drava, Rába)."
              },
              {
                id: "III.C.4",
                prompt: "4. a trei orașe.",
                type: "open_text",
                points: 3,
                pointSteps: [0, 1, 2, 3],
                baremText: "4. 3 orașe – 3p (câte 1p pentru fiecare).",
                modelAnswer: "Budapesta, Debrecen și Szeged (sau Miskolc, Pécs, Győr)."
              }
            ]
          },
          {
            letter: "D",
            instruction: "Tabelul de mai jos prezintă producția internă și importul de petrol în anii 1997 și 2017, în România. (Sursa: INS)",
            table: {
              headers: ["", "1997", "2017"],
              rows: [
                ["Producție internă", "6.750.000 tone", "3.635.000 tone"],
                ["Import", "6.245.000 tone", "7.754.000 tone"]
              ]
            },
            maxPoints: 6,
            items: [
              {
                id: "III.D.1",
                prompt: "1. Calculați diferența dintre cantitatea de petrol importată și cea produsă intern, în anul 2017.",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["4.119.000 tone", "4.119.000", "4119000", "4119000 tone"],
                numericRange: [4118999, 4119001],
                unit: "tone",
                baremText: "1. 4.119.000 tone – 2p."
              },
              {
                id: "III.D.2",
                prompt: "2. Calculați cu cât a fost mai mare cantitatea de petrol produsă intern în 1997 față de cea din 2017.",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["3.115.000 tone", "3.115.000", "3115000", "3115000 tone"],
                numericRange: [3114999, 3115001],
                unit: "tone",
                baremText: "2. 3.115.000 tone – 2p."
              },
              {
                id: "III.D.3",
                prompt: "3. Precizați numele a două unități de relief din care se exploatează petrol în România.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "3. Se acordă câte 1p pentru fiecare unitate de relief din România, corect precizată, din care se exploatează petrol.",
                modelAnswer: "Subcarpații Curburii (sau Subcarpații Getici, Subcarpații Moldovei) și Câmpia Română (sau Podișul Getic, Câmpia de Vest, Platforma Continentală a Mării Negre)."
              }
            ]
          },
          {
            letter: "E",
            instruction: "Tabelul de mai jos prezintă procentul populației cu vârstă de peste 65 ani din totalul populației României, în anii 2009 și 2019.",
            table: {
              headers: ["România", "2009", "2019"],
              rows: [
                ["Populație de peste 65 ani", "16,1%", "18,5%"]
              ]
            },
            maxPoints: 4,
            items: [
              {
                id: "III.E.1",
                prompt: "1. Prezentați un factor care determină creșterea procentului populației cu vârstă de peste 65 de ani în totalul populației României.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "1. Se acordă 2p pentru un factor, corect prezentat, care determină creșterea procentului populației de peste 65 de ani în totalul populației României. Pentru răspuns parțial corect/incomplet se acordă 1p.",
                modelAnswer: "Scăderea continuă a natalității (combinată cu emigrarea populației tinere), ceea ce reduce ponderea grupei tinere și determină creșterea ponderii populației vârstnice în totalul populației (sau creșterea speranței de viață datorită îmbunătățirii serviciilor medicale)."
              },
              {
                id: "III.E.2",
                prompt: "2. Prezentați o consecință a creșterii procentului populației cu vârstă de peste 65 de ani în totalul populației României.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "2. Se acordă 2p pentru o consecință, corect prezentată, a creșterii procentului populației de peste 65 de ani în totalul populației României. Pentru răspuns parțial corect/incomplet se acordă 1p.",
                modelAnswer: "Creșterea presiunii asupra bugetului de asigurări sociale și a sistemului de pensii și sănătate, deoarece scade numărul persoanelor active care contribuie la buget, în timp ce cresc cheltuielile pentru pensii și îngrijire medicală (sau reducerea forței de muncă disponibile)."
              }
            ]
          }
        ]
      }
    }
  },

  // =========================================================================
  // 4. 2022 - Simulare clasa a XII-a
  // =========================================================================
  {
    id: "2022-simulare",
    year: 2022,
    session: "Simulare clasa a XII-a",
    variant: "Simulare",
    pdfSubject: "assets/pdfs/E_d_geografie_2022_var_simulare_LRO.pdf",
    pdfBarem: "assets/pdfs/E_d_geografie_2022_bar_simulare_LRO.pdf",
    subjects: {
      I: {
        title: "SUBIECTUL I",
        maxPoints: 30,
        mapImage: "assets/images/2022-simulare/map_eu.png",
        mapCaption: "Harta de mai sus se referă la subiectul I A – E. Pe hartă sunt marcate state cu litere și orașe-capitală cu numere.",
        sections: [
          {
            letter: "A",
            instruction: "Precizați:",
            maxPoints: 4,
            items: [
              {
                id: "I.A.1",
                prompt: "1. numele statului marcat, pe hartă, cu litera I;",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Portugalia"],
                numericRange: null,
                unit: "",
                baremText: "1. I – Portugalia (2p)"
              },
              {
                id: "I.A.2",
                prompt: "2. numele orașului-capitală marcat, pe hartă, cu numărul 4.",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Budapesta"],
                numericRange: null,
                unit: "",
                baremText: "2. 4 – Budapesta (2p)"
              }
            ]
          },
          {
            letter: "B",
            instruction: "Scrieți, pe foaia de examen, răspunsurile corecte care completează afirmațiile de mai jos:",
            maxPoints: 6,
            items: [
              {
                id: "I.B.1",
                prompt: "1. Orașul-capitală marcat, pe hartă, cu numărul 6 se numește ...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Madrid"],
                numericRange: null,
                unit: "",
                baremText: "1. 6 – Madrid (2p)"
              },
              {
                id: "I.B.2",
                prompt: "2. Statul marcat, pe hartă, cu litera E se numește ...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Finlanda"],
                numericRange: null,
                unit: "",
                baremText: "2. E – Finlanda (2p)"
              },
              {
                id: "I.B.3",
                prompt: "3. Orașul marcat, pe hartă, cu numărul 15 este capitala statului numit ...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Norvegia"],
                numericRange: null,
                unit: "",
                baremText: "3. Norvegia (2p)"
              }
            ]
          },
          {
            letter: "C",
            instruction: "Scrieți, pe foaia de examen, litera corespunzătoare răspunsului corect pentru fiecare dintre afirmațiile de mai jos:",
            maxPoints: 10,
            items: [
              {
                id: "I.C.1",
                prompt: "1. Orașul-capitală marcat, pe hartă, cu numărul 7 se numește:",
                type: "mcq",
                points: 2,
                options: { a: "Berna", b: "Copenhaga", c: "Praga", d: "Viena" },
                correctOption: "a",
                baremText: "1. a (2p)"
              },
              {
                id: "I.C.2",
                prompt: "2. Porturile Hamburg și Bremen se află în statul marcat, pe hartă, cu litera:",
                type: "mcq",
                points: 2,
                options: { a: "C", b: "D", c: "F", d: "H" },
                correctOption: "d",
                baremText: "2. d (2p)"
              },
              {
                id: "I.C.3",
                prompt: "3. Munții Carpați se desfășoară pe teritoriul statului marcat, pe hartă, cu litera:",
                type: "mcq",
                points: 2,
                options: { a: "B", b: "F", c: "G", d: "H" },
                correctOption: "c",
                baremText: "3. c (2p)"
              },
              {
                id: "I.C.4",
                prompt: "4. Statul marcat, pe hartă, cu litera B se numește:",
                type: "mcq",
                points: 2,
                options: { a: "Albania", b: "Bosnia și Herțegovina", c: "Croația", d: "Muntenegru" },
                correctOption: "b",
                baremText: "4. b (2p)"
              },
              {
                id: "I.C.5",
                prompt: "5. Fluviul Sena străbate orașul-capitală marcat, pe hartă, cu numărul:",
                type: "mcq",
                points: 2,
                options: { a: "1", b: "7", c: "9", d: "10" },
                correctOption: "d",
                baremText: "5. d (2p)"
              }
            ]
          },
          {
            letter: "D",
            instruction: "Prezentați trei deosebiri între clima statului marcat, pe hartă, cu litera C și clima statului marcat, pe hartă, cu litera D.",
            notes: [
              "Nota 1: Deosebirile se pot referi la oricare dintre următoarele elemente de climă: factori genetici, tip de climă, temperaturi medii anuale/vara/iarna, amplitudine termică, precipitații medii anuale/vara/iarna, vânturi cu frecvență ridicată, alte aspecte climatice.",
              "Nota 2: Punctajul complet va fi acordat numai dacă deosebirile vor fi prezentate comparativ și nu separat.",
              "Nota 3: Nu este necesară precizarea numelor statelor, se poate face referire la statele respective cu literele cu care sunt marcate pe hartă."
            ],
            maxPoints: 6,
            items: [
              {
                id: "I.D",
                prompt: "Prezentați cele trei deosebiri comparative între clima statului C (Regatul Unit al Marii Britanii și Irlandei de Nord) și clima statului D (Grecia):",
                type: "open_text",
                points: 6,
                pointSteps: [0, 1, 2, 3, 4, 5, 6],
                baremText: "Se acordă câte 2p pentru fiecare deosebire corect formulată între clima Regatului Unit al Marii Britanii și Irlandei de Nord și clima Greciei. Pentru prezentarea separată se acordă jumătate de punctaj. Pentru fiecare răspuns parțial corect/incomplet se acordă câte 1p.",
                modelAnswer: "1. Tipul de climă: în statul C (Regatul Unit) predomină clima temperat-oceanică, în timp ce în statul D (Grecia) predomină clima mediteraneeană (subtropicală).\n2. Temperaturile medii anuale: în statul C temperaturile medii anuale sunt mai scăzute (8–11°C), comparativ cu statul D, unde temperaturile medii anuale sunt mai ridicate (16–19°C).\n3. Precipitațiile medii anuale și regimul lor: în statul C precipitațiile sunt bogate (800–1.500 mm/an) și cad pe tot parcursul anului, pe când în statul D precipitațiile sunt mai reduse (400–800 mm/an) și cad preponderent în sezonul rece (iarna), verile fiind secetoase."
              }
            ]
          },
          {
            letter: "E",
            instruction: "Prezentați un factor natural care:",
            maxPoints: 4,
            items: [
              {
                id: "I.E.1",
                prompt: "1. favorizează cultivarea viței de vie în statul al cărui oraș-capitală este marcat, pe hartă, cu numărul 1.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "1. Se acordă 2p pentru prezentarea unui factor natural care favorizează cultivarea viței de vie în Italia. Pentru răspuns parțial corect/incomplet se acordă 1p.",
                modelAnswer: "Clima mediteraneeană (subtropicală) cu veri lungi, calde și însorite (durată mare de strălucire a Soarelui) și precipitații reduse vara asigură acumularea zaharurilor și coacerea optimă a strugurilor (sau relieful deluros cu versanți însoriți și solurile fertile, inclusiv cele vulcanice)."
              },
              {
                id: "I.E.2",
                prompt: "2. determină densitatea redusă a populației în statul marcat, pe hartă, cu litera J.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "2. Se acordă 2p pentru prezentarea unui factor natural care determină densitatea redusă a populației în Islanda. Pentru răspuns parțial corect/incomplet se acordă 1p.",
                modelAnswer: "Clima subpolară aspră (rece și umedă, cu vânturi puternice), determinată de latitudinea nordică mare, face ca o mare parte a interiorului insulei să fie acoperită de ghețari și câmpuri de lavă/tundră, improprii locuirii permanente, populația concentrându-se pe țărmul sud-vestic."
              }
            ]
          }
        ]
      },
      II: {
        title: "SUBIECTUL al II-lea",
        maxPoints: 30,
        mapImage: "assets/images/2022-simulare/map_ro.png",
        mapCaption: "Harta de mai sus se referă la subiectul II A – E. Pe hartă sunt marcate unități de relief cu litere, râuri cu numere de la 1 la 6 și orașe cu numere de la 7 la 12.",
        sections: [
          {
            letter: "A",
            instruction: "Precizați:",
            maxPoints: 4,
            items: [
              {
                id: "II.A.1",
                prompt: "1. numele orașului marcat, pe hartă, cu numărul 11;",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Sibiu"],
                numericRange: null,
                unit: "",
                baremText: "1. 11 – Sibiu (2p)"
              },
              {
                id: "II.A.2",
                prompt: "2. numele râului marcat, pe hartă, cu numărul 2.",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Prut"],
                numericRange: null,
                unit: "",
                baremText: "2. 2 – Prut (2p)"
              }
            ]
          },
          {
            letter: "B",
            instruction: "Scrieți, pe foaia de examen, răspunsurile corecte care completează afirmațiile de mai jos:",
            maxPoints: 6,
            items: [
              {
                id: "II.B.1",
                prompt: "1. Râul marcat, pe hartă, cu numărul 1 se numește ...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Mureș"],
                numericRange: null,
                unit: "",
                baremText: "1. 1 – Mureș (2p)"
              },
              {
                id: "II.B.2",
                prompt: "2. Munți formați în orogeneza hercinică există în unitatea de relief marcată, pe hartă, cu litera ...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["C"],
                numericRange: null,
                unit: "",
                baremText: "2. C (2p)"
              },
              {
                id: "II.B.3",
                prompt: "3. Orașul marcat, pe hartă, cu numărul 12 se numește ...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Brăila"],
                numericRange: null,
                unit: "",
                baremText: "3. 12 – Brăila (2p)"
              }
            ]
          },
          {
            letter: "C",
            instruction: "Scrieți, pe foaia de examen, litera corespunzătoare răspunsului corect pentru fiecare dintre afirmațiile de mai jos:",
            maxPoints: 10,
            items: [
              {
                id: "II.C.1",
                prompt: "1. Orașul marcat, pe hartă, cu numărul 9 este străbătut de râul numit:",
                type: "mcq",
                points: 2,
                options: { a: "Barcău", b: "Crișul Negru", c: "Crișul Repede", d: "Someș" },
                correctOption: "d",
                baremText: "1. d (2p)"
              },
              {
                id: "II.C.2",
                prompt: "2. Gaz metan se exploatează din subsolul unității de relief marcate, pe hartă, cu litera:",
                type: "mcq",
                points: 2,
                options: { a: "A", b: "B", c: "F", d: "H" },
                correctOption: "d",
                baremText: "2. d (2p)"
              },
              {
                id: "II.C.3",
                prompt: "3. Orașul marcat, pe hartă, cu numărul 10 se numește:",
                type: "mcq",
                points: 2,
                options: { a: "Bacău", b: "Iași", c: "Piatra Neamț", d: "Suceava" },
                correctOption: "c",
                baremText: "3. c (2p)"
              },
              {
                id: "II.C.4",
                prompt: "4. Străbate două bazine carbonifere râul marcat, pe hartă, cu numărul:",
                type: "mcq",
                points: 2,
                options: { a: "3", b: "4", c: "5", d: "6" },
                correctOption: "d",
                baremText: "4. d (2p)"
              },
              {
                id: "II.C.5",
                prompt: "5. Cel mai mare oraș, ca număr de locuitori, pe care îl străbate râul marcat, pe hartă, cu numărul 5 se numește:",
                type: "mcq",
                points: 2,
                options: { a: "București", b: "Buzău", c: "Giurgiu", d: "Slobozia" },
                correctOption: "a",
                baremText: "5. a (2p)"
              }
            ]
          },
          {
            letter: "D",
            instruction: "Prezentați trei deosebiri între relieful unității marcate, pe hartă, cu litera A și relieful unității marcate, pe hartă, cu litera D.",
            notes: [
              "Nota 1: Deosebirile se pot referi la oricare dintre următoarele aspecte ale reliefului: mod de formare, categorii/tipuri de roci pe care s-a format relieful, altitudini, gradul de fragmentare, trepte de relief, tipuri genetice de relief, orientarea culmilor și a văilor principale, dispunerea depresiunilor, alte aspecte specifice ale reliefului.",
              "Nota 2: Punctajul complet va fi acordat numai dacă cele trei deosebiri vor fi prezentate comparativ și nu separat.",
              "Nota 3: Nu este necesară precizarea numelor unităților de relief, se poate face referire la unitățile de relief respective cu literele cu care sunt marcate pe hartă."
            ],
            maxPoints: 6,
            items: [
              {
                id: "II.D",
                prompt: "Prezentați cele trei deosebiri comparative între relieful unității A (Podișul Bârladului) și relieful unității D (Grupa Nordică a Carpaților Orientali / Carpații Maramureșului și ai Bucovinei):",
                type: "open_text",
                points: 6,
                pointSteps: [0, 1, 2, 3, 4, 5, 6],
                baremText: "Se acordă câte 2p pentru fiecare deosebire corect formulată între relieful Podișului Bârladului și relieful Grupei Nordice a Carpaților Orientali (Carpații Maramureșului și ai Bucovinei). Pentru tratarea separată se acordă jumătate din punctaj. Pentru fiecare răspuns parțial corect/incomplet se acordă câte 1p.",
                modelAnswer: "1. Altitudini: unitatea A (Podișul Bârladului) are altitudini reduse, sub 600 m (maximum 561 m în Dealul Doroșanu), în timp ce unitatea D (Grupa Nordică a Carpaților Orientali) are altitudini mari, depășind 2.300 m (2.303 m în Vf. Pietrosu Rodnei).\n2. Mod de formare: unitatea A s-a format prin sedimentare (depunere de sedimente în marea sarmatică) și eroziune, pe când unitatea D s-a format prin încrețirea scoarței terestre în orogeneza alpină și prin erupții vulcanice.\n3. Tipuri de roci și relief: unitatea A este alcătuită exclusiv din roci sedimentare (nisipuri, argile, gresii, calcare) dispuse în strate monoclinale cu relief de cueste, spre deosebire de unitatea D, alcătuită din trei fâșii paralele de roci (vulcanice în vest, șisturi cristaline în centru, fliș în est) și care prezintă relief glaciar (în Munții Rodnei) și relief vulcanic (Oaș-Gutâi-Țibleș)."
              }
            ]
          },
          {
            letter: "E",
            instruction: "Rezolvă următoarele cerințe:",
            maxPoints: 4,
            items: [
              {
                id: "II.E.1",
                prompt: "1. Precizați două resurse de subsol exploatate în unitatea de relief marcată, pe hartă, cu litera G.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "1. Se acordă câte 1p pentru fiecare resursă de subsol exploatată în Subcarpații Getici.",
                modelAnswer: "Sare (Ocnele Mari) și lignit (cărbune brun) (sau petrol, gaze naturale, calcar, ape minerale)."
              },
              {
                id: "II.E.2",
                prompt: "2. Prezentați un element de favorabilitate care a determinat dezvoltarea orașului marcat, pe hartă, cu numărul 8.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "2. Se acordă 2p pentru prezentarea unui element de favorabilitate care a determinat dezvoltarea orașului Drobeta-Turnu Severin. Pentru răspuns parțial corect/incomplet se acordă 1p.",
                modelAnswer: "Poziția geografică pe malul Dunării (la ieșirea din Defileul Dunării / Porțile de Fier) a favorizat dezvoltarea transportului fluvial, a portului și a șantierului naval, precum și construirea sistemului hidroenergetic și de navigație Porțile de Fier I, stimulând dezvoltarea economică și urbană."
              }
            ]
          }
        ]
      },
      III: {
        title: "SUBIECTUL al III-lea",
        maxPoints: 30,
        chartImage: "assets/images/2022-simulare/chart.png",
        chartCaption: "Reprezentarea grafică de mai jos se referă la subiectul III A-B și prezintă evoluția numărului de turiști în perioada 2016-2019, în trei state europene. Sursa: Eurostat",
        sections: [
          {
            letter: "A",
            instruction: "Precizați:",
            maxPoints: 4,
            items: [
              {
                id: "III.A.1",
                prompt: "1. numărul de turiști din Franța în anul 2019;",
                type: "short_text",
                points: 1,
                acceptedAnswers: [],
                numericRange: [38500000, 40000000],
                unit: "turiști",
                baremText: "1. se acceptă orice valoare cuprinsă între 38.500.000 și 40.000.000 turiști – 1p."
              },
              {
                id: "III.A.2",
                prompt: "2. numărul de turiști din Germania în anul 2018;",
                type: "short_text",
                points: 1,
                acceptedAnswers: [],
                numericRange: [53500000, 54500000],
                unit: "turiști",
                baremText: "2. se acceptă orice valoare cuprinsă între 53.500.000 și 54.500.000 turiști – 1p."
              },
              {
                id: "III.A.3",
                prompt: "3. numărul de turiști din Spania în anul 2017;",
                type: "short_text",
                points: 1,
                acceptedAnswers: [],
                numericRange: [25500000, 26500000],
                unit: "turiști",
                baremText: "3. se acceptă orice valoare cuprinsă între 25.500.000 și 26.500.000 turiști – 1p."
              },
              {
                id: "III.A.4",
                prompt: "4. anul în care s-a înregistrat cel mai mare număr (total) de turiști.",
                type: "short_text",
                points: 1,
                acceptedAnswers: ["2019"],
                numericRange: [2019, 2019],
                unit: "",
                baremText: "4. 2019 – 1p."
              }
            ]
          },
          {
            letter: "B",
            instruction: "Rezolvă următoarele cerințe:",
            maxPoints: 6,
            items: [
              {
                id: "III.B.1",
                prompt: "1. Calculați diferența dintre numărul de turiști din Germania și din Spania în anul 2019.",
                type: "short_text",
                points: 2,
                acceptedAnswers: [],
                numericRange: [26000000, 28000000],
                unit: "turiști",
                baremText: "1. se acceptă orice valoare cuprinsă între 26.000.000 și 28.000.000 turiști – 2p."
              },
              {
                id: "III.B.2",
                prompt: "2. Calculați diferența dintre numărul de turiști din Germania și din Franța în anul 2016.",
                type: "short_text",
                points: 2,
                acceptedAnswers: [],
                numericRange: [15000000, 17000000],
                unit: "turiști",
                baremText: "2. se acceptă orice valoare cuprinsă între 15.000.000 și 17.000.000 turiști – 2p."
              },
              {
                id: "III.B.3",
                prompt: "3. Precizați numele a două regiuni sau obiective turistice din Franța.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "3. 2 regiuni sau obiective turistice din Franța – 2p (câte 1p pentru fiecare) (se acceptă și o regiune + un obiectiv turistic; se acceptă și nume de orașe).",
                modelAnswer: "Coasta de Azur (Riviera Franceză) și Turnul Eiffel (sau Valea Loarei, Munții Alpii Francezi, Muzeul Luvru, Palatul Versailles, Paris, Nisa)."
              }
            ]
          },
          {
            letter: "C",
            instruction: "Pentru Republica Moldova, precizați:",
            maxPoints: 10,
            items: [
              {
                id: "III.C.1",
                prompt: "1. numele unui stat vecin;",
                type: "short_text",
                points: 1,
                acceptedAnswers: ["România", "Ucraina"],
                numericRange: null,
                unit: "",
                baremText: "1. un stat vecin – 1p (România sau Ucraina)."
              },
              {
                id: "III.C.2",
                prompt: "2. numele a două unități de relief;",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "2. 2 unități de relief – 2p (câte 1p pentru fiecare).",
                modelAnswer: "Podișul Moldovei Centrale (Codrii) și Podișul Nistrului (sau Câmpia Bălților, Câmpia Bugeacului, Colinele Tigheciului)."
              },
              {
                id: "III.C.3",
                prompt: "3. numele a două cursuri de apă;",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "3. 2 cursuri de apă – 2p (câte 1p pentru fiecare).",
                modelAnswer: "Nistru și Prut (sau Răut, Bâc, Botna, Ialpug)."
              },
              {
                id: "III.C.4",
                prompt: "4. numele a trei orașe;",
                type: "open_text",
                points: 3,
                pointSteps: [0, 1, 2, 3],
                baremText: "4. 3 orașe – 3p (câte 1p pentru fiecare).",
                modelAnswer: "Chișinău, Bălți și Tiraspol (sau Bender/Tighina, Cahul, Ungheni, Soroca, Orhei)."
              },
              {
                id: "III.C.5",
                prompt: "5. tipul de climă;",
                type: "short_text",
                points: 1,
                acceptedAnswers: [
                  "temperat-continental",
                  "temperat continental",
                  "temperat-continentală",
                  "temperat continentală",
                  "climă temperat-continentală",
                  "climă temperat continentală",
                  "climat temperat-continental",
                  "climat temperat continental",
                  "temperat-continental de tranziție",
                  "temperat-continental moderat"
                ],
                numericRange: null,
                unit: "",
                baremText: "5. tipul de climă – 1p (temperat-continentală)."
              },
              {
                id: "III.C.6",
                prompt: "6. un tip de vegetație.",
                type: "short_text",
                points: 1,
                acceptedAnswers: [
                  "stepă",
                  "silvostepă",
                  "păduri de foioase",
                  "pădure de foioase",
                  "vegetație de stepă",
                  "vegetație de silvostepă",
                  "vegetație de luncă",
                  "luncă",
                  "păduri de stejar"
                ],
                numericRange: null,
                unit: "",
                baremText: "6. un tip de vegetație – 1p (stepă, silvostepă sau păduri de foioase)."
              }
            ]
          },
          {
            letter: "D",
            instruction: "Tabelul de mai jos prezintă producția de autoturisme în anul 2012 a patru state europene. (Sursa datelor: ACEA)",
            table: {
              headers: [
                "State",
                "Număr autoturisme produse /an",
                "Număr de autoturisme produse pe an/1000 locuitori"
              ],
              rows: [
                ["Cehia", "1.171.774", "112"],
                ["Franța", "1.682.814", "30"],
                ["Germania", "5.388.456", "69"],
                ["România", "326.556", "16"]
              ]
            },
            maxPoints: 6,
            items: [
              {
                id: "III.D.1",
                prompt: "1. Calculați diferența dintre numărul de autoturisme produse pe an în Franța și în România.",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["1.356.258 autoturisme", "1.356.258", "1356258", "1356258 autoturisme"],
                numericRange: [1356257, 1356259],
                unit: "autoturisme",
                baremText: "1. 1.356.258 autoturisme – 2p."
              },
              {
                id: "III.D.2",
                prompt: "2. Calculați diferența dintre numărul de autoturisme produse pe an la 1000 de locuitori în Cehia și în Germania.",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["43 autoturisme", "43"],
                numericRange: [42.99, 43.01],
                unit: "autoturisme",
                baremText: "2. 43 autoturisme – 2p."
              },
              {
                id: "III.D.3",
                prompt: "3. Precizați numele unui oraș din România, în care se produc autoturisme.",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Mioveni", "Pitești", "Craiova"],
                numericRange: null,
                unit: "",
                baremText: "3. Numele unui oraș din România, în care se produc autoturisme (Mioveni (se acceptă și Pitești) sau Craiova) – 2p."
              }
            ]
          },
          {
            letter: "E",
            instruction: "Explicați:",
            maxPoints: 4,
            items: [
              {
                id: "III.E.1",
                prompt: "1. faptul că pe litoralul românesc temperatura medie a lunii ianuarie este mai mare decât în restul țării.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "1. Se acordă 2p pentru o explicație corectă. Pentru răspuns parțial corect/incomplet se acordă 1p.",
                modelAnswer: "Prezența Mării Negre în imediata apropiere are rol de moderator termic: apa mării are o capacitate calorică mare, se răcește mult mai lent decât uscatul și cedează căldură atmosferei în timpul iernii, menținând pe litoral temperaturi medii ale lunii ianuarie mai ridicate (0°C – +1°C) decât în restul țării."
              },
              {
                id: "III.E.2",
                prompt: "2. densitatea redusă a căilor ferate în Peninsula Scandinavă.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "2. Se acordă 2p pentru o explicație corectă. Pentru răspuns parțial corect/incomplet se acordă 1p.",
                modelAnswer: "Relieful predominant muntos și accidentat (Alpii Scandinaviei), cu pante mari, fiorduri și numeroase lacuri glaciare, împreună cu clima rece (subpolară) și densitatea redusă a populației în nord, fac construirea și întreținerea căilor ferate foarte costisitoare și greu de realizat."
              }
            ]
          }
        ]
      }
    }
  },

  // =========================================================================
  // 5. 2022 - Model oficial
  // =========================================================================
  {
    id: "2022-model",
    year: 2022,
    session: "Model oficial",
    variant: "Model",
    pdfSubject: "assets/pdfs/E_d_geografie_2022_var_model.pdf",
    pdfBarem: "assets/pdfs/E_d_geografie_2022_bar_model.pdf",
    subjects: {
      I: {
        title: "SUBIECTUL I",
        maxPoints: 30,
        mapImage: "assets/images/2022-model/map_eu.png",
        mapCaption: "Harta de mai sus se referă la subiectul I A – E. Pe hartă sunt marcate state cu litere și orașe-capitală cu numere.",
        sections: [
          {
            letter: "A",
            instruction: "Precizați:",
            maxPoints: 4,
            items: [
              {
                id: "I.A.1",
                prompt: "1. numele statului marcat, pe hartă, cu litera B;",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Lituania"],
                numericRange: null,
                unit: "",
                baremText: "1. B – Lituania (2p)"
              },
              {
                id: "I.A.2",
                prompt: "2. numele orașului-capitală marcat, pe hartă, cu numărul 12.",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Berlin"],
                numericRange: null,
                unit: "",
                baremText: "2. 12 – Berlin (2p)"
              }
            ]
          },
          {
            letter: "B",
            instruction: "Scrieți, pe foaia de examen, răspunsurile corecte care completează afirmațiile de mai jos:",
            maxPoints: 6,
            items: [
              {
                id: "I.B.1",
                prompt: "1. Orașul marcat, pe hartă, cu numărul 5 este capitala statului numit ...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Belgia"],
                numericRange: null,
                unit: "",
                baremText: "1. Belgia (2p)"
              },
              {
                id: "I.B.2",
                prompt: "2. Statul marcat, pe hartă, cu litera I se numește ...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Croația"],
                numericRange: null,
                unit: "",
                baremText: "2. Croația (2p)"
              },
              {
                id: "I.B.3",
                prompt: "3. Capitala statului marcat, pe hartă, cu litera C este orașul numit ...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Dublin"],
                numericRange: null,
                unit: "",
                baremText: "3. Dublin (2p)"
              }
            ]
          },
          {
            letter: "C",
            instruction: "Scrieți, pe foaia de examen, litera corespunzătoare răspunsului corect pentru fiecare dintre afirmațiile de mai jos:",
            maxPoints: 10,
            items: [
              {
                id: "I.C.1",
                prompt: "1. Orașul marcat, pe hartă, cu numărul 1 este capitala statului numit:",
                type: "mcq",
                points: 2,
                options: { a: "Cehia", b: "Slovacia", c: "Slovenia", d: "Ungaria" },
                correctOption: "b",
                baremText: "1. b (2p)"
              },
              {
                id: "I.C.2",
                prompt: "2. Statul Vatican este o enclavă situată în orașul marcat, pe hartă, cu numărul:",
                type: "mcq",
                points: 2,
                options: { a: "3", b: "4", c: "8", d: "11" },
                correctOption: "c",
                baremText: "2. c (2p)"
              },
              {
                id: "I.C.3",
                prompt: "3. Câmpia Nord-Europeană se află pe teritoriul statului marcat, pe hartă, cu litera:",
                type: "mcq",
                points: 2,
                options: { a: "C", b: "F", c: "H", d: "J" },
                correctOption: "b",
                baremText: "3. b (2p)"
              },
              {
                id: "I.C.4",
                prompt: "4. Cel mai mare oraș european, ca număr de locuitori, este marcat, pe hartă, cu numărul:",
                type: "mcq",
                points: 2,
                options: { a: "2", b: "3", c: "12", d: "13" },
                correctOption: "a",
                baremText: "4. a (2p)"
              },
              {
                id: "I.C.5",
                prompt: "5. Orașul-capitală marcat, pe hartă, cu numărul 10 se numește:",
                type: "mcq",
                points: 2,
                options: { a: "Kiev", b: "Minsk", c: "Moscova", d: "Varșovia" },
                correctOption: "b",
                baremText: "5. b (2p)"
              }
            ]
          },
          {
            letter: "D",
            instruction: "Prezentați trei deosebiri între clima statului marcat, pe hartă, cu litera A și clima statului marcat, pe hartă, cu litera D.",
            notes: [
              "Nota 1: Deosebirile se pot referi la oricare dintre următoarele elemente de climă: factori genetici, tip de climă, temperaturi medii anuale/vara/iarna, amplitudine termică, precipitații medii anuale/vara/iarna, vânturi cu frecvență ridicată, alte aspecte climatice.",
              "Nota 2: Punctajul complet va fi acordat numai dacă deosebirile vor fi prezentate comparativ și nu separat.",
              "Nota 3: Nu este necesară precizarea numelor statelor, se poate face referire la statele respective cu literele cu care sunt marcate pe hartă."
            ],
            maxPoints: 6,
            items: [
              {
                id: "I.D",
                prompt: "Prezentați cele trei deosebiri comparative între clima statului A (Ucraina) și clima statului D (Norvegia):",
                type: "open_text",
                points: 6,
                pointSteps: [0, 1, 2, 3, 4, 5, 6],
                baremText: "Se acordă câte 2p pentru fiecare deosebire corect formulată între clima Ucrainei și clima Norvegiei. Pentru prezentarea separată se acordă jumătate din punctaj. Pentru fiecare răspuns parțial corect/incomplet se acordă 1p.",
                modelAnswer: "1. Tipul de climă: în statul A (Ucraina) predomină clima temperat-continentală (cu nuanțe excesive în est și mediteraneene în sudul Crimeei), în timp ce în statul D (Norvegia) predomină clima temperat-oceanică în vest și subpolară/montană în nord și la altitudini mari.\n2. Precipitațiile medii anuale: în statul A precipitațiile sunt reduse cantitativ (400–600 mm/an), comparativ cu statul D, unde precipitațiile sunt bogate pe versanții vestici (peste 1.000–2.000 mm/an).\n3. Temperaturile medii anuale: în statul A temperaturile medii anuale sunt mai ridicate (7–11°C), pe când în statul D temperaturile medii anuale sunt mai scăzute (0–7°C, chiar sub 0°C în extremitatea nordică)."
              }
            ]
          },
          {
            letter: "E",
            instruction: "Explicați:",
            maxPoints: 4,
            items: [
              {
                id: "I.E.1",
                prompt: "1. faptul că în statul marcat, pe hartă, cu litera E predomină utilizarea energiei geotermice.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "1. Se acordă 2p pentru o explicație corectă. Pentru răspuns parțial corect/incomplet se acordă 1p.",
                modelAnswer: "Statul E (Islanda) este situat pe zona de rift a Dorsalei Medio-Atlantice, caracterizată prin activitate vulcanică și postvulcanică intensă (izvoare termale, gheizere), ceea ce oferă o sursă bogată, regenerabilă și ieftină de căldură din interiorul Pământului, valorificată pentru producerea energiei electrice și încălzirea locuințelor."
              },
              {
                id: "I.E.2",
                prompt: "2. existența vegetației de tip maquis în sudul statului marcat, pe hartă, cu litera G.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "2. Se acordă 2p pentru o explicație corectă. Pentru răspuns parțial corect/incomplet se acordă 1p.",
                modelAnswer: "Sudul statului G (Franța), situat pe țărmul Mării Mediterane, se caracterizează prin climă mediteraneeană (veri calde și secetoase, ierni blânde și umede), în care defrișarea vechilor păduri de stejar de plută/stejar veșnic verde a dus la instalarea unei vegetații secundare de arbuști veșnic verzi, adaptată la secetă, numită maquis."
              }
            ]
          }
        ]
      },
      II: {
        title: "SUBIECTUL al II-lea",
        maxPoints: 30,
        mapImage: "assets/images/2022-model/map_ro.png",
        mapCaption: "Harta de mai sus se referă la subiectul II A – E. Pe hartă sunt marcate unități de relief cu litere, râuri cu numere de la 1 la 6 și orașe cu numere de la 7 la 12.",
        sections: [
          {
            letter: "A",
            instruction: "Precizați:",
            maxPoints: 4,
            items: [
              {
                id: "II.A.1",
                prompt: "1. numele orașului marcat, pe hartă, cu numărul 12;",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Giurgiu"],
                numericRange: null,
                unit: "",
                baremText: "1. 12 – Giurgiu (2p)"
              },
              {
                id: "II.A.2",
                prompt: "2. numele râului marcat, pe hartă, cu numărul 5.",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Bistrița"],
                numericRange: null,
                unit: "",
                baremText: "2. 5 – Bistrița (2p)"
              }
            ]
          },
          {
            letter: "B",
            instruction: "Scrieți, pe foaia de examen, răspunsurile corecte care completează afirmațiile de mai jos:",
            maxPoints: 6,
            items: [
              {
                id: "II.B.1",
                prompt: "1. Canalul Dunăre-Marea Neagră este marcat, pe hartă, cu numărul ...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["2"],
                numericRange: [2, 2],
                unit: "",
                baremText: "1. 2 (2p)"
              },
              {
                id: "II.B.2",
                prompt: "2. Orașul marcat, pe hartă, cu numărul 8 se numește...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Oradea"],
                numericRange: null,
                unit: "",
                baremText: "2. Oradea (2p)"
              },
              {
                id: "II.B.3",
                prompt: "3. Este situat în Podișul Sucevei orașul marcat, pe hartă, cu numărul ...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["9"],
                numericRange: [9, 9],
                unit: "",
                baremText: "3. 9 (2p)"
              }
            ]
          },
          {
            letter: "C",
            instruction: "Scrieți, pe foaia de examen, litera corespunzătoare răspunsului corect pentru fiecare dintre afirmațiile de mai jos:",
            maxPoints: 10,
            items: [
              {
                id: "II.C.1",
                prompt: "1. Râul marcat, pe hartă, cu numărul 3 se numește:",
                type: "mcq",
                points: 2,
                options: { a: "Bega", b: "Cerna", c: "Mureș", d: "Timiș" },
                correctOption: "d",
                baremText: "1. d (2p)"
              },
              {
                id: "II.C.2",
                prompt: "2. Influențe climatice submediteraneene pătrund în unitățile de relief marcate, pe hartă, cu literele:",
                type: "mcq",
                points: 2,
                options: { a: "A și C", b: "B și G", c: "D și F", d: "E și H" },
                correctOption: "a",
                baremText: "2. a (2p)"
              },
              {
                id: "II.C.3",
                prompt: "3. Soluri din clasa spodosoluri (de tip podzol) se găsesc în unitatea de relief marcată, pe hartă, cu litera:",
                type: "mcq",
                points: 2,
                options: { a: "B", b: "C", c: "D", d: "F" },
                correctOption: "a",
                baremText: "3. a (2p)"
              },
              {
                id: "II.C.4",
                prompt: "4. Orașul marcat, pe hartă, cu numărul 7 se numește:",
                type: "mcq",
                points: 2,
                options: { a: "Pitești", b: "Râmnicu Vâlcea", c: "Slatina", d: "Târgu Jiu" },
                correctOption: "b",
                baremText: "4. b (2p)"
              },
              {
                id: "II.C.5",
                prompt: "5. Râul marcat, pe hartă, cu numărul 1:",
                type: "mcq",
                points: 2,
                options: {
                  a: "formează limita între Munții Banatului și Grupa Retezat-Godeanu",
                  b: "izvorăște din Munții Parâng",
                  c: "străbate orașul Petroșani",
                  d: "străbate un bazin carbonifer"
                },
                correctOption: "d",
                baremText: "5. d (2p)"
              }
            ]
          },
          {
            letter: "D",
            instruction: "Prezentați trei deosebiri între relieful unității marcate, pe hartă, cu litera B și relieful unității marcate, pe hartă, cu litera H.",
            notes: [
              "Nota 1: Deosebirile se pot referi la oricare dintre următoarele aspecte ale reliefului: mod de formare, categorii/tipuri de roci pe care s-a format relieful, altitudini, gradul de fragmentare, trepte de relief, tipuri genetice de relief, orientarea culmilor și a văilor principale, dispunerea depresiunilor, alte aspecte specifice ale reliefului.",
              "Nota 2: Punctajul complet va fi acordat numai dacă cele trei deosebiri vor fi prezentate comparativ și nu separat.",
              "Nota 3: Nu este necesară precizarea numelor unităților de relief, se poate face referire la unitățile de relief respective cu literele cu care sunt marcate pe hartă."
            ],
            maxPoints: 6,
            items: [
              {
                id: "II.D",
                prompt: "Prezentați cele trei deosebiri comparative între relieful unității B (Carpații Curburii / Grupa Sudică a Carpaților Orientali) și relieful unității H (Podișul Târnavelor):",
                type: "open_text",
                points: 6,
                pointSteps: [0, 1, 2, 3, 4, 5, 6],
                baremText: "Se acordă câte 2p pentru fiecare deosebire corect formulată între relieful Carpaților Curburii (Grupa Sudică a Carpaților Orientali) și relieful Podișului Târnavelor. Pentru tratarea separată se acordă jumătate din punctaj. Pentru fiecare răspuns parțial corect/incomplet se acordă 1p.",
                modelAnswer: "1. Altitudini: unitatea B (Carpații Curburii) are altitudini mari, ajungând la 1.954 m (Vf. Ciucaș), în timp ce unitatea H (Podișul Târnavelor) are altitudini mai reduse, în general de 500–700 m (maximum ~750 m).\n2. Mod de formare: unitatea B s-a format prin încrețirea scoarței terestre în orogeneza alpină, pe când unitatea H s-a format prin sedimentarea cuvetei transilvane și modelarea ulterioară prin eroziune fluvială.\n3. Structură și tipuri de relief: unitatea B prezintă structuri cutate din roci sedimentare (fliș, conglomerate) cu relief ruiniform pe conglomerate (Ciucaș) și depresiuni intramontane mari (Depresiunea Brașov), spre deosebire de unitatea H, unde sunt specifice structurile de domuri gazeifere, cutele diapire (cu sare) și degradările de teren (alunecări, ravenări)."
              }
            ]
          },
          {
            letter: "E",
            instruction: "Rezolvă următoarele cerințe:",
            maxPoints: 4,
            items: [
              {
                id: "II.E.1",
                prompt: "1. Prezentați un element (o premisă) natural(ă) care favorizează cultivarea cerealelor în unitatea de relief marcată, pe hartă, cu litera F.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "1. Se acordă 2p pentru un element (o premisă) natural(ă) corect prezentat(ă). Pentru răspuns parțial corect/incomplet se acordă 1p.",
                modelAnswer: "Prezența solurilor foarte fertile din clasa molisoluri (cernoziomuri) din Câmpia Moldovei (Câmpia Jijiei), bogate în humus, asigură condiții optime pentru obținerea unor recolte mari de cereale (sau relieful cu coline joase și interfluvii largi, ușor de lucrat mecanizat)."
              },
              {
                id: "II.E.2",
                prompt: "2. Precizați două resurse de subsol din unitatea de relief marcată, pe hartă, cu litera A.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "2. Se acordă câte 1p pentru fiecare resursă de subsol corect precizată (din Munții Banatului).",
                modelAnswer: "Huilă (Anina) și minereu de fier (Ocna de Fier – Dognecea) (sau cupru la Moldova Nouă, mangan, calcar, marmură, ape termominerale)."
              }
            ]
          }
        ]
      },
      III: {
        title: "SUBIECTUL al III-lea",
        maxPoints: 30,
        chartImage: "assets/images/2022-model/chart.png",
        chartCaption: "Reprezentarea grafică de mai jos se referă la subiectul III A-B și prezintă producția de energie electrică (în GWh) în câteva state europene, în anul 2015. Sursa: ec.europa.eu/eurostat",
        sections: [
          {
            letter: "A",
            instruction: "Precizați:",
            maxPoints: 4,
            items: [
              {
                id: "III.A.1",
                prompt: "1. valoarea producției de energie electrică înregistrate în România;",
                type: "short_text",
                points: 1,
                acceptedAnswers: [],
                numericRange: [60000, 72000],
                unit: "GWh",
                baremText: "1. România: se acceptă orice valoare cuprinsă între 60.000 și 72.000 GWh – 1p."
              },
              {
                id: "III.A.2",
                prompt: "2. valoarea producției de energie electrică înregistrate în Polonia;",
                type: "short_text",
                points: 1,
                acceptedAnswers: [],
                numericRange: [160000, 170000],
                unit: "GWh",
                baremText: "2. Polonia: se acceptă orice valoare cuprinsă între 160.000 și 170.000 GWh – 1p."
              },
              {
                id: "III.A.3",
                prompt: "3. numele statului care înregistrează cea mai mică producție de energie electrică și valoarea acesteia.",
                type: "multi_short_text",
                points: 2,
                fields: [
                  { label: "Statul", points: 1, acceptedAnswers: ["Portugalia"] },
                  { label: "Valoarea (GWh)", points: 1, numericRange: [48000, 52000] }
                ],
                baremText: "3. Portugalia – 1p; se acceptă orice valoare cuprinsă între 48.000 și 52.000 GWh – 1p."
              }
            ]
          },
          {
            letter: "B",
            instruction: "Rezolvă următoarele cerințe:",
            maxPoints: 6,
            items: [
              {
                id: "III.B.1",
                prompt: "1. Calculați diferența dintre producția de energie electrică obținută în statele Germania și Franța.",
                type: "short_text",
                points: 2,
                acceptedAnswers: [],
                numericRange: [70000, 75000],
                unit: "GWh",
                baremText: "1. se acceptă orice valoare cuprinsă între 70.000 și 75.000 GWh – 2p."
              },
              {
                id: "III.B.2",
                prompt: "2. Calculați diferența dintre producția de energie electrică obținută în statele Italia și Olanda.",
                type: "short_text",
                points: 2,
                acceptedAnswers: [],
                numericRange: [170000, 190000],
                unit: "GWh",
                baremText: "2. se acceptă orice valoare cuprinsă între 170.000 și 190.000 GWh – 2p."
              },
              {
                id: "III.B.3",
                prompt: "3. Precizați numele a două hidrocentrale din România.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "3. două hidrocentrale din România – 2p.",
                modelAnswer: "Porțile de Fier I (pe Dunăre) și Vidraru (pe Argeș) (sau Porțile de Fier II, Lotru-Ciunget, Stejaru-Bicaz, Râul Mare-Retezat, Mărișelu)."
              }
            ]
          },
          {
            letter: "C",
            instruction: "Pentru Serbia, precizați numele a:",
            maxPoints: 10,
            items: [
              {
                id: "III.C.1",
                prompt: "1. trei state vecine;",
                type: "open_text",
                points: 3,
                pointSteps: [0, 1, 2, 3],
                baremText: "1. 3 state vecine – 3p.",
                modelAnswer: "România, Bulgaria, Ungaria (sau Croația, Bosnia și Herțegovina, Muntenegru, Macedonia de Nord, Albania)."
              },
              {
                id: "III.C.2",
                prompt: "2. două unități de relief;",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "2. 2 unități de relief – 2p.",
                modelAnswer: "Câmpia Panonică (Voivodina) și Alpii Dinarici (sau Munții Balcani, Munții Carpații Sârbești, Munții Kopaonik)."
              },
              {
                id: "III.C.3",
                prompt: "3. trei cursuri de apă;",
                type: "open_text",
                points: 3,
                pointSteps: [0, 1, 2, 3],
                baremText: "3. 3 cursuri de apă – 3p.",
                modelAnswer: "Dunărea, Sava și Tisa (sau Morava, Drina, Timiș)."
              },
              {
                id: "III.C.4",
                prompt: "4. două orașe.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "4. 2 orașe – 2p.",
                modelAnswer: "Belgrad și Novi Sad (sau Niš, Kragujevac, Subotica)."
              }
            ]
          },
          {
            letter: "D",
            instruction: "Tabelul de mai jos prezintă numărul populației urbane și rurale în două județe din România, în anul 2017. (Sursa: INSSE)",
            table: {
              headers: [
                "Județul",
                "Total populație",
                "Populație urbană",
                "Populație rurală"
              ],
              rows: [
                ["Vaslui", "384.144 persoane", "155.370 persoane", "x"],
                ["Hunedoara", "393.154 persoane", "x", "101.561 persoane"]
              ]
            },
            maxPoints: 6,
            items: [
              {
                id: "III.D.1",
                prompt: "1. Calculați numărul populației rurale din județul Vaslui.",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["228.774 persoane", "228.774", "228774", "228774 persoane"],
                numericRange: [228773, 228775],
                unit: "persoane",
                baremText: "1. 228.774 persoane – 2p."
              },
              {
                id: "III.D.2",
                prompt: "2. Calculați numărul populației urbane din județul Hunedoara.",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["291.593 persoane", "291.593", "291593", "291593 persoane"],
                numericRange: [291592, 291594],
                unit: "persoane",
                baremText: "2. 291.593 persoane – 2p."
              },
              {
                id: "III.D.3",
                prompt: "3. Precizați o cauză care determină diferența în ceea ce privește numărul populației urbane între cele două județe, deși numărul total al populației este aproximativ egal.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "3. Se acordă 2p pentru o cauză corect prezentată. Pentru răspuns parțial corect/incomplet se acordă 1p.",
                modelAnswer: "Profilul economic diferit al celor două județe: județul Hunedoara are o tradiție îndelungată în industria extractivă (minerit în Valea Jiului) și siderurgică (Hunedoara, Călan), ceea ce a determinat o urbanizare puternică și un număr mare de orașe, în timp ce județul Vaslui are o economie preponderent agricolă, cu un număr redus de orașe și o populație majoritar rurală."
              }
            ]
          },
          {
            letter: "E",
            instruction: "Explicați:",
            maxPoints: 4,
            items: [
              {
                id: "III.E.1",
                prompt: "1. faptul că în Ungaria, terenurile arabile dețin un procent mare (circa 80%) din totalul suprafețelor agricole utilizate;",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "1. Se acordă 2p pentru o explicație corectă. Pentru răspuns parțial corect se poate acorda punctaj intermediar (1p).",
                modelAnswer: "Cea mai mare parte a teritoriului Ungariei este ocupată de Câmpia Panonică, o unitate de relief joasă, plană și netedă, cu soluri foarte fertile de tip cernoziom și climă temperat-continentală favorabilă, condiții care permit valorificarea terenurilor aproape integral ca teren arabil."
              },
              {
                id: "III.E.2",
                prompt: "2. lipsa viețuitoarelor din Marea Neagră la adâncimi mai mari de 200 m.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "2. Se acordă 2p pentru o explicație corectă. Pentru răspuns parțial corect se poate acorda punctaj intermediar (1p).",
                modelAnswer: "Din cauza stratificării maselor de apă pe verticală (lipsa curenților verticali de amestec între stratul superior mai puțin sărat și stratul de adâncime mai sărat), sub adâncimea de 180–200 m lipsește oxigenul dizolvat și se acumulează hidrogen sulfurat (H₂S), un gaz toxic care împiedică existența viețuitoarelor aerobe (cu excepția bacteriilor anaerobe)."
              }
            ]
          }
        ]
      }
    }
  }
);
