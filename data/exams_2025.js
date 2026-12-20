window.BAC_EXAMS = window.BAC_EXAMS || [];
window.BAC_EXAMS.push(
  // =========================================================================
  // 1. 2025 - Sesiunea de vară - Varianta 1
  // =========================================================================
  {
    id: "2025-var-01",
    year: 2025,
    session: "Sesiunea de vară",
    variant: "Varianta 1",
    pdfSubject: "assets/pdfs/E_d_geografie_2025_var_01_LRO.pdf",
    pdfBarem: "assets/pdfs/E_d_geografie_2025_bar_01_LRO.pdf",
    subjects: {
      I: {
        title: "SUBIECTUL I",
        maxPoints: 30,
        mapImage: "assets/images/2025-var-01/map_eu.png",
        mapCaption: "Harta de mai sus se referă la subiectul I A – E. Pe hartă sunt marcate oraşe-capitală cu numere de la 1 la 15 și state cu numere de la 16 la 25.",
        sections: [
          {
            letter: "A",
            instruction: "Precizaţi:",
            maxPoints: 4,
            items: [
              {
                id: "I.A.1",
                prompt: "1. numele statului marcat, pe hartă, cu numărul 24;",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Polonia"],
                numericRange: null,
                unit: "",
                baremText: "24 – Polonia (2p)"
              },
              {
                id: "I.A.2",
                prompt: "2. numele oraşului-capitală marcat, pe hartă, cu numărul 7.",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Belgrad"],
                numericRange: null,
                unit: "",
                baremText: "7 – Belgrad (2p)"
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
                prompt: "1. Orașul-capitală marcat, pe hartă, cu numărul 13 se numește ...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Berlin"],
                numericRange: null,
                unit: "",
                baremText: "13 – Berlin (2p)"
              },
              {
                id: "I.B.2",
                prompt: "2. Statul marcat, pe hartă, cu numărul 19 se numește ...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Bulgaria"],
                numericRange: null,
                unit: "",
                baremText: "19 – Bulgaria (2p)"
              },
              {
                id: "I.B.3",
                prompt: "3. Orașele Haga, Rotterdam și Amsterdam se află în statul marcat, pe hartă, cu numărul ...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["21"],
                numericRange: [21, 21],
                unit: "",
                baremText: "21 (2p)"
              }
            ]
          },
          {
            letter: "C",
            instruction: "Scrieţi, pe foaia de examen, doar litera (a, b, c sau d) corespunzătoare răspunsului corect pentru fiecare dintre afirmaţiile de mai jos:",
            maxPoints: 10,
            items: [
              {
                id: "I.C.1",
                prompt: "1. Orașul-capitală al statului marcat, pe hartă, cu numărul 17 se numește:",
                type: "mcq",
                points: 2,
                options: { a: "Sarajevo", b: "Skopje", c: "Tirana", d: "Zagreb" },
                correctOption: "c",
                baremText: "c (2p)"
              },
              {
                id: "I.C.2",
                prompt: "2. Orașul-capitală marcat, pe hartă, cu numărul 2 este port la fluviul:",
                type: "mcq",
                points: 2,
                options: { a: "Dunărea", b: "Rin", c: "Sena", d: "Tamisa" },
                correctOption: "d",
                baremText: "d (2p)"
              },
              {
                id: "I.C.3",
                prompt: "3. Pe teritoriul statului al cărui oraș-capitală este marcat, pe hartă, cu numărul 11 se află Munții:",
                type: "mcq",
                points: 2,
                options: { a: "Apenini", b: "Balcani", c: "Matra", d: "Pădurea Neagră" },
                correctOption: "c",
                baremText: "c (2p)"
              },
              {
                id: "I.C.4",
                prompt: "4. Statul marcat, pe hartă, cu numărul 16 se numește:",
                type: "mcq",
                points: 2,
                options: { a: "Bosnia și Herțegovina", b: "Croația", c: "Muntenegru", d: "Slovenia" },
                correctOption: "b",
                baremText: "b (2p)"
              },
              {
                id: "I.C.5",
                prompt: "5. Câmpia Andaluziei se află în statul marcat, pe hartă, cu numărul:",
                type: "mcq",
                points: 2,
                options: { a: "18", b: "19", c: "23", d: "24" },
                correctOption: "c",
                baremText: "c (2p)"
              }
            ]
          },
          {
            letter: "D",
            instruction: "Prezentați trei deosebiri între clima statului marcat, pe hartă, cu numărul 18 şi clima statului marcat, pe hartă, cu numărul 20.",
            notes: [
              "Nota 1: Deosebirile se pot referi la oricare dintre următoarele elemente de climă: factori genetici, tip de climă, temperaturi medii anuale/vara/iarna, amplitudine termică, precipitaţii medii anuale/vara/iarna, vânturi cu frecvenţă ridicată, alte aspecte climatice.",
              "Nota 2: Punctajul complet va fi acordat numai dacă deosebirile vor fi prezentate comparativ şi nu separat.",
              "Nota 3: Nu este necesară precizarea numelor statelor, se poate face referire la statele respective cu numerele cu care sunt marcate pe hartă."
            ],
            maxPoints: 6,
            items: [
              {
                id: "I.D",
                prompt: "Prezentați cele trei deosebiri comparative:",
                type: "open_text",
                points: 6,
                pointSteps: [0, 1, 2, 3, 4, 5, 6],
                baremText: "Se acordă câte 2p pentru fiecare deosebire corect prezentată între clima statului marcat, pe hartă, cu numărul 18 (Republica Moldova) şi clima statului marcat, pe hartă, cu numărul 20 (Norvegia). Pentru prezentarea separată a celor două state se acordă jumătate de punctaj. Pentru fiecare răspuns parţial corect/incomplet se acordă câte 1p.",
                modelAnswer: "1. Tipul de climă: statul 18 (Republica Moldova) are o climă temperat-continentală, pe când statul 20 (Norvegia) are o climă temperată oceanică în vest și subpolară în nord și la altitudini mari.\n2. Precipitațiile medii anuale: în statul 18 sunt mai reduse (circa 400–600 mm/an), în timp ce în statul 20 sunt mult mai bogate (depășesc 1.000–2.000 mm/an pe țărmul vestic).\n3. Temperaturile medii anuale și amplitudinea termică: în statul 18 temperaturile medii anuale sunt mai ridicate (8–10°C) și amplitudinea termică anuală este mai mare (peste 20–25°C), față de statul 20 unde temperaturile medii anuale sunt mai scăzute (0–7°C), iar pe țărmul vestic amplitudinea termică este mai mică datorită influenței oceanice și a Curentului Atlanticului de Nord."
              }
            ]
          },
          {
            letter: "E",
            instruction: "Răspundeți la cerințele de mai jos:",
            maxPoints: 4,
            items: [
              {
                id: "I.E.1",
                prompt: "1. Prezentaţi o consecinţă a influenţei Oceanului Atlantic asupra climei statului al cărui oraș-capitală este marcat, pe hartă, cu numărul 5.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "Se acordă 2p pentru o consecință corect prezentată (statul al cărui oraș-capitală este 5 – Dublin, adică Irlanda). Pentru răspuns parţial corect/incomplet se acordă 1p.",
                modelAnswer: "Datorită influenței Oceanului Atlantic și a Curentului cald al Atlanticului de Nord, în Irlanda se înregistrează precipitații bogate pe tot parcursul anului (peste 1.000 mm/an), ierni blânde (cu temperaturi pozitive) și veri răcoroase, rezultând o amplitudine termică anuală redusă."
              },
              {
                id: "I.E.2",
                prompt: "2. Precizați numele a două orașe din statul marcat, pe hartă cu numărul 25.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "Se acordă 2p, câte 1p pentru fiecare exemplu de oraș din Austria.",
                modelAnswer: "Viena, Graz (alte exemple corecte: Linz, Salzburg, Innsbruck, Klagenfurt)."
              }
            ]
          }
        ]
      },
      II: {
        title: "SUBIECTUL al II-lea",
        maxPoints: 30,
        mapImage: "assets/images/2025-var-01/map_ro.png",
        mapCaption: "Harta de mai sus se referă la subiectul II A – D. Pe hartă sunt marcate oraşe cu numere de la 1 la 6, râuri cu numere de la 7 la 12 și unităţi / subunități de relief cu numere de la 13 la 20.",
        sections: [
          {
            letter: "A",
            instruction: "Precizaţi:",
            maxPoints: 4,
            items: [
              {
                id: "II.A.1",
                prompt: "1. numele oraşului marcat, pe hartă, cu numărul 6;",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Tulcea"],
                numericRange: null,
                unit: "",
                baremText: "6 – Tulcea (2p)"
              },
              {
                id: "II.A.2",
                prompt: "2. numele râului marcat, pe hartă, cu numărul 10.",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Buzău", "Buzau"],
                numericRange: null,
                unit: "",
                baremText: "10 – Buzău (2p)"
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
                prompt: "1. Orașul marcat, pe hartă, cu numărul 5 se numește ...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Iași", "Iasi"],
                numericRange: null,
                unit: "",
                baremText: "5 – Iași (2p)"
              },
              {
                id: "II.B.2",
                prompt: "2. Râul marcat, pe hartă, cu numărul 9 se numește ...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Suceava"],
                numericRange: null,
                unit: "",
                baremText: "9 – Suceava (2p)"
              },
              {
                id: "II.B.3",
                prompt: "3. Relief vulcanic s-a format în subunitatea de relief marcată, pe hartă, cu numărul ...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["14"],
                numericRange: [14, 14],
                unit: "",
                baremText: "14 (2p)"
              }
            ]
          },
          {
            letter: "C",
            instruction: "Scrieţi, pe foaia de examen, doar litera (a, b, c sau d) corespunzătoare răspunsului corect pentru fiecare dintre afirmaţiile de mai jos:",
            maxPoints: 10,
            items: [
              {
                id: "II.C.1",
                prompt: "1. Orașul marcat, pe hartă, cu numărul 1 se numește:",
                type: "mcq",
                points: 2,
                options: { a: "Alexandria", b: "Călărași", c: "Giurgiu", d: "Slobozia" },
                correctOption: "c",
                baremText: "c (2p)"
              },
              {
                id: "II.C.2",
                prompt: "2. Zăcăminte de petrol, gaze naturale și sare se găsesc în subunitatea de relief marcată, pe hartă, cu numărul:",
                type: "mcq",
                points: 2,
                options: { a: "14", b: "15", c: "17", d: "19" },
                correctOption: "d",
                baremText: "d (2p)"
              },
              {
                id: "II.C.3",
                prompt: "3. Vegetație de stepă se găsește în subunitatea de relief marcată, pe hartă, cu numărul:",
                type: "mcq",
                points: 2,
                options: { a: "13", b: "16", c: "17", d: "19" },
                correctOption: "a",
                baremText: "a (2p)"
              },
              {
                id: "II.C.4",
                prompt: "4. Râul marcat, pe hartă, cu numărul 12 străbate orașele:",
                type: "mcq",
                points: 2,
                options: { a: "Alba Iulia și Arad", b: "Bistrița și Deva", c: "Oradea și Târgu Mureș", d: "Sibiu și Cluj-Napoca" },
                correctOption: "a",
                baremText: "a (2p)"
              },
              {
                id: "II.C.5",
                prompt: "5. Brațul Dunării marcat, pe hartă, cu numărul 7 se numește:",
                type: "mcq",
                points: 2,
                options: { a: "Borcea", b: "Chilia", c: "Sfântu Gheorghe", d: "Sulina" },
                correctOption: "c",
                baremText: "c (2p)"
              }
            ]
          },
          {
            letter: "D",
            instruction: "Prezentați trei deosebiri între relieful unităţii marcate, pe hartă, cu numărul 15 şi relieful unităţii marcate, pe hartă, cu numărul 20.",
            notes: [
              "Nota 1: Deosebirile se pot referi la oricare dintre următoarele aspecte ale reliefului: mod de formare, categorii/tipuri de roci pe care s-a format relieful, altitudini, gradul de fragmentare, trepte de relief, tipuri genetice de relief, orientarea culmilor şi a văilor principale, dispunerea depresiunilor, alte aspecte specifice ale reliefului.",
              "Nota 2: Punctajul complet va fi acordat numai dacă cele trei deosebiri vor fi prezentate comparativ şi nu separat.",
              "Nota 3: Nu este necesară precizarea numelor unităților de relief, se poate face referire la unităţile de relief respective cu numerele cu care sunt marcate pe hartă."
            ],
            maxPoints: 6,
            items: [
              {
                id: "II.D",
                prompt: "Prezentați cele trei deosebiri comparative:",
                type: "open_text",
                points: 6,
                pointSteps: [0, 1, 2, 3, 4, 5, 6],
                baremText: "Se acordă câte 2p pentru fiecare deosebire corect prezentată între relieful unităţii marcate, pe hartă, cu numărul 15 (Grupele Bucegi și Făgăraș) şi relieful unităţii marcate, pe hartă, cu numărul 20 (Podișul Getic). Pentru tratarea separată a celor două unităţi de relief se acordă jumătate din punctaj. Pentru fiecare răspuns parţial corect/incomplet se acordă câte 1p.",
                modelAnswer: "1. Altitudinile: în unitatea 15 (Grupele Bucegi și Făgăraș) altitudinile sunt mult mai mari, depășind 2.500 m (2.544 m în Vf. Moldoveanu), pe când în unitatea 20 (Podișul Getic) altitudinile sunt mult mai reduse, sub 800 m (maxim 772 m în Dealul Muereasca).\n2. Modul de formare: unitatea 15 s-a format prin încrețirea scoarței terestre în orogeneza alpină, în timp ce unitatea 20 s-a format prin depunerea de sedimente aduse de râurile carpatice (piemont).\n3. Tipurile de roci și tipurile genetice de relief: unitatea 15 este alcătuită predominant din șisturi cristaline, calcare și conglomerate, prezentând relief glaciar și carstic, în timp ce unitatea 20 este alcătuită din roci sedimentare neconsolidate (pietrișuri, nisipuri, argile) și prezintă relief fluvial și alunecări de teren."
              }
            ]
          },
          {
            letter: "E",
            instruction: "Prezentați:",
            maxPoints: 4,
            items: [
              {
                id: "II.E.1",
                prompt: "1. o cauză a valorii negative a bilanţului migratoriu în România, în perioada 1990-2005;",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "Se acordă 2p pentru o cauză corect prezentată. Pentru răspuns parţial corect/incomplet se acordă 1p.",
                modelAnswer: "Deschiderea granițelor după 1989, coroborată cu dificultățile economice ale tranziției (restructurarea industriei, creșterea șomajului și salariile scăzute), a determinat plecarea unui număr mare de români la muncă în străinătate."
              },
              {
                id: "II.E.2",
                prompt: "2. o consecinţă a valorii negative a bilanţului migratoriu în România, în perioada 1990-2005.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "Se acordă 2p pentru o consecință corect prezentată. Pentru răspuns parţial corect/incomplet se acordă 1p.",
                modelAnswer: "Scăderea numerică a populației României și accentuarea procesului de îmbătrânire demografică, deoarece majoritatea emigranților au fost tineri și adulți activi."
              }
            ]
          }
        ]
      },
      III: {
        title: "SUBIECTUL al III-lea",
        maxPoints: 30,
        chartImage: "assets/images/2025-var-01/chart.png",
        chartCaption: "Reprezentarea grafică de mai jos se referă la subiectul III A-B și prezintă consumul de energie electrică pe cap de locuitor (în MWh), în câteva state europene, pentru anul 2022. Sursa: International Energy Agency (Agenţia Internaţională pentru Energie)",
        sections: [
          {
            letter: "A",
            instruction: "Precizați:",
            maxPoints: 4,
            items: [
              {
                id: "III.A.1",
                prompt: "1. numele statului cu cel mai mare consum de energie electrică pe cap de locuitor și valoarea acestuia;",
                type: "multi_short_text",
                points: 2,
                fields: [
                  { label: "Statul", points: 1, acceptedAnswers: ["Islanda"] },
                  { label: "Valoarea (MWh/loc.)", points: 1, numericRange: [52, 53.5] }
                ],
                baremText: "Islanda – 1p; se acceptă orice valoare cuprinsă între 52 și 53,5 MWh/loc. – 1p"
              },
              {
                id: "III.A.2",
                prompt: "2. numele statului cu cel mai mic consum de energie electrică pe cap de locuitor și valoarea acestuia.",
                type: "multi_short_text",
                points: 2,
                fields: [
                  { label: "Statul", points: 1, acceptedAnswers: ["România", "Romania"] },
                  { label: "Valoarea (MWh/loc.)", points: 1, numericRange: [2, 3] }
                ],
                baremText: "România – 1p; se acceptă orice valoare cuprinsă între 2 și 3 MWh/loc. – 1p"
              }
            ]
          },
          {
            letter: "B",
            instruction: "Răspundeți la cerințele de mai jos:",
            maxPoints: 6,
            items: [
              {
                id: "III.B.1",
                prompt: "1. Calculați diferența dintre consumul de energie electrică pe cap de locuitor din Norvegia și din Germania.",
                type: "short_text",
                points: 2,
                acceptedAnswers: [],
                numericRange: [16, 18],
                unit: "MWh/loc.",
                baremText: "Se acceptă orice valoare cuprinsă între 16 și 18 MWh/loc. – 2p"
              },
              {
                id: "III.B.2",
                prompt: "2. Calculați diferența dintre consumul de energie electrică pe cap de locuitor din Bulgaria și din România.",
                type: "short_text",
                points: 2,
                acceptedAnswers: [],
                numericRange: [2, 4],
                unit: "MWh/loc.",
                baremText: "Se acceptă orice valoare cuprinsă între 2 și 4 MWh/loc. – 2p"
              },
              {
                id: "III.B.3",
                prompt: "3. Prezentați o cauză a consumului ridicat de energie electrică pe cap de locuitor în Islanda.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "Se acordă 2p pentru o cauză corect prezentată. Pentru răspuns parţial corect/incomplet se acordă 1p.",
                modelAnswer: "Islanda dispune de resurse foarte bogate și ieftine de energie geotermală și hidroenergie, ceea ce a atras industrii mari consumatoare de electricitate (precum metalurgia aluminiului), la care se adaugă necesarul ridicat pentru încălzire și iluminat în climatul subpolar."
              }
            ]
          },
          {
            letter: "C",
            instruction: "Pentru Franța, precizaţi numele a:",
            maxPoints: 10,
            items: [
              {
                id: "III.C.1",
                prompt: "1. două state vecine;",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "2 state vecine – 2p (câte 1p pentru fiecare)",
                modelAnswer: "Spania, Germania (alte exemple: Belgia, Luxemburg, Elveția, Italia, Andorra, Monaco)."
              },
              {
                id: "III.C.2",
                prompt: "2. două unități de relief;",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "2 unități de relief – 2p (câte 1p pentru fiecare)",
                modelAnswer: "Munții Alpi, Masivul Central Francez (alte exemple: Munții Pirinei, Munții Vosgi, Munții Jura, Bazinul Parisului, Câmpia Aquitaniei)."
              },
              {
                id: "III.C.3",
                prompt: "3. trei ape curgătoare;",
                type: "open_text",
                points: 3,
                pointSteps: [0, 1, 2, 3],
                baremText: "3 ape curgătoare – 3p (câte 1p pentru fiecare)",
                modelAnswer: "Sena, Loara, Ron (alte exemple: Garonne, Rin, Meuse)."
              },
              {
                id: "III.C.4",
                prompt: "4. trei orașe.",
                type: "open_text",
                points: 3,
                pointSteps: [0, 1, 2, 3],
                baremText: "3 orașe – 3p (câte 1p pentru fiecare)",
                modelAnswer: "Paris, Lyon, Marsilia (alte exemple: Toulouse, Nisa, Bordeaux, Strasbourg, Lille, Nantes)."
              }
            ]
          },
          {
            letter: "D",
            instruction: "Tabelul de mai jos prezintă evoluţia lungimii reţelei de autostrăzi (în km) din România și din Ungaria, în perioada 2012-2023. Sursa: Eurostat",
            table: {
              headers: ["Statul", "2012", "2018", "2023"],
              rows: [
                ["România", "550 km", "823 km", "1.065 km"],
                ["Ungaria", "1.321 km", "1.937 km", "2.253 km"]
              ]
            },
            maxPoints: 6,
            items: [
              {
                id: "III.D.1",
                prompt: "1. Precizaţi numele statului care a avut cea mai mare creştere a lungimii autostrăzilor în perioada 2012-2023.",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Ungaria"],
                numericRange: null,
                unit: "",
                baremText: "Ungaria – 2p"
              },
              {
                id: "III.D.2",
                prompt: "2. Calculaţi cu cât era mai lungă reţeaua de autostrăzi din Ungaria față de cea din România în anul 2023.",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["1.188 km", "1188 km", "1.188", "1188"],
                numericRange: [1187.9, 1188.1],
                unit: "km",
                baremText: "1.188 km – 2p"
              },
              {
                id: "III.D.3",
                prompt: "3. Calculaţi cu cât a crescut lungimea autostrăzilor din România în perioada 2012-2023.",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["515 km", "515"],
                numericRange: [514.9, 515.1],
                unit: "km",
                baremText: "515 km – 2p"
              }
            ]
          },
          {
            letter: "E",
            instruction: "Răspundeți la cerințele de mai jos:",
            maxPoints: 4,
            items: [
              {
                id: "III.E.1",
                prompt: "1. Prezentați un argument care să demonstreze potențialul turistic al litoralului românesc.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "Se acordă 2p pentru un argument corect prezentat. Pentru răspuns parţial corect/incomplet se acordă 1p.",
                modelAnswer: "Litoralul românesc dispune de plaje largi cu nisip fin și orientare estică, ape marine cu salinitate redusă, un climat cald și însorit vara, precum și resurse balneare (nămolul sapropelic din lacul Techirghiol), care susțin dezvoltarea numeroaselor stațiuni turistice (Mamaia, Eforie, Neptun, Mangalia)."
              },
              {
                id: "III.E.2",
                prompt: "2. Prezentați un argument care să demonstreze potențialul economic al Dunării pentru România.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "Se acordă 2p pentru un argument corect prezentat. Pentru răspuns parţial corect/incomplet se acordă 1p.",
                modelAnswer: "Dunărea reprezintă o importantă arteră de transport fluvial (legând România de Europa Centrală și Marea Neagră prin porturi precum Galați, Brăila, Giurgiu, Drobeta-Turnu Severin), având totodată un potențial hidroenergetic ridicat valorificat prin hidrocentralele Porțile de Fier I și II."
              }
            ]
          }
        ]
      }
    }
  },

  // =========================================================================
  // 2. 2025 - Sesiunea de toamnă - Varianta 4
  // =========================================================================
  {
    id: "2025-var-04",
    year: 2025,
    session: "Sesiunea de toamnă",
    variant: "Varianta 4",
    pdfSubject: "assets/pdfs/E_d_geografie_2025_var_04_LRO.pdf",
    pdfBarem: "assets/pdfs/E_d_geografie_2025_bar_04_LRO.pdf",
    subjects: {
      I: {
        title: "SUBIECTUL I",
        maxPoints: 30,
        mapImage: "assets/images/2025-var-04/map_eu.png",
        mapCaption: "Harta de mai sus se referă la subiectul I A – E. Pe hartă sunt marcate oraşe-capitală cu numere de la 1 la 15 și state cu numere de la 16 la 25.",
        sections: [
          {
            letter: "A",
            instruction: "Precizaţi:",
            maxPoints: 4,
            items: [
              {
                id: "I.A.1",
                prompt: "1. numele statului marcat, pe hartă, cu numărul 24;",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Serbia"],
                numericRange: null,
                unit: "",
                baremText: "24 – Serbia (2p)"
              },
              {
                id: "I.A.2",
                prompt: "2. numele oraşului-capitală marcat, pe hartă, cu numărul 11.",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Londra"],
                numericRange: null,
                unit: "",
                baremText: "11 – Londra (2p)"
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
                prompt: "1. Orașul-capitală marcat, pe hartă, cu numărul 10 se numește ...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Budapesta"],
                numericRange: null,
                unit: "",
                baremText: "10 – Budapesta (2p)"
              },
              {
                id: "I.B.2",
                prompt: "2. Statul marcat, pe hartă, cu numărul 25 se numește ...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Cehia", "Republica Cehă", "Republica Ceha"],
                numericRange: null,
                unit: "",
                baremText: "25 – Cehia/Republica Cehă (2p)"
              },
              {
                id: "I.B.3",
                prompt: "3. Orașele Porto, Setubal și Lisabona se află în statul marcat, pe hartă, cu numărul ...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["17"],
                numericRange: [17, 17],
                unit: "",
                baremText: "17 (2p)"
              }
            ]
          },
          {
            letter: "C",
            instruction: "Scrieţi, pe foaia de examen, doar litera (a, b, c sau d) corespunzătoare răspunsului corect pentru fiecare dintre afirmaţiile de mai jos:",
            maxPoints: 10,
            items: [
              {
                id: "I.C.1",
                prompt: "1. Orașul-capitală Berlin este marcat, pe hartă, cu numărul:",
                type: "mcq",
                points: 2,
                options: { a: "1", b: "3", c: "5", d: "6" },
                correctOption: "b",
                baremText: "b (2p)"
              },
              {
                id: "I.C.2",
                prompt: "2. Râurile Tajo, Duero și Guadalquivir străbat teritoriul statului al cărui oraș-capitală este marcat, pe hartă, cu numărul:",
                type: "mcq",
                points: 2,
                options: { a: "2", b: "8", c: "14", d: "15" },
                correctOption: "d",
                baremText: "d (2p)"
              },
              {
                id: "I.C.3",
                prompt: "3. Munții Alpii Dinarici se găsesc pe teritoriul statului marcat, pe hartă, cu numărul:",
                type: "mcq",
                points: 2,
                options: { a: "16", b: "18", c: "22", d: "23" },
                correctOption: "a",
                baremText: "a (2p)"
              },
              {
                id: "I.C.4",
                prompt: "4. Statul marcat, pe hartă, cu numărul 21 se numește:",
                type: "mcq",
                points: 2,
                options: { a: "Danemarca", b: "Estonia", c: "Letonia", d: "Lituania" },
                correctOption: "a",
                baremText: "a (2p)"
              },
              {
                id: "I.C.5",
                prompt: "5. Măslini și citrice se cultivă în statul al cărui oraș-capitală este marcat, pe hartă, cu numărul:",
                type: "mcq",
                points: 2,
                options: { a: "4", b: "9", c: "12", d: "13" },
                correctOption: "a",
                baremText: "a (2p)"
              }
            ]
          },
          {
            letter: "D",
            instruction: "Prezentați trei deosebiri între clima statului marcat, pe hartă, cu numărul 19 şi clima statului marcat, pe hartă, cu numărul 23.",
            notes: [
              "Nota 1: Deosebirile se pot referi la oricare dintre următoarele elemente de climă: factori genetici, tip de climă, temperaturi medii anuale/vara/iarna, amplitudine termică, precipitaţii medii anuale/vara/iarna, vânturi cu frecvenţă ridicată, alte aspecte climatice.",
              "Nota 2: Punctajul complet va fi acordat numai dacă deosebirile vor fi prezentate comparativ şi nu separat.",
              "Nota 3: Nu este necesară precizarea numelor statelor, se poate face referire la statele respective cu numerele cu care sunt marcate pe hartă."
            ],
            maxPoints: 6,
            items: [
              {
                id: "I.D",
                prompt: "Prezentați cele trei deosebiri comparative:",
                type: "open_text",
                points: 6,
                pointSteps: [0, 1, 2, 3, 4, 5, 6],
                baremText: "Se acordă câte 2p pentru fiecare deosebire corect prezentată între clima statului marcat, pe hartă, cu numărul 19 (Italia) şi clima statului marcat, pe hartă, cu numărul 23 (Norvegia). Pentru prezentarea separată a celor două state se acordă jumătate de punctaj. Pentru fiecare răspuns parţial corect/incomplet se acordă câte 1p.",
                modelAnswer: "1. Tipul de climă: statul 19 (Italia) are predominant o climă mediteraneeană (subtropicală), pe când statul 23 (Norvegia) are o climă temperat-oceanică în vest și subpolară în nord.\n2. Temperaturile medii anuale: în statul 19 sunt mult mai ridicate (14–18°C), cu veri calde și secetoase, față de statul 23 unde temperaturile medii anuale sunt mult mai scăzute (0–7°C), cu veri răcoroase.\n3. Precipitațiile medii anuale: în statul 19 precipitațiile sunt mai reduse (500–800 mm/an) și cad predominant iarna, în timp ce în statul 23 precipitațiile sunt mult mai bogate pe țărmul vestic (peste 1.500–2.000 mm/an) și cad pe tot parcursul anului."
              }
            ]
          },
          {
            letter: "E",
            instruction: "Prezentați:",
            maxPoints: 4,
            items: [
              {
                id: "I.E.1",
                prompt: "1. un factor natural care favorizează cultivarea viței de vie în statul marcat, pe hartă, cu numărul 22;",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "Se acordă 2p pentru un factor natural corect prezentat (statul 22 – Franța). Pentru răspuns parţial corect/incomplet se acordă 1p.",
                modelAnswer: "Clima blândă, cu veri calde și însorite (mai ales în sudul și sud-vestul Franței) și precipitații moderate, alături de relieful colinar cu versanți însoriți și solurile fertile bine drenate, favorizează cultivarea pe scară largă a viței de vie."
              },
              {
                id: "I.E.2",
                prompt: "2. o cauză a faptului că statul al cărui oraș-capitală este marcat, pe hartă, cu numărul 12, obține energie electrică predominant din surse geotermale.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "Se acordă 2p pentru o cauză corect prezentată (12 – Reykjavik, Islanda). Pentru răspuns parţial corect/incomplet se acordă 1p.",
                modelAnswer: "Islanda este situată pe Dorsala Medio-Atlantică (zonă de divergență a plăcilor tectonice), ceea ce determină un vulcanism activ intens și prezența din abundență a apelor geotermale și a aburilor subterani folosiți în centralele geotermale."
              }
            ]
          }
        ]
      },
      II: {
        title: "SUBIECTUL al II-lea",
        maxPoints: 30,
        mapImage: "assets/images/2025-var-04/map_ro.png",
        mapCaption: "Harta de mai sus se referă la subiectul II A – E. Pe hartă sunt marcate oraşe cu numere de la 1 la 6, râuri cu numere de la 7 la 12 și unităţi/subunități de relief cu numere de la 13 la 20.",
        sections: [
          {
            letter: "A",
            instruction: "Precizaţi:",
            maxPoints: 4,
            items: [
              {
                id: "II.A.1",
                prompt: "1. numele oraşului marcat, pe hartă, cu numărul 6;",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Buzău", "Buzau"],
                numericRange: null,
                unit: "",
                baremText: "6 – Buzău (2p)"
              },
              {
                id: "II.A.2",
                prompt: "2. numele râului marcat, pe hartă, cu numărul 10.",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Ialomița", "Ialomita"],
                numericRange: null,
                unit: "",
                baremText: "10 – Ialomița (2p)"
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
                prompt: "1. Râul marcat, pe hartă, cu numărul 9 se numește ...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Bârlad", "Barlad"],
                numericRange: null,
                unit: "",
                baremText: "9 – Bârlad (2p)"
              },
              {
                id: "II.B.2",
                prompt: "2. Cel mai mare port maritim (ca volum de mărfuri vehiculate) este în orașul marcat, pe hartă, cu numărul ...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["3"],
                numericRange: [3, 3],
                unit: "",
                baremText: "3 (2p)"
              },
              {
                id: "II.B.3",
                prompt: "3. Orașul București este marcat, pe hartă, cu numărul ...",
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
            letter: "C",
            instruction: "Scrieţi, pe foaia de examen, doar litera (a, b, c sau d) corespunzătoare răspunsului corect pentru fiecare dintre afirmaţiile de mai jos:",
            maxPoints: 10,
            items: [
              {
                id: "II.C.1",
                prompt: "1. Relief glaciar s-a format în subunitatea de relief marcată, pe hartă, cu numărul:",
                type: "mcq",
                points: 2,
                options: { a: "13", b: "16", c: "18", d: "20" },
                correctOption: "d",
                baremText: "d (2p)"
              },
              {
                id: "II.C.2",
                prompt: "2. Gaz metan se exploatează din subunitatea de relief marcată, pe hartă, cu numărul:",
                type: "mcq",
                points: 2,
                options: { a: "14", b: "17", c: "19", d: "20" },
                correctOption: "b",
                baremText: "b (2p)"
              },
              {
                id: "II.C.3",
                prompt: "3. Influențe climatice oceanice pătrund în subunitatea de relief marcată, pe hartă, cu numărul:",
                type: "mcq",
                points: 2,
                options: { a: "13", b: "14", c: "16", d: "19" },
                correctOption: "c",
                baremText: "c (2p)"
              },
              {
                id: "II.C.4",
                prompt: "4. Orașul marcat, pe hartă, cu numărul 2 se numește:",
                type: "mcq",
                points: 2,
                options: { a: "Alexandria", b: "Craiova", c: "Drobeta-Turnu Severin", d: "Slatina" },
                correctOption: "b",
                baremText: "b (2p)"
              },
              {
                id: "II.C.5",
                prompt: "5. Râul marcat, pe hartă, cu numărul 8 se numește:",
                type: "mcq",
                points: 2,
                options: { a: "Barcău", b: "Crișul Alb", c: "Crișul Negru", d: "Crișul Repede" },
                correctOption: "b",
                baremText: "b (2p)"
              }
            ]
          },
          {
            letter: "D",
            instruction: "Prezentați trei deosebiri între relieful subunităţii marcate, pe hartă, cu numărul 14 şi relieful subunităţii marcate, pe hartă, cu numărul 15.",
            notes: [
              "Nota 1: Deosebirile se pot referi la oricare dintre următoarele aspecte ale reliefului: mod de formare, categorii/tipuri de roci pe care s-a format relieful, altitudini, gradul de fragmentare, trepte de relief, tipuri genetice de relief, orientarea culmilor şi a văilor principale, dispunerea depresiunilor, alte aspecte specifice ale reliefului.",
              "Nota 2: Punctajul complet va fi acordat numai dacă cele trei deosebiri vor fi prezentate comparativ şi nu separat.",
              "Nota 3: Nu este necesară precizarea numelor subunităților de relief, se poate face referire la subunităţile de relief respective cu numerele cu care sunt marcate pe hartă."
            ],
            maxPoints: 6,
            items: [
              {
                id: "II.D",
                prompt: "Prezentați cele trei deosebiri comparative:",
                type: "open_text",
                points: 6,
                pointSteps: [0, 1, 2, 3, 4, 5, 6],
                baremText: "Se acordă câte 2p pentru fiecare deosebire corect prezentată între relieful subunităţii marcate, pe hartă, cu numărul 14 (Câmpia Moldovei/Jijiei) şi relieful subunităţii marcate, pe hartă, cu numărul 15 (Carpații Moldo-Transilvani/Grupa Centrală a Carpaților Orientali). Pentru tratarea separată a celor două subunităţi de relief se acordă jumătate din punctaj. Pentru fiecare răspuns parţial corect/incomplet se acordă câte 1p.",
                modelAnswer: "1. Altitudinile: în subunitatea 14 (Câmpia Moldovei) altitudinile sunt mult mai reduse (în jur de 150–265 m), pe când în subunitatea 15 (Grupa Centrală a Carpaților Orientali) altitudinile sunt mult mai mari, ajungând la 2.100 m (Vf. Pietrosu Călimani).\n2. Modul de formare: subunitatea 14 s-a format prin sedimentare, în timp ce subunitatea 15 s-a format prin încrețirea scoarței terestre și erupții vulcanice.\n3. Tipurile de roci: subunitatea 14 este alcătuită din roci sedimentare (argile, marne, nisipuri), în timp ce subunitatea 15 prezintă trei fâșii paralele de roci (roci vulcanice în vest, șisturi cristaline în centru și fliș în est)."
              }
            ]
          },
          {
            letter: "E",
            instruction: "Răspundeți la cerințele de mai jos:",
            maxPoints: 4,
            items: [
              {
                id: "II.E.1",
                prompt: "1. Prezentați o cauză care determină densitatea redusă a populației în unitatea de relief marcată, pe hartă, cu numărul 19.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "Se acordă 2p pentru o cauză corect prezentată (unitatea 19 – Delta Dunării). Pentru răspuns parţial corect/incomplet se acordă 1p.",
                modelAnswer: "În Delta Dunării, cea mai mare parte a suprafeței este acoperită de ape, lacuri, mlaștini și terenuri inundabile, ceea ce limitează terenurile uscate (grindurile) propice construirii așezărilor și desfășurării activităților agricole, determinând o densitate foarte redusă a populației."
              },
              {
                id: "II.E.2",
                prompt: "2. Precizați numele a două râuri care străbat sau delimitează subunitatea de relief marcată, pe hartă, cu numărul 18.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "Se acordă 2p, câte 1p pentru fiecare râu corect precizat (subunitatea 18 – Câmpia Banatului / Câmpia de Vest la sud de Mureș).",
                modelAnswer: "Timiș, Bega (alte exemple: Mureș, Bârzava, Caraș, Nera)."
              }
            ]
          }
        ]
      },
      III: {
        title: "SUBIECTUL al III-lea",
        maxPoints: 30,
        chartImage: "assets/images/2025-var-04/chart.png",
        chartCaption: "Reprezentarea grafică de mai jos se referă la subiectul III A-B și prezintă suprafața de păduri de fag antice și primitive înscrise pe Lista Patrimoniului Mondial UNESCO, la nivelul anului 2023, în câteva state europene (valori exprimate în hectare/ha). Sursa: UNESCO - Convenția Patrimoniului Mondial",
        sections: [
          {
            letter: "A",
            instruction: "Precizați:",
            maxPoints: 4,
            items: [
              {
                id: "III.A.1",
                prompt: "1. numele statului cu cea mai mare suprafață de păduri de fag antice și primitive în anul 2023, precum și valoarea acestei suprafețe, în hectare;",
                type: "multi_short_text",
                points: 2,
                fields: [
                  { label: "Statul", points: 1, acceptedAnswers: ["România", "Romania"] },
                  { label: "Valoarea (ha)", points: 1, numericRange: [23500, 24500] }
                ],
                baremText: "România – 1p; se acceptă orice valoare cuprinsă între 23.500 și 24.500 ha – 1p"
              },
              {
                id: "III.A.2",
                prompt: "2. numele statului cu cea mai mică suprafață de păduri de fag antice și primitive în anul 2023, precum și valoarea acestei suprafețe, în hectare.",
                type: "multi_short_text",
                points: 2,
                fields: [
                  { label: "Statul", points: 1, acceptedAnswers: ["Polonia"] },
                  { label: "Valoarea (ha)", points: 1, numericRange: [3000, 3600] }
                ],
                baremText: "Polonia – 1p; se acceptă orice valoare cuprinsă între 3.000 și 3.600 ha – 1p"
              }
            ]
          },
          {
            letter: "B",
            instruction: "Răspundeți la cerințele de mai jos:",
            maxPoints: 6,
            items: [
              {
                id: "III.B.1",
                prompt: "1. Precizați numele a două state care au suprafețe de păduri de fag antice și primitive, în anul 2023, de peste 10.000 hectare.",
                type: "multi_short_text",
                points: 2,
                fields: [
                  { label: "Statul 1", points: 1, acceptedAnswers: ["Bulgaria", "România", "Romania"] },
                  { label: "Statul 2", points: 1, acceptedAnswers: ["România", "Romania", "Bulgaria"] }
                ],
                baremText: "se acordă câte 1p pentru fiecare stat corect precizat: Bulgaria (1p), România (1p)"
              },
              {
                id: "III.B.2",
                prompt: "2. Calculați cu cât este mai mare suprafața de păduri de fag antice și primitive din Bulgaria decât cea din Italia.",
                type: "short_text",
                points: 2,
                acceptedAnswers: [],
                numericRange: [6500, 7500],
                unit: "ha",
                baremText: "se acceptă orice valoare cuprinsă între 6.500 și 7.500 ha – 2p"
              },
              {
                id: "III.B.3",
                prompt: "3. Calculați cu cât este mai mare suprafața de păduri de fag antice și primitive din România decât cea din Slovacia.",
                type: "short_text",
                points: 2,
                acceptedAnswers: [],
                numericRange: [17500, 19000],
                unit: "ha",
                baremText: "se acceptă orice valoare cuprinsă între 17.500 și 19.000 ha – 2p"
              }
            ]
          },
          {
            letter: "C",
            instruction: "Pentru Republica Moldova, precizaţi:",
            maxPoints: 10,
            items: [
              {
                id: "III.C.1",
                prompt: "1. numele a două state vecine;",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "2 state vecine – 2p (câte 1p pentru fiecare)",
                modelAnswer: "România, Ucraina."
              },
              {
                id: "III.C.2",
                prompt: "2. numele a două unități de relief;",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "2 unități de relief – 2p (câte 1p pentru fiecare)",
                modelAnswer: "Podișul Moldovei Centrale (Codrii), Câmpia Bălților (alte exemple: Podișul Nistrului, Câmpia Bugeacului, Colinele Tigheciului)."
              },
              {
                id: "III.C.3",
                prompt: "3. numele a două ape curgătoare;",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "2 ape curgătoare – 2p (câte 1p pentru fiecare)",
                modelAnswer: "Prut, Nistru (alte exemple: Răut, Bâc, Botna)."
              },
              {
                id: "III.C.4",
                prompt: "4. numele a trei orașe;",
                type: "open_text",
                points: 3,
                pointSteps: [0, 1, 2, 3],
                baremText: "3 orașe – 3p (câte 1p pentru fiecare)",
                modelAnswer: "Chișinău, Bălți, Tiraspol (alte exemple: Bender/Tighina, Cahul, Ungheni, Soroca, Orhei)."
              },
              {
                id: "III.C.5",
                prompt: "5. tipul de climă.",
                type: "short_text",
                points: 1,
                acceptedAnswers: [
                  "temperat-continentală",
                  "temperat continentală",
                  "temperat-continentala",
                  "temperat continentala",
                  "climă temperat-continentală",
                  "clima temperat-continentala",
                  "temperat-continental",
                  "temperat continental"
                ],
                numericRange: null,
                unit: "",
                baremText: "tipul de climă – 1p (temperat-continentală)"
              }
            ]
          },
          {
            letter: "D",
            instruction: "Tabelul de mai jos se referă la subiectul III D-E și prezintă date privind migrația populației la nivelul anilor 2021 și 2022 în Uniunea Europeană și în România. Sursa datelor: Eurostat/ INS (valori rotunjite). Calculați:",
            table: {
              headers: [
                "Indicatori demografici",
                "UE 2021 (nr. pers.)",
                "UE 2022 (nr. pers.)",
                "România 2021 (nr. pers.)",
                "România 2022 (nr. pers.)"
              ],
              rows: [
                ["Imigranți", "1.920.000", "2.260.000", "164.000", "287.000"],
                ["Emigranți", "960.000", "1.120.000", "192.000", "201.000"]
              ]
            },
            maxPoints: 6,
            items: [
              {
                id: "III.D.1",
                prompt: "1. valoarea bilanțului migratoriu al populației la nivelul Uniunii Europene pentru anul 2022;",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["1.140.000 persoane", "1140000 persoane", "1.140.000", "1140000", "+1.140.000 persoane", "+1.140.000"],
                numericRange: [1139999, 1140001],
                unit: "persoane",
                baremText: "1.140.000 persoane – 2p"
              },
              {
                id: "III.D.2",
                prompt: "2. valoarea bilanțului migratoriu al populației la nivelul României pentru anul 2021;",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["-28.000 persoane", "-28000 persoane", "-28.000", "-28000"],
                numericRange: [-28001, -27999],
                unit: "persoane",
                baremText: "-28.000 persoane – 2p"
              },
              {
                id: "III.D.3",
                prompt: "3. valoarea bilanțului migratoriu al populației la nivelul României pentru anul 2022.",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["86.000 persoane", "86000 persoane", "86.000", "86000", "+86.000 persoane", "+86.000"],
                numericRange: [85999, 86001],
                unit: "persoane",
                baremText: "86.000 persoane – 2p"
              }
            ]
          },
          {
            letter: "E",
            instruction: "Răspundeți la cerințele de mai jos:",
            maxPoints: 4,
            items: [
              {
                id: "III.E.1",
                prompt: "1. Prezentați o cauză a bilanțului migratoriu pozitiv la nivelul Uniunii Europene în anii 2021 și 2022.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "Se acordă 2p pentru o cauză corect prezentată. Pentru răspuns parţial corect/incomplet se acordă 1p.",
                modelAnswer: "Nivelul ridicat de dezvoltare economică și standardul de viață atractiv din statele Uniunii Europene, precum și izbucnirea războiului din Ucraina în 2022 (care a generat un flux masiv de refugiați), au determinat un număr mult mai mare de imigranți decât de emigranți."
              },
              {
                id: "III.E.2",
                prompt: "2. Prezentați o consecință a faptului că în România, în anul 2022, numărul imigranților a depășit numărul emigranților.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "Se acordă 2p pentru o consecință corect prezentată. Pentru răspuns parţial corect/incomplet se acordă 1p.",
                modelAnswer: "Atenuarea temporară a declinului demografic al României și acoperirea parțială a deficitului de forță de muncă din anumite sectoare economice (construcții, servicii, HoReCa)."
              }
            ]
          }
        ]
      }
    }
  },

  // =========================================================================
  // 3. 2025 - Sesiunea specială - Varianta 6
  // =========================================================================
  {
    id: "2025-var-06",
    year: 2025,
    session: "Sesiunea specială",
    variant: "Varianta 6",
    pdfSubject: "assets/pdfs/E_d_geografie_2025_var_06_LRO.pdf",
    pdfBarem: "assets/pdfs/E_d_geografie_2025_bar_06_LRO.pdf",
    subjects: {
      I: {
        title: "SUBIECTUL I",
        maxPoints: 30,
        mapImage: "assets/images/2025-var-06/map_eu.png",
        mapCaption: "Harta de mai sus se referă la subiectul I A – E. Pe hartă sunt marcate oraşe-capitală cu numere de la 1 la 15 și state cu numere de la 16 la 25.",
        sections: [
          {
            letter: "A",
            instruction: "Precizaţi:",
            maxPoints: 4,
            items: [
              {
                id: "I.A.1",
                prompt: "1. numele statului marcat, pe hartă, cu numărul 17;",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Ungaria"],
                numericRange: null,
                unit: "",
                baremText: "17 – Ungaria (2p)"
              },
              {
                id: "I.A.2",
                prompt: "2. numele oraşului-capitală marcat, pe hartă, cu numărul 12.",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Varșovia", "Varsovia"],
                numericRange: null,
                unit: "",
                baremText: "12 – Varșovia (2p)"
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
                prompt: "1. Orașul-capitală marcat, pe hartă, cu numărul 11 se numește ...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Oslo"],
                numericRange: null,
                unit: "",
                baremText: "11 – Oslo (2p)"
              },
              {
                id: "I.B.2",
                prompt: "2. Statul Bosnia și Herțegovina este marcat, pe hartă, cu numărul ...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["16"],
                numericRange: [16, 16],
                unit: "",
                baremText: "16 (2p)"
              },
              {
                id: "I.B.3",
                prompt: "3. Râurile Prut și Nistru străbat sau formează granițele statului al cărui oraș-capitală este marcat, pe hartă, cu numărul ...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["6"],
                numericRange: [6, 6],
                unit: "",
                baremText: "6 (2p)"
              }
            ]
          },
          {
            letter: "C",
            instruction: "Scrieţi, pe foaia de examen, doar litera (a, b, c sau d) corespunzătoare răspunsului corect pentru fiecare dintre afirmaţiile de mai jos:",
            maxPoints: 10,
            items: [
              {
                id: "I.C.1",
                prompt: "1. Orașul-capitală Reykjavik este marcat, pe hartă, cu numărul:",
                type: "mcq",
                points: 2,
                options: { a: "3", b: "8", c: "9", d: "14" },
                correctOption: "c",
                baremText: "c (2p)"
              },
              {
                id: "I.C.2",
                prompt: "2. Orașul-capitală marcat, pe hartă, cu numărul 1 este străbătut de fluviul:",
                type: "mcq",
                points: 2,
                options: { a: "Dunărea", b: "Elba", c: "Sena", d: "Tamisa" },
                correctOption: "c",
                baremText: "c (2p)"
              },
              {
                id: "I.C.3",
                prompt: "3. Munții Alpii Bavariei și Munții Pădurea Neagră se găsesc pe teritoriul statului marcat, pe hartă, cu numărul:",
                type: "mcq",
                points: 2,
                options: { a: "17", b: "20", c: "24", d: "25" },
                correctOption: "d",
                baremText: "d (2p)"
              },
              {
                id: "I.C.4",
                prompt: "4. Statul marcat, pe hartă, cu numărul 18 se numește:",
                type: "mcq",
                points: 2,
                options: { a: "Belarus", b: "Estonia", c: "Letonia", d: "Lituania" },
                correctOption: "b",
                baremText: "b (2p)"
              },
              {
                id: "I.C.5",
                prompt: "5. Măslini și citrice se cultivă în statul marcat, pe hartă, cu litera:",
                type: "mcq",
                points: 2,
                options: { a: "17", b: "20", c: "24", d: "25" },
                correctOption: "b",
                baremText: "b (2p)"
              }
            ]
          },
          {
            letter: "D",
            instruction: "Prezentați trei deosebiri între clima statului marcat, pe hartă, cu numărul 19 şi clima statului marcat, pe hartă, cu numărul 21.",
            notes: [
              "Nota 1: Deosebirile se pot referi la oricare dintre următoarele elemente de climă: factori genetici, tip de climă, temperaturi medii anuale/vara/iarna, amplitudine termică, precipitaţii medii anuale/vara/iarna, vânturi cu frecvenţă ridicată, alte aspecte climatice.",
              "Nota 2: Punctajul complet va fi acordat numai dacă deosebirile vor fi prezentate comparativ şi nu separat.",
              "Nota 3: Nu este necesară precizarea numelor statelor, se poate face referire la statele respective cu numerele cu care sunt marcate pe hartă."
            ],
            maxPoints: 6,
            items: [
              {
                id: "I.D",
                prompt: "Prezentați cele trei deosebiri comparative:",
                type: "open_text",
                points: 6,
                pointSteps: [0, 1, 2, 3, 4, 5, 6],
                baremText: "Se acordă câte 2p pentru fiecare deosebire corect prezentată între clima statului marcat, pe hartă, cu numărul 19 (Regatul Unit al Marii Britanii și Irlandei de Nord) şi clima statului marcat, pe hartă, cu numărul 21 (Grecia). Pentru prezentarea separată a celor două state se acordă jumătate de punctaj. Pentru fiecare răspuns parţial corect/incomplet se acordă câte 1p.",
                modelAnswer: "1. Tipul de climă: statul 19 (Regatul Unit) are o climă temperat-oceanică, în timp ce statul 21 (Grecia) are o climă mediteraneeană (subtropicală).\n2. Temperaturile medii anuale: în statul 19 temperaturile medii anuale sunt mai scăzute (8–11°C), cu veri răcoroase, pe când în statul 21 sunt mult mai ridicate (16–19°C), cu veri calde și secetoase.\n3. Precipitațiile medii anuale: în statul 19 sunt mai bogate (800–1.500 mm/an) și cad uniform tot timpul anului, față de statul 21 unde sunt mai reduse (400–800 mm/an) și cad preponderent în sezonul rece (iarna)."
              }
            ]
          },
          {
            letter: "E",
            instruction: "Răspundeți la cerințele de mai jos:",
            maxPoints: 4,
            items: [
              {
                id: "I.E.1",
                prompt: "1. Explicați faptul că pădurea de conifere ocupă suprafațe extinse în statul marcat, pe hartă, cu numărul 22.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "Se acordă 2p pentru o explicație corect prezentată (statul 22 – Finlanda). Pentru răspuns parţial corect/incomplet se acordă 1p.",
                modelAnswer: "Finlanda este situată la latitudini nordice ridicate (60°–70° lat. N), unde predomină climatul temperat-rece și subpolar, cu ierni lungi și geroase, condiții climatice și de sol (spodosoluri) favorabile dezvoltării pădurilor de conifere (taigaua)."
              },
              {
                id: "I.E.2",
                prompt: "2. Precizați numele a două orașe din statul marcat, pe hartă, cu numărul 23.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "Se acordă 2p, câte 1p pentru fiecare oraș din Bulgaria corect precizat.",
                modelAnswer: "Sofia, Varna (alte exemple: Plovdiv, Burgas, Ruse, Stara Zagora)."
              }
            ]
          }
        ]
      },
      II: {
        title: "SUBIECTUL al II-lea",
        maxPoints: 30,
        mapImage: "assets/images/2025-var-06/map_ro.png",
        mapCaption: "Harta de mai sus se referă la subiectul II A – E. Pe hartă sunt marcate oraşe cu numere de la 1 la 6, râuri cu numere de la 7 la 12 și unităţi de relief cu numere de la 13 la 20.",
        sections: [
          {
            letter: "A",
            instruction: "Precizaţi:",
            maxPoints: 4,
            items: [
              {
                id: "II.A.1",
                prompt: "1. numele oraşului marcat, pe hartă, cu numărul 1;",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Iași", "Iasi"],
                numericRange: null,
                unit: "",
                baremText: "1 – Iași (2p)"
              },
              {
                id: "II.A.2",
                prompt: "2. numele râului marcat, pe hartă, cu numărul 9.",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Olt"],
                numericRange: null,
                unit: "",
                baremText: "9 – Olt (2p)"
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
                prompt: "1. Râul marcat, pe hartă, cu numărul 10 se numește ...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Mureș", "Mures"],
                numericRange: null,
                unit: "",
                baremText: "10 – Mureș (2p)"
              },
              {
                id: "II.B.2",
                prompt: "2. Hidrocentrala Porțile de Fier I este construită pe artera hidrografică marcată, pe hartă, cu numărul ...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["12"],
                numericRange: [12, 12],
                unit: "",
                baremText: "12 (2p)"
              },
              {
                id: "II.B.3",
                prompt: "3. Orașul Bacău este marcat, pe hartă, cu numărul ...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["5"],
                numericRange: [5, 5],
                unit: "",
                baremText: "5 (2p)"
              }
            ]
          },
          {
            letter: "C",
            instruction: "Scrieţi, pe foaia de examen, doar litera (a, b, c sau d) corespunzătoare răspunsului corect pentru fiecare dintre afirmaţiile de mai jos:",
            maxPoints: 10,
            items: [
              {
                id: "II.C.1",
                prompt: "1. Râul marcat, pe hartă, cu numărul 11 străbate orașele:",
                type: "mcq",
                points: 2,
                options: {
                  a: "Râmnicu Vâlcea și Craiova",
                  b: "Râmnicu Vâlcea și Slatina",
                  c: "Târgu Jiu și Craiova",
                  d: "Târgu Jiu și Alexandria"
                },
                correctOption: "c",
                baremText: "c (2p)"
              },
              {
                id: "II.C.2",
                prompt: "2. Minereuri de aur și argint se găsesc în subunitatea de relief marcată, pe hartă, cu numărul:",
                type: "mcq",
                points: 2,
                options: { a: "14", b: "16", c: "19", d: "20" },
                correctOption: "a",
                baremText: "a (2p)"
              },
              {
                id: "II.C.3",
                prompt: "3. Influențe climatice pontice pătrund în unitatea de relief marcată, pe hartă, cu numărul:",
                type: "mcq",
                points: 2,
                options: { a: "13", b: "15", c: "16", d: "18" },
                correctOption: "d",
                baremText: "d (2p)"
              },
              {
                id: "II.C.4",
                prompt: "4. Orașul marcat, pe hartă, cu numărul 2 se numește:",
                type: "mcq",
                points: 2,
                options: { a: "Baia Mare", b: "Cluj-Napoca", c: "Satu Mare", d: "Zalău" },
                correctOption: "b",
                baremText: "b (2p)"
              },
              {
                id: "II.C.5",
                prompt: "5. Râul marcat, pe hartă, cu numărul 8 se numește:",
                type: "mcq",
                points: 2,
                options: { a: "Bârlad", b: "Jijia", c: "Moldova", d: "Suceava" },
                correctOption: "a",
                baremText: "a (2p)"
              }
            ]
          },
          {
            letter: "D",
            instruction: "Prezentați trei deosebiri între relieful subunităţii marcate, pe hartă, cu numărul 16 şi relieful subunităţii marcate, pe hartă, cu numărul 19.",
            notes: [
              "Nota 1: Deosebirile se pot referi la oricare dintre următoarele aspecte ale reliefului: mod de formare, categorii/tipuri de roci pe care s-a format relieful, altitudini, gradul de fragmentare, trepte de relief, tipuri genetice de relief, orientarea culmilor şi a văilor principale, dispunerea depresiunilor, alte aspecte specifice ale reliefului.",
              "Nota 2: Punctajul complet va fi acordat numai dacă cele trei deosebiri vor fi prezentate comparativ şi nu separat.",
              "Nota 3: Nu este necesară precizarea numelor subunităților de relief, se poate face referire la subunităţile de relief respective cu numerele cu care sunt marcate pe hartă."
            ],
            maxPoints: 6,
            items: [
              {
                id: "II.D",
                prompt: "Prezentați cele trei deosebiri comparative:",
                type: "open_text",
                points: 6,
                pointSteps: [0, 1, 2, 3, 4, 5, 6],
                baremText: "Se acordă câte 2p pentru fiecare deosebire corect prezentată între relieful subunităţii marcate, pe hartă, cu numărul 16 (Podișul Târnavelor) şi relieful subunităţii marcate, pe hartă, cu numărul 19 (Carpații Curburii/Grupa Sudică a Carpaților Orientali). Pentru tratarea separată a celor două subunităţi de relief se acordă jumătate din punctaj. Pentru fiecare răspuns parţial corect/incomplet se acordă câte 1p.",
                modelAnswer: "1. Altitudinile: în subunitatea 16 (Podișul Târnavelor) altitudinile sunt mai mici (în general 400–600 m, maxim ~750 m), în timp ce în subunitatea 19 (Carpații Curburii) altitudinile sunt mult mai mari, ajungând la 1.954 m (Vf. Ciucaș).\n2. Modul de formare: subunitatea 16 s-a format prin sedimentarea unui bazin tectonic (Depresiunea Transilvaniei), pe când subunitatea 19 s-a format prin încrețirea scoarței terestre în orogeneza alpină.\n3. Tipurile de roci și formele de relief: în subunitatea 16 predomină argilele, marnele și nisipurile (cu domuri gazeifere și alunecări de teren), iar în subunitatea 19 predomină rocile sedimentare cutate de tip fliș (gresii, conglomerate), cu relief structural și depresiuni intramontane întinse (ex. Depresiunea Brașov)."
              }
            ]
          },
          {
            letter: "E",
            instruction: "Răspundeți la cerința de mai jos:",
            maxPoints: 4,
            items: [
              {
                id: "II.E",
                prompt: "Prezentați doi factori naturali care favorizează cultivarea cerealelor pe suprafețe mari în unitatea de relief marcată, pe hartă, cu numărul 17.",
                type: "open_text",
                points: 4,
                pointSteps: [0, 1, 2, 3, 4],
                baremText: "Se acordă câte 2p pentru fiecare factor natural corect prezentat (unitatea 17 – Câmpia Română). Pentru fiecare răspuns parţial corect/incomplet se acordă câte 1p.",
                modelAnswer: "1. Relieful neted, cu altitudini reduse și pante foarte mici, care permite mecanizarea lucrărilor agricole pe suprafețe întinse.\n2. Solurile foarte fertile din clasa molisolurilor (cernoziomuri), alături de climatul temperat-continental cu veri calde și însorite, care asigură coacerea optimă a cerealelor (grâu, porumb)."
              }
            ]
          }
        ]
      },
      III: {
        title: "SUBIECTUL al III-lea",
        maxPoints: 30,
        chartImage: "assets/images/2025-var-06/chart.png",
        chartCaption: "Reprezentarea grafică de mai jos se referă la subiectul III A-B și prezintă temperatura și precipitațiile medii lunare de la staţia meteorologicǎ din orașul Timişoara, în anul 2021. Sursa: Anuarul Statistic al României, 2023",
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
                  { label: "Valoarea (°C)", points: 1, numericRange: [25, 26.5] },
                  { label: "Luna", points: 1, acceptedAnswers: ["iulie", "VII", "7"] }
                ],
                baremText: "se acceptă orice valoare cuprinsă între 25 și 26,5°C – 1p; iulie/VII – 1p"
              },
              {
                id: "III.A.2",
                prompt: "2. valoarea maximă a cantității de precipitații medii lunare, precum și luna în care se înregistrează.",
                type: "multi_short_text",
                points: 2,
                fields: [
                  { label: "Valoarea (mm)", points: 1, numericRange: [93, 96] },
                  { label: "Luna", points: 1, acceptedAnswers: ["decembrie", "XII", "12"] }
                ],
                baremText: "se acceptă orice valoare cuprinsă între 93 și 96 mm – 1p; decembrie/XII – 1p"
              }
            ]
          },
          {
            letter: "B",
            instruction: "Răspundeți la cerințele de mai jos:",
            maxPoints: 6,
            items: [
              {
                id: "III.B.1",
                prompt: "1. Calculați amplitudinea termică medie anuală.",
                type: "short_text",
                points: 2,
                acceptedAnswers: [],
                numericRange: [22, 25],
                unit: "°C",
                baremText: "se acceptă orice valoare cuprinsă între 22 și 25°C – 2p"
              },
              {
                id: "III.B.2",
                prompt: "2. Calculați diferența dintre cea mai ridicată și cea redusă cantitate de precipitații lunare.",
                type: "short_text",
                points: 2,
                acceptedAnswers: [],
                numericRange: [82, 87],
                unit: "mm",
                baremText: "se acceptă orice valoare cuprinsă între 82 și 87 mm – 2p"
              },
              {
                id: "III.B.3",
                prompt: "3. Precizați numele unității de relief în care se află această stație meteorologică.",
                type: "short_text",
                points: 2,
                acceptedAnswers: [
                  "Câmpia de Vest",
                  "Campia de Vest",
                  "Câmpia Banato-Crișană",
                  "Campia Banato-Crisana",
                  "Câmpia de Vest la sud de Mureș",
                  "Campia de Vest la sud de Mures",
                  "Câmpia Banatului",
                  "Campia Banatului"
                ],
                numericRange: null,
                unit: "",
                baremText: "Câmpia de Vest/ Câmpia Banato-Crișană/ Câmpia de Vest la sud de Mureș – 2p"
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
                prompt: "1. numele a trei state vecine;",
                type: "open_text",
                points: 3,
                pointSteps: [0, 1, 2, 3],
                baremText: "3 state vecine – 3p (câte 1p pentru fiecare)",
                modelAnswer: "Franța, Elveția, Austria (alte exemple: Slovenia, San Marino, Vatican)."
              },
              {
                id: "III.C.2",
                prompt: "2. numele unei insule care îi aparține;",
                type: "short_text",
                points: 1,
                acceptedAnswers: ["Sicilia", "Sardinia", "Elba", "Capri", "Ischia"],
                numericRange: null,
                unit: "",
                baremText: "o insulă care îi aparține – 1p (ex. Sicilia, Sardinia)"
              },
              {
                id: "III.C.3",
                prompt: "3. numele a două unități de relief;",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "2 unități de relief – 2p (câte 1p pentru fiecare)",
                modelAnswer: "Munții Alpi, Munții Apenini (alt exemplu: Câmpia Padului)."
              },
              {
                id: "III.C.4",
                prompt: "4. numele a trei orașe;",
                type: "open_text",
                points: 3,
                pointSteps: [0, 1, 2, 3],
                baremText: "3 orașe – 3p (câte 1p pentru fiecare)",
                modelAnswer: "Roma, Milano, Napoli (alte exemple: Torino, Veneția, Florența, Genova, Bologna, Palermo)."
              },
              {
                id: "III.C.5",
                prompt: "5. un tip de climă.",
                type: "short_text",
                points: 1,
                acceptedAnswers: [
                  "mediteraneeană",
                  "mediteraneeana",
                  "climă mediteraneeană",
                  "clima mediteraneeana",
                  "subtropicală",
                  "subtropicala",
                  "montană",
                  "montana",
                  "alpină",
                  "alpina",
                  "temperat-continentală",
                  "temperat continentala"
                ],
                numericRange: null,
                unit: "",
                baremText: "un tip de climă – 1p (ex. climă mediteraneeană / subtropicală / alpină)"
              }
            ]
          },
          {
            letter: "D",
            instruction: "Aveţi în vedere următorul tabel care prezintă producția de bușteni pentru industrie, precum și cantitatea exportată, la nivelul anului 2022 (cantitățile sunt exprimate în m³) în patru state europene. Sursa: FAOSTAT",
            table: {
              headers: ["Indicator", "Bulgaria", "Republica Moldova", "Serbia", "Ungaria"],
              rows: [
                ["Bușteni - Producție pentru industrie", "3.316.281 m³", "61.000 m³", "1.478.000 m³", "2.456.875 m³"],
                ["Bușteni - Export", "21.688 m³", "0 m³", "41.000 m³", "727.855 m³"]
              ]
            },
            maxPoints: 6,
            items: [
              {
                id: "III.D.1",
                prompt: "1. Precizați numele statului care a înregistrat producția cea mai mică de bușteni pentru industrie.",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Republica Moldova", "Moldova"],
                numericRange: null,
                unit: "",
                baremText: "Republica Moldova – 2p"
              },
              {
                id: "III.D.2",
                prompt: "2. Precizați numele statului care a înregistrat producția cea mai mare de bușteni pentru export.",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Ungaria"],
                numericRange: null,
                unit: "",
                baremText: "Ungaria – 2p"
              },
              {
                id: "III.D.3",
                prompt: "3. Calculaţi diferența dintre producțiile de bușteni pentru industrie din Bulgaria și din Serbia.",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["1.838.281 m³", "1.838.281 m3", "1838281 m3", "1.838.281", "1838281"],
                numericRange: [1838280, 1838282],
                unit: "m³",
                baremText: "1.838.281 m³ – 2p"
              }
            ]
          },
          {
            letter: "E",
            instruction: "Răspundeți la cerința de mai jos:",
            maxPoints: 4,
            items: [
              {
                id: "III.E",
                prompt: "Precizaţi numele a patru state care au devenit membre ale Uniunii Europene în anul 2004.",
                type: "open_text",
                points: 4,
                pointSteps: [0, 1, 2, 3, 4],
                baremText: "Se acordă 4p, câte 1p pentru fiecare stat corect precizat.",
                modelAnswer: "Polonia, Ungaria, Cehia, Slovacia (alte exemple corecte din valul 2004: Slovenia, Estonia, Letonia, Lituania, Cipru, Malta)."
              }
            ]
          }
        ]
      }
    }
  },

  // =========================================================================
  // 4. 2025 - Simulare națională - Simulare
  // =========================================================================
  {
    id: "2025-simulare",
    year: 2025,
    session: "Simulare națională",
    variant: "Simulare",
    pdfSubject: "assets/pdfs/E_d_geografie_2025_var_simulare_LRO.pdf",
    pdfBarem: "assets/pdfs/E_d_geografie_2025_bar_simulare_LRO.pdf",
    subjects: {
      I: {
        title: "SUBIECTUL I",
        maxPoints: 30,
        mapImage: "assets/images/2025-simulare/map_eu.png",
        mapCaption: "Harta de mai sus se referă la subiectul I A – E. Pe hartă sunt marcate oraşe-capitală cu numere de la 1 la 15 și state cu numere de la 16 la 25.",
        sections: [
          {
            letter: "A",
            instruction: "Precizaţi:",
            maxPoints: 4,
            items: [
              {
                id: "I.A.1",
                prompt: "1. numele statului marcat, pe hartă, cu numărul 22;",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Germania"],
                numericRange: null,
                unit: "",
                baremText: "22 – Germania (2p)"
              },
              {
                id: "I.A.2",
                prompt: "2. numele oraşului-capitală marcat, pe hartă, cu numărul 4.",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Atena"],
                numericRange: null,
                unit: "",
                baremText: "4 – Atena (2p)"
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
                prompt: "1. Orașul-capitală marcat, pe hartă, cu numărul 7 se numește ...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Varșovia", "Varsovia"],
                numericRange: null,
                unit: "",
                baremText: "7 – Varșovia (2p)"
              },
              {
                id: "I.B.2",
                prompt: "2. Statul marcat, pe hartă, cu numărul 23 se numește ...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Serbia"],
                numericRange: null,
                unit: "",
                baremText: "23 – Serbia (2p)"
              },
              {
                id: "I.B.3",
                prompt: "3. Orașul-capitală Helsinki este marcat, pe hartă, cu numărul ...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["2"],
                numericRange: [2, 2],
                unit: "",
                baremText: "2 (2p)"
              }
            ]
          },
          {
            letter: "C",
            instruction: "Scrieţi, pe foaia de examen, doar litera (a, b, c sau d) corespunzătoare răspunsului corect pentru fiecare dintre afirmaţiile de mai jos:",
            maxPoints: 10,
            items: [
              {
                id: "I.C.1",
                prompt: "1. Orașul-capitală marcat, pe hartă, cu numărul 6 este străbătut de fluviul:",
                type: "mcq",
                points: 2,
                options: { a: "Elba", b: "Nipru", c: "Vistula", d: "Volga" },
                correctOption: "b",
                baremText: "b (2p)"
              },
              {
                id: "I.C.2",
                prompt: "2. Orașul-capitală marcat, pe hartă, cu numărul 15 se numește:",
                type: "mcq",
                points: 2,
                options: { a: "Amsterdam", b: "Dublin", c: "Londra", d: "Luxembourg" },
                correctOption: "c",
                baremText: "c (2p)"
              },
              {
                id: "I.C.3",
                prompt: "3. Munții Pirinei se află la granița dintre statele ale căror orașe-capitală sunt marcate, pe hartă, cu numerele:",
                type: "mcq",
                points: 2,
                options: { a: "1 și 10", b: "5 și 10", c: "7 și 11", d: "9 și 14" },
                correctOption: "a",
                baremText: "a (2p)"
              },
              {
                id: "I.C.4",
                prompt: "4. Statul marcat, pe hartă, cu numărul 16 se numește:",
                type: "mcq",
                points: 2,
                options: { a: "Belarus", b: "Estonia", c: "Letonia", d: "Lituania" },
                correctOption: "d",
                baremText: "d (2p)"
              },
              {
                id: "I.C.5",
                prompt: "5. Lacul Balaton se află în statul al cărui oraș-capitală este marcat, pe hartă, cu numărul:",
                type: "mcq",
                points: 2,
                options: { a: "7", b: "9", c: "11", d: "14" },
                correctOption: "d",
                baremText: "d (2p)"
              }
            ]
          },
          {
            letter: "D",
            instruction: "Prezentați trei deosebiri între clima statului marcat, pe hartă, cu numărul 19 şi clima statului marcat, pe hartă, cu numărul 21.",
            notes: [
              "Nota 1: Deosebirile se pot referi la oricare dintre următoarele elemente de climă: factori genetici, tip de climă, temperaturi medii anuale/vara/iarna, amplitudine termică, precipitaţii medii anuale/vara/iarna, vânturi cu frecvenţă ridicată, alte aspecte climatice.",
              "Nota 2: Punctajul complet va fi acordat numai dacă deosebirile vor fi prezentate comparativ şi nu separat.",
              "Nota 3: Nu este necesară precizarea numelor statelor, se poate face referire la statele respective cu numerele cu care sunt marcate pe hartă."
            ],
            maxPoints: 6,
            items: [
              {
                id: "I.D",
                prompt: "Prezentați cele trei deosebiri comparative:",
                type: "open_text",
                points: 6,
                pointSteps: [0, 1, 2, 3, 4, 5, 6],
                baremText: "Se acordă câte 2p pentru fiecare deosebire corect prezentată între clima statului marcat, pe hartă, cu numărul 19 (Irlanda) şi clima statului marcat, pe hartă, cu numărul 21 (Republica Moldova). Pentru prezentarea separată a celor două state se acordă jumătate de punctaj. Pentru fiecare răspuns parţial corect/incomplet se acordă câte 1p.",
                modelAnswer: "1. Tipul de climă: statul 19 (Irlanda) are o climă temperat-oceanică, în timp ce statul 21 (Republica Moldova) are o climă temperat-continentală.\n2. Precipitațiile medii anuale: în statul 19 precipitațiile sunt bogate (peste 1.000 mm/an) și cad pe tot parcursul anului, pe când în statul 21 precipitațiile sunt mai reduse (400–600 mm/an) și prezintă perioade de secetă.\n3. Amplitudinea termică anuală: în statul 19 este redusă (circa 10°C, cu ierni blânde și veri răcoroase), în timp ce în statul 21 este mult mai mare (peste 20–25°C, cu ierni geroase și veri călduroase)."
              }
            ]
          },
          {
            letter: "E",
            instruction: "Răspundeți la cerințele de mai jos:",
            maxPoints: 4,
            items: [
              {
                id: "I.E.1",
                prompt: "1. Explicaţi prezenţa pe suprafeţe mari a pădurilor de conifere în statul marcat, pe hartă, cu numărul 25.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "Se acordă 2p pentru o explicație corectă (statul 25 – Suedia). Pentru răspuns parţial corect/incomplet se acordă 1p.",
                modelAnswer: "Suedia se desfășoară la latitudini nordice ridicate, unde predomină climatul temperat-rece și subpolar, cu ierni lungi și geroase, iar relieful și solurile acide (spodosoluri) favorizează dezvoltarea pădurilor de conifere (taigaua)."
              },
              {
                id: "I.E.2",
                prompt: "2. Precizați două resurse de subsol exploatate în statul al cărui oraș-capitală este marcat, pe hartă, cu numărul 8.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "Se acordă 2p, câte 1p fiecare resursă de subsol exploatată în Federația Rusă.",
                modelAnswer: "Petrol, gaze naturale (alte exemple: cărbuni, minereuri de fier, aur, diamante, nichel, cupru)."
              }
            ]
          }
        ]
      },
      II: {
        title: "SUBIECTUL al II-lea",
        maxPoints: 30,
        mapImage: "assets/images/2025-simulare/map_ro.png",
        mapCaption: "Harta de mai sus se referă la subiectul II A – E. Pe hartă sunt marcate oraşe cu numere de la 1 la 6, râuri cu numere de la 7 la 12 și unităţi de relief cu numere de la 13 la 20.",
        sections: [
          {
            letter: "A",
            instruction: "Precizaţi:",
            maxPoints: 4,
            items: [
              {
                id: "II.A.1",
                prompt: "1. numele oraşului marcat, pe hartă, cu numărul 1;",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Brăila", "Braila"],
                numericRange: null,
                unit: "",
                baremText: "1 – Brăila (2p)"
              },
              {
                id: "II.A.2",
                prompt: "2. numele râului marcat, pe hartă, cu numărul 9.",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Bistrița", "Bistrita"],
                numericRange: null,
                unit: "",
                baremText: "9 – Bistrița (2p)"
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
                prompt: "1. Râul marcat, pe hartă, cu numărul 7 se numește ...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Siret"],
                numericRange: null,
                unit: "",
                baremText: "7 – Siret (2p)"
              },
              {
                id: "II.B.2",
                prompt: "2. Orașul Târgu Jiu este marcat, pe hartă, cu numărul ...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["6"],
                numericRange: [6, 6],
                unit: "",
                baremText: "6 (2p)"
              },
              {
                id: "II.B.3",
                prompt: "3. Gaz metan se exploatează din subunitatea de relief marcată pe hartă, cu numărul ...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["20"],
                numericRange: [20, 20],
                unit: "",
                baremText: "20 (2p)"
              }
            ]
          },
          {
            letter: "C",
            instruction: "Scrieţi, pe foaia de examen, doar litera (a, b, c sau d) corespunzătoare răspunsului corect pentru fiecare dintre afirmaţiile de mai jos:",
            maxPoints: 10,
            items: [
              {
                id: "II.C.1",
                prompt: "1. Orașul marcat, pe hartă, cu numărul 2 este străbătut de râul:",
                type: "mcq",
                points: 2,
                options: { a: "Argeș", b: "Buzău", c: "Dâmbovița", d: "Ialomița" },
                correctOption: "c",
                baremText: "c (2p)"
              },
              {
                id: "II.C.2",
                prompt: "2. Relief vulcanic există în subunitatea de relief marcată, pe hartă, cu numărul:",
                type: "mcq",
                points: 2,
                options: { a: "13", b: "15", c: "16", d: "17" },
                correctOption: "b",
                baremText: "b (2p)"
              },
              {
                id: "II.C.3",
                prompt: "3. Cerealele se cultivă pe suprafețe întinse în unitatea de relief marcată, pe hartă, cu numărul:",
                type: "mcq",
                points: 2,
                options: { a: "13", b: "15", c: "16", d: "19" },
                correctOption: "c",
                baremText: "c (2p)"
              },
              {
                id: "II.C.4",
                prompt: "4. Brațul Dunării marcat, pe hartă, cu numărul 10 se numește:",
                type: "mcq",
                points: 2,
                options: { a: "Borcea", b: "Chilia", c: "Sfântu Gheorghe", d: "Sulina" },
                correctOption: "b",
                baremText: "b (2p)"
              },
              {
                id: "II.C.5",
                prompt: "5. Orașul marcat, pe hartă, cu numărul 5 se numește:",
                type: "mcq",
                points: 2,
                options: { a: "Alba Iulia", b: "Bistrița", c: "Cluj-Napoca", d: "Zalău" },
                correctOption: "c",
                baremText: "c (2p)"
              }
            ]
          },
          {
            letter: "D",
            instruction: "Prezentați trei deosebiri între relieful unităţii marcate, pe hartă, cu numărul 18 şi relieful unităţii marcate, pe hartă, cu numărul 19.",
            notes: [
              "Nota 1: Deosebirile se pot referi la oricare dintre următoarele aspecte ale reliefului: mod de formare, categorii/tipuri de roci pe care s-a format relieful, altitudini, gradul de fragmentare, trepte de relief, tipuri genetice de relief, orientarea culmilor şi a văilor principale, dispunerea depresiunilor, alte aspecte specifice ale reliefului.",
              "Nota 2: Punctajul complet va fi acordat numai dacă cele trei deosebiri vor fi prezentate comparativ şi nu separat.",
              "Nota 3: Nu este necesară precizarea numelor unităților de relief, se poate face referire la unităţile de relief respective cu numerele cu care sunt marcate pe hartă."
            ],
            maxPoints: 6,
            items: [
              {
                id: "II.D",
                prompt: "Prezentați cele trei deosebiri comparative:",
                type: "open_text",
                points: 6,
                pointSteps: [0, 1, 2, 3, 4, 5, 6],
                baremText: "Se acordă câte 2p pentru fiecare deosebire corect prezentată între relieful unităţii marcate, pe hartă, cu numărul 18 (Podișul Bârladului) şi relieful unităţii marcate, pe hartă, cu numărul 19 (Carpații Curburii/Grupa Sudică a Carpaților Orientali). Pentru tratarea separată a celor două unităţi de relief se acordă jumătate din punctaj. Pentru fiecare răspuns parţial corect/incomplet se acordă câte 1p.",
                modelAnswer: "1. Altitudinile: în unitatea 18 (Podișul Bârladului) altitudinile sunt mult mai reduse (maxim 564 m în Dealul Doroșanu), pe când în unitatea 19 (Carpații Curburii) altitudinile sunt mult mai mari, ajungând la 1.954 m (Vf. Ciucaș).\n2. Modul de formare: unitatea 18 s-a format prin sedimentare, în timp ce unitatea 19 s-a format prin încrețirea scoarței terestre în orogeneza alpină.\n3. Orientarea culmilor și tipurile de roci: în unitatea 18 predomină stratele sedimentare slab înclinate spre sud-est (nisipuri, argile, gresii, calcare), cu relief structural de cueste, în timp ce unitatea 19 este alcătuită din roci cutate de tip fliș și prezintă culmi orientate pe direcție est-vest/curbată și depresiuni intramontane întinse."
              }
            ]
          },
          {
            letter: "E",
            instruction: "Răspundeți la cerințele de mai jos:",
            maxPoints: 4,
            items: [
              {
                id: "II.E.1",
                prompt: "1. Prezentați o cauză a lipsei amenajărilor hidroenergetice în unitatea de relief marcată, pe hartă, cu numărul 17.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "Se acordă 2p pentru o cauză corect prezentată (unitatea 17 – Podișul Dobrogei). Pentru răspuns parţial corect/incomplet se acordă 1p.",
                modelAnswer: "În Podișul Dobrogei, climatul secetos (cu precipitații reduse, sub 400–450 mm/an) și relieful de podiș cu altitudini reduse determină o rețea hidrografică slab dezvoltată, cu râuri scurte, debite foarte mici (uneori seacă vara) și pante reduse, ceea ce nu permite construirea de hidrocentrale."
              },
              {
                id: "II.E.2",
                prompt: "2. Precizați numele a două orașe-reședință de județ străbătute de râul marcat, pe hartă, cu numărul 12.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "Se acordă 2p, câte 1p pentru fiecare oraș-reședință de județ străbătut de râul Olt.",
                modelAnswer: "Miercurea Ciuc, Sfântu Gheorghe (alte exemple corecte: Râmnicu Vâlcea, Slatina)."
              }
            ]
          }
        ]
      },
      III: {
        title: "SUBIECTUL al III-lea",
        maxPoints: 30,
        chartImage: "assets/images/2025-simulare/chart.png",
        chartCaption: "Reprezentarea grafică de mai jos se referă la subiectul III A-B și prezintă temperatura și precipitațiile medii lunare de la stația meteorologică din orașul Malaga, din sudul Spaniei. Sursa: Global Historical Climatology Network",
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
                  { label: "Valoarea (°C)", points: 1, numericRange: [29, 31] },
                  { label: "Luna", points: 1, acceptedAnswers: ["august", "VIII", "8"] }
                ],
                baremText: "se acceptă orice valoare cuprinsă între 29°C și 31°C – 1p; august / VIII – 1p"
              },
              {
                id: "III.A.2",
                prompt: "2. valoarea maximă a cantității de precipitații medii lunare, precum și luna în care se înregistrează.",
                type: "multi_short_text",
                points: 2,
                fields: [
                  { label: "Valoarea (mm)", points: 1, numericRange: [90, 92] },
                  { label: "Luna", points: 1, acceptedAnswers: ["noiembrie", "XI", "11"] }
                ],
                baremText: "se acceptă orice valoare cuprinsă între 90 mm și 92 mm – 1p; noiembrie / XI – 1p"
              }
            ]
          },
          {
            letter: "B",
            instruction: "Răspundeți la cerințele de mai jos:",
            maxPoints: 6,
            items: [
              {
                id: "III.B.1",
                prompt: "1. Calculați amplitudinea termică medie anuală.",
                type: "short_text",
                points: 2,
                acceptedAnswers: [],
                numericRange: [13, 15],
                unit: "°C",
                baremText: "se acceptă orice valoare cuprinsă între 13°C și 15°C – 2p"
              },
              {
                id: "III.B.2",
                prompt: "2. Calculați diferența dintre cantitatea medie de precipitații din luna noiembrie și cantitatea medie de precipitații din luna iulie.",
                type: "short_text",
                points: 2,
                acceptedAnswers: [],
                numericRange: [87, 92],
                unit: "mm",
                baremText: "se acceptă orice valoare cuprinsă între 87 mm și 92 mm – 2p"
              },
              {
                id: "III.B.3",
                prompt: "3. Precizați tipul de climă în care se află orașul Malaga.",
                type: "short_text",
                points: 2,
                acceptedAnswers: [
                  "climă mediteraneeană",
                  "clima mediteraneeana",
                  "mediteraneeană",
                  "mediteraneeana",
                  "climă subtropicală",
                  "clima subtropicala",
                  "subtropicală",
                  "subtropicala"
                ],
                numericRange: null,
                unit: "",
                baremText: "climă mediteraneeană – 2p"
              }
            ]
          },
          {
            letter: "C",
            instruction: "Pentru Bulgaria, precizaţi:",
            maxPoints: 10,
            items: [
              {
                id: "III.C.1",
                prompt: "1. numele două state vecine;",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "2 state vecine – 2p (câte 1p pentru fiecare)",
                modelAnswer: "România, Grecia (alte exemple: Serbia, Macedonia de Nord, Turcia)."
              },
              {
                id: "III.C.2",
                prompt: "2. numele a două unități de relief;",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "2 unități de relief – 2p (câte 1p pentru fiecare)",
                modelAnswer: "Munții Balcani (Stara Planina), Munții Rodopi (alte exemple: Munții Rila, Munții Pirin, Podișul Prebalcanic, Câmpia Traciei)."
              },
              {
                id: "III.C.3",
                prompt: "3. numele a două râuri;",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "2 râuri – 2p (câte 1p pentru fiecare)",
                modelAnswer: "Dunărea, Marița (alte exemple: Iskăr, Struma, Iantra)."
              },
              {
                id: "III.C.4",
                prompt: "4. numele a trei orașe;",
                type: "open_text",
                points: 3,
                pointSteps: [0, 1, 2, 3],
                baremText: "3 orașe – 3p (câte 1p pentru fiecare)",
                modelAnswer: "Sofia, Plovdiv, Varna (alte exemple: Burgas, Ruse, Stara Zagora, Plevna)."
              },
              {
                id: "III.C.5",
                prompt: "5. o cultură agricolă specifică.",
                type: "open_text",
                points: 1,
                pointSteps: [0, 1],
                baremText: "o cultură agricolă specifică – 1p",
                modelAnswer: "Trandafiri pentru ulei (alte exemple: tutun, viță de vie, floarea-soarelui, grâu, porumb, legume)."
              }
            ]
          },
          {
            letter: "D",
            instruction: "Tabelul de mai jos prezintă structura populaţiei României pe grupe de vârstă, exprimată în procente (%), conform recensămintelor din anii 1992 şi 2021. Sursa datelor: https://www.recensamantromania.ro/",
            table: {
              headers: ["Anul", "0 - 14 ani", "15 - 64 ani", "65 şi peste 65 ani"],
              rows: [
                ["1992", "22,8%", "66,3%", "10,9%"],
                ["2021", "16,1%", "64,3%", "19,6%"]
              ]
            },
            maxPoints: 6,
            items: [
              {
                id: "III.D.1",
                prompt: "1. Calculaţi cu cât a crescut ponderea (%) populaţiei vârstnice (65 şi peste 65 ani) în anul 2021 faţă de anul 1992.",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["8,7%", "8,7", "8.7%", "8.7"],
                numericRange: [8.69, 8.71],
                unit: "%",
                baremText: "8,7% – 2p"
              },
              {
                id: "III.D.2",
                prompt: "2. Calculaţi cu cât a scăzut ponderea (%) populaţiei tinere (0 – 14 ani) în anul 2021 faţă de anul 1992.",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["6,7%", "6,7", "6.7%", "6.7"],
                numericRange: [6.69, 6.71],
                unit: "%",
                baremText: "6,7% – 2p"
              },
              {
                id: "III.D.3",
                prompt: "3. Prezentaţi o consecinţă a evoluţiei structurii populaţiei pe grupe de vârstă în România, în perioada 1992 – 2021.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "Se acordă 2p pentru o consecință corect prezentată. Pentru răspuns parţial corect/incomplet se acordă 1p.",
                modelAnswer: "Accentuarea procesului de îmbătrânire demografică a determinat creșterea presiunii asupra sistemelor de pensii și de sănătate, precum și reducerea progresivă a populației active (deficit de forță de muncă)."
              }
            ]
          },
          {
            letter: "E",
            instruction: "Răspundeți la cerințele de mai jos:",
            maxPoints: 4,
            items: [
              {
                id: "III.E.1",
                prompt: "1. Prezentați un factor natural care favorizează cultivarea viței de vie pe suprafețe extinse în Subcarpații Curburii.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "Se acordă 2p pentru un factor natural corect prezentat. Pentru răspuns parţial corect/incomplet se acordă 1p.",
                modelAnswer: "Prezența dealurilor cu versanți cu expunere sudică și sud-estică (însoriți) și influențele climatice de tip foehn (care determină veri calde și toamne lungi și însorite), favorizează coacerea strugurilor pe suprafețe extinse (ex. podgoriile Odobești, Panciu, Cotești, Dealu Mare)."
              },
              {
                id: "III.E.2",
                prompt: "2. Precizați numele a două orașe-port la Marea Neagră.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "Se acordă 2p, câte 1p pentru fiecare oraș-port la Marea Neagră. Se acceptă atât orașe-port din România, cât și din celelalte țări riverane.",
                modelAnswer: "Constanța, Mangalia (alte exemple: Midia/Năvodari, Sulina, Varna, Burgas, Odesa, Novorossiisk, Batumi, Trabzon, Samsun)."
              }
            ]
          }
        ]
      }
    }
  },

  // =========================================================================
  // 5. 2025 - Model oficial - Model
  // =========================================================================
  {
    id: "2025-model",
    year: 2025,
    session: "Model oficial",
    variant: "Model",
    pdfSubject: "assets/pdfs/E_d_geografie_2025_var_model.pdf",
    pdfBarem: "assets/pdfs/E_d_geografie_2025_bar_model.pdf",
    subjects: {
      I: {
        title: "SUBIECTUL I",
        maxPoints: 30,
        mapImage: "assets/images/2025-model/map_eu.png",
        mapCaption: "Harta de mai sus se referă la subiectul I A – E. Pe hartă sunt marcate oraşe-capitală cu numere de la 1 la 15 și state cu numere de la 16 la 25.",
        sections: [
          {
            letter: "A",
            instruction: "Precizaţi:",
            maxPoints: 4,
            items: [
              {
                id: "I.A.1",
                prompt: "1. numele statului marcat, pe hartă, cu numărul 25;",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Suedia"],
                numericRange: null,
                unit: "",
                baremText: "25 – Suedia (2p)"
              },
              {
                id: "I.A.2",
                prompt: "2. numele oraşului-capitală marcat, pe hartă, cu numărul 14.",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Kiev", "Kyiv"],
                numericRange: null,
                unit: "",
                baremText: "14 – Kiev (2p)"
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
                prompt: "1. Orașul-capitală marcat, pe hartă, cu numărul 11 se numește ...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Londra"],
                numericRange: null,
                unit: "",
                baremText: "11 – Londra (2p)"
              },
              {
                id: "I.B.2",
                prompt: "2. Statul marcat, pe hartă, cu numărul 17 se numește ...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Elveția", "Elvetia"],
                numericRange: null,
                unit: "",
                baremText: "17 – Elveția (2p)"
              },
              {
                id: "I.B.3",
                prompt: "3. Munții Ural se află în statul al cărui oraș-capitală este marcat, pe hartă, cu numărul ...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["15"],
                numericRange: [15, 15],
                unit: "",
                baremText: "15 (2p)"
              }
            ]
          },
          {
            letter: "C",
            instruction: "Scrieţi, pe foaia de examen, doar litera corespunzătoare răspunsului corect pentru fiecare dintre afirmaţiile de mai jos:",
            maxPoints: 10,
            items: [
              {
                id: "I.C.1",
                prompt: "1. Orașul-capitală Vilnius este marcat, pe hartă, cu numărul:",
                type: "mcq",
                points: 2,
                options: { a: "5", b: "7", c: "12", d: "13" },
                correctOption: "c",
                baremText: "c (2p)"
              },
              {
                id: "I.C.2",
                prompt: "2. Râul Tibru străbate orașul-capitală marcat, pe hartă, cu numărul:",
                type: "mcq",
                points: 2,
                options: { a: "4", b: "7", c: "8", d: "9" },
                correctOption: "d",
                baremText: "d (2p)"
              },
              {
                id: "I.C.3",
                prompt: "3. Orașul-capitală marcat, pe hartă, cu numărul 1 se numește:",
                type: "mcq",
                points: 2,
                options: { a: "Atena", b: "Budapesta", c: "Skopje", d: "Sofia" },
                correctOption: "d",
                baremText: "d (2p)"
              },
              {
                id: "I.C.4",
                prompt: "4. Câmpia Andaluziei se află pe teritoriul statului al cărui oraș-capitală este marcat, pe hartă, cu numărul:",
                type: "mcq",
                points: 2,
                options: { a: "2", b: "3", c: "6", d: "10" },
                correctOption: "a",
                baremText: "a (2p)"
              },
              {
                id: "I.C.5",
                prompt: "5. Statul marcat, pe hartă, cu numărul 18 se numește:",
                type: "mcq",
                points: 2,
                options: { a: "Andorra", b: "Liechtenstein", c: "Monaco", d: "San Marino" },
                correctOption: "a",
                baremText: "a (2p)"
              }
            ]
          },
          {
            letter: "D",
            instruction: "Prezentați trei deosebiri între clima statului marcat, pe hartă, cu numărul 16 şi clima statului marcat, pe hartă, cu numărul 20.",
            notes: [
              "Nota 1: Deosebirile se pot referi la oricare dintre următoarele elemente de climă: factori genetici, tip de climă, temperaturi medii anuale/vara/iarna, amplitudine termică, precipitaţii medii anuale/vara/iarna, vânturi cu frecvenţă ridicată, alte aspecte climatice.",
              "Nota 2: Punctajul complet va fi acordat numai dacă deosebirile vor fi prezentate comparativ şi nu separat.",
              "Nota 3: Nu este necesară precizarea numelor statelor. Se poate face referire la statele respective cu numerele cu care sunt marcate pe hartă."
            ],
            maxPoints: 6,
            items: [
              {
                id: "I.D",
                prompt: "Prezentați cele trei deosebiri comparative:",
                type: "open_text",
                points: 6,
                pointSteps: [0, 1, 2, 3, 4, 5, 6],
                baremText: "Se acordă câte 2p pentru fiecare deosebire corect prezentată între clima statului marcat, pe hartă, cu numărul 16 (Republica Moldova) şi clima statului marcat, pe hartă, cu numărul 20 (Belgia). Pentru prezentarea separată a celor două state se acordă jumătate de punctaj. Pentru fiecare răspuns parţial corect/incomplet se acordă câte 1p.",
                modelAnswer: "1. Tipul de climă: statul 16 (Republica Moldova) are o climă temperat-continentală, pe când statul 20 (Belgia) are o climă temperat-oceanică.\n2. Precipitațiile medii anuale: în statul 16 sunt mai reduse (400–600 mm/an), cu veri adesea secetoase, în timp ce în statul 20 precipitațiile sunt mai bogate (800–1.000 mm/an) și repartizate uniform pe tot parcursul anului.\n3. Amplitudinea termică anuală: în statul 16 este mai mare (peste 20–25°C, cu ierni reci și veri calde), comparativ cu statul 20 unde amplitudinea termică anuală este mai redusă (circa 12–15°C, cu ierni blânde și veri răcoroase)."
              }
            ]
          },
          {
            letter: "E",
            instruction: "Răspundeți la cerințele de mai jos:",
            maxPoints: 4,
            items: [
              {
                id: "I.E.1",
                prompt: "1. Explicați lipsa pădurilor din statul marcat, pe hartă, cu numărul 19.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "Se acordă 2p pentru o explicație corectă (statul 19 – Islanda). Pentru răspuns parţial corect/incomplet se acordă 1p.",
                modelAnswer: "În Islanda, climatul subpolar cu temperaturi scăzute, vânturi puternice și perioade scurte de vegetație, împreună cu relieful vulcanic, solurile subțiri și extinderea ghețarilor (precum și defrișările istorice), împiedică dezvoltarea pădurilor, predominând vegetația de tundră."
              },
              {
                id: "I.E.2",
                prompt: "2. Precizați numele a două unități de relief din statul marcat, pe hartă, cu numărul 24.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "Se acordă câte 1p pentru fiecare unitate de relief corect precizată din Serbia.",
                modelAnswer: "Câmpia Panonică (Voivodina), Munții Alpii Dinarici (alte exemple: Munții Carpați / Carpații Sârbești, Munții Balcani)."
              }
            ]
          }
        ]
      },
      II: {
        title: "SUBIECTUL al II-lea",
        maxPoints: 30,
        mapImage: "assets/images/2025-model/map_ro.png",
        mapCaption: "Harta de mai sus se referă la subiectul II A – E. Pe hartă sunt marcate oraşe cu numere de la 1 la 6, râuri cu numere de la 7 la 12 și unităţi de relief cu numere de la 13 la 20.",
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
                acceptedAnswers: ["Reșița", "Resita"],
                numericRange: null,
                unit: "",
                baremText: "2 – Reșița (2p)"
              },
              {
                id: "II.A.2",
                prompt: "2. numele râului marcat, pe hartă, cu numărul 10.",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Bârlad", "Barlad"],
                numericRange: null,
                unit: "",
                baremText: "10 – Bârlad (2p)"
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
                acceptedAnswers: ["Jiu"],
                numericRange: null,
                unit: "",
                baremText: "8 – Jiu (2p)"
              },
              {
                id: "II.B.2",
                prompt: "2. Orașul marcat, pe hartă, cu numărul 5 se numește ...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Bacău", "Bacau"],
                numericRange: null,
                unit: "",
                baremText: "5 – Bacău (2p)"
              },
              {
                id: "II.B.3",
                prompt: "3. Canalul Dunăre-Marea Neagră este marcat, pe hartă, cu numărul ...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["9"],
                numericRange: [9, 9],
                unit: "",
                baremText: "9 (2p)"
              }
            ]
          },
          {
            letter: "C",
            instruction: "Scrieţi, pe foaia de examen, doar litera corespunzătoare răspunsului corect pentru fiecare dintre afirmaţiile de mai jos:",
            maxPoints: 10,
            items: [
              {
                id: "II.C.1",
                prompt: "1. Orașul marcat, pe hartă, cu numărul 3 este străbătut de râul:",
                type: "mcq",
                points: 2,
                options: { a: "Barcău", b: "Crișul Alb", c: "Crișul Negru", d: "Crișul Repede" },
                correctOption: "d",
                baremText: "d (2p)"
              },
              {
                id: "II.C.2",
                prompt: "2. Zăcăminte de petrol există în unitatea de relief marcată, pe hartă, cu numărul:",
                type: "mcq",
                points: 2,
                options: { a: "15", b: "18", c: "19", d: "20" },
                correctOption: "b",
                baremText: "b (2p)"
              },
              {
                id: "II.C.3",
                prompt: "3. Influențe climatice oceanice pătrund în unitatea de relief marcată, pe hartă, cu numărul:",
                type: "mcq",
                points: 2,
                options: { a: "17", b: "18", c: "19", d: "20" },
                correctOption: "c",
                baremText: "c (2p)"
              },
              {
                id: "II.C.4",
                prompt: "4. Râul marcat, pe hartă, cu numărul 7 se numește:",
                type: "mcq",
                points: 2,
                options: { a: "Mureș", b: "Someșul Mic", c: "Someș", d: "Tisa" },
                correctOption: "c",
                baremText: "c (2p)"
              },
              {
                id: "II.C.5",
                prompt: "5. Orașul marcat, pe hartă, cu numărul 1 se numește:",
                type: "mcq",
                points: 2,
                options: { a: "Pitești", b: "Ploiești", c: "Râmnicu Vâlcea", d: "Târgoviște" },
                correctOption: "d",
                baremText: "d (2p)"
              }
            ]
          },
          {
            letter: "D",
            instruction: "Prezentați trei deosebiri între relieful unităţii marcate, pe hartă, cu numărul 14 şi relieful unităţii marcate, pe hartă, cu numărul 16.",
            notes: [
              "Nota 1: Deosebirile se pot referi la oricare dintre următoarele aspecte ale reliefului: mod de formare, categorii/tipuri de roci pe care s-a format relieful, altitudini, gradul de fragmentare, trepte de relief, tipuri genetice de relief, orientarea culmilor şi a văilor principale, dispunerea depresiunilor, alte aspecte specifice ale reliefului.",
              "Nota 2: Punctajul complet va fi acordat numai dacă cele trei deosebiri vor fi prezentate comparativ şi nu separat.",
              "Nota 3: Nu este necesară precizarea numelor unităților de relief. Se poate face referire la unităţile de relief respective cu numerele cu care sunt marcate pe hartă."
            ],
            maxPoints: 6,
            items: [
              {
                id: "II.D",
                prompt: "Prezentați cele trei deosebiri comparative:",
                type: "open_text",
                points: 6,
                pointSteps: [0, 1, 2, 3, 4, 5, 6],
                baremText: "Se acordă câte 2p pentru fiecare deosebire corect prezentată între relieful unităţii marcate, pe hartă, cu numărul 14 (Câmpia Moldovei/Jijiei) şi relieful unităţii marcate, pe hartă, cu numărul 16 (Grupa Centrală a Carpaților Orientali/Carpații Moldo-Transilvani). Pentru tratarea separată a celor două unităţi de relief se acordă jumătate din punctaj. Pentru fiecare răspuns parţial corect/incomplet se acordă câte 1p.",
                modelAnswer: "1. Altitudinile: în unitatea 14 (Câmpia Moldovei) altitudinile sunt mult mai reduse (150–265 m), în timp ce în unitatea 16 (Grupa Centrală a Carpaților Orientali) altitudinile sunt mult mai mari, ajungând la 2.100 m (Vf. Pietrosu Călimani).\n2. Modul de formare: unitatea 14 s-a format prin sedimentare, pe când unitatea 16 s-a format prin încrețirea scoarței terestre și erupții vulcanice.\n3. Alcătuirea petrografică: unitatea 14 este alcătuită din roci sedimentare (argile, marne, nisipuri), în timp ce unitatea 16 este alcătuită din trei fâșii paralele de roci (roci vulcanice în vest, șisturi cristaline în centru și fliș în est)."
              }
            ]
          },
          {
            letter: "E",
            instruction: "Răspundeți la cerințele de mai jos:",
            maxPoints: 4,
            items: [
              {
                id: "II.E.1",
                prompt: "1. Explicați faptul că în orașul marcat, pe hartă, cu numărul 6 s-a construit un combinat siderurgic.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "Se acordă 2p pentru o explicație corectă (orașul 6 – Galați). Pentru răspuns parţial corect/incomplet se acordă 1p.",
                modelAnswer: "Orașul Galați este un important port fluvio-maritim pe Dunăre (Dunărea maritimă), ceea ce a permis aprovizionarea facilă și ieftină cu materii prime din import (minereu de fier și cărbune cocsificabil) pe calea apei, dispunând totodată de apă industrială din belșug și forță de muncă."
              },
              {
                id: "II.E.2",
                prompt: "2. Prezentați un factor natural care favorizează dezvoltarea arealelor viticole extinse în subunitatea de relief marcată, pe hartă, cu numărul 17.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "Se acordă 2p pentru prezentarea unui factor natural care favorizează dezvoltarea arealelor viticole extinse în Subcarpații Curburii. Pentru răspuns parţial corect/incomplet se acordă 1p.",
                modelAnswer: "Relieful deluros cu versanți expuși spre sud și sud-est (însoriți) și climatul blând cu influențe de foehn, veri calde și toamne lungi și însorite, creează condiții optime pentru dezvoltarea podgoriilor renumite din Subcarpații Curburii (Odobești, Panciu, Cotești, Dealu Mare)."
              }
            ]
          }
        ]
      },
      III: {
        title: "SUBIECTUL al III-lea",
        maxPoints: 30,
        chartImage: "assets/images/2025-model/chart.png",
        chartCaption: "Reprezentarea grafică de mai jos se referă la subiectul III A-B și prezintă numǎrul de locuitori ai României în funcţie de mediul de rezidenţǎ, la ultimele 5 recensǎminte. Sursa: Institutul Naţional de Statisticǎ (www.recensamantromania.ro)",
        sections: [
          {
            letter: "A",
            instruction: "Precizați:",
            maxPoints: 4,
            items: [
              {
                id: "III.A.1",
                prompt: "1. anul în care s-a înregistrat cel mai mare numǎr de locuitori din mediul rural, precum şi valoarea înregistratǎ;",
                type: "multi_short_text",
                points: 2,
                fields: [
                  { label: "Anul", points: 1, acceptedAnswers: ["1977"] },
                  { label: "Valoarea (loc.)", points: 1, numericRange: [12000000, 12250000] }
                ],
                baremText: "1977 – 1p; se acceptă orice valoare cuprinsă între 12.000.000 și 12.250.000 loc. – 1p"
              },
              {
                id: "III.A.2",
                prompt: "2. anul în care s-a înregistrat cel mai mare numǎr de locuitori din mediul urban, precum şi valoarea înregistratǎ.",
                type: "multi_short_text",
                points: 2,
                fields: [
                  { label: "Anul", points: 1, acceptedAnswers: ["1992"] },
                  { label: "Valoarea (loc.)", points: 1, numericRange: [12300000, 12500000] }
                ],
                baremText: "1992 – 1p; se acceptă orice valoare cuprinsă între 12.300.000 și 12.500.000 loc. – 1p"
              }
            ]
          },
          {
            letter: "B",
            instruction: "Răspundeți la cerințele de mai jos:",
            maxPoints: 6,
            items: [
              {
                id: "III.B.1",
                prompt: "1. Precizați anul în care s-a înregistrat cel mai mare numǎr total de locuitori.",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["1992"],
                numericRange: [1992, 1992],
                unit: "",
                baremText: "1992 – 2p"
              },
              {
                id: "III.B.2",
                prompt: "2. Calculați care a fost cel mai mare numǎr total de locuitori.",
                type: "short_text",
                points: 2,
                acceptedAnswers: [],
                numericRange: [22600000, 23000000],
                unit: "loc.",
                baremText: "se acceptă orice valoare cuprinsă între 22.600.000 și 23.000.000 loc. – 2p"
              },
              {
                id: "III.B.3",
                prompt: "3. Calculați numărul total de locuitori în anul 2021.",
                type: "short_text",
                points: 2,
                acceptedAnswers: [],
                numericRange: [18900000, 19200000],
                unit: "loc.",
                baremText: "se acceptă orice valoare cuprinsă între 18.900.000 și 19.200.000 loc. – 2p"
              }
            ]
          },
          {
            letter: "C",
            instruction: "Pentru Portugalia, precizaţi numele:",
            maxPoints: 10,
            items: [
              {
                id: "III.C.1",
                prompt: "1. unui stat vecin;",
                type: "short_text",
                points: 1,
                acceptedAnswers: ["Spania"],
                numericRange: null,
                unit: "",
                baremText: "un stat vecin – 1p (Spania)"
              },
              {
                id: "III.C.2",
                prompt: "2. unității acvatice la care are ieșire;",
                type: "short_text",
                points: 1,
                acceptedAnswers: ["Oceanul Atlantic", "Atlantic"],
                numericRange: null,
                unit: "",
                baremText: "Oceanul Atlantic – 1p"
              },
              {
                id: "III.C.3",
                prompt: "3. unui arhipelag care îi aparține;",
                type: "short_text",
                points: 1,
                acceptedAnswers: ["Azore", "Insulele Azore", "Arhipelagul Azore", "Madeira", "Insulele Madeira", "Arhipelagul Madeira"],
                numericRange: null,
                unit: "",
                baremText: "un arhipelag care îi aparține – 1p (ex. Azore, Madeira)"
              },
              {
                id: "III.C.4",
                prompt: "4. a două unități de relief;",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "2 unități de relief – 2p (câte 1p pentru fiecare)",
                modelAnswer: "Munții Serra da Estrela, Câmpia Portugaliei / Câmpia litorală (alte exemple: Podișul Alentejo, Podișul Meseta Spaniolă – marginea vestică)."
              },
              {
                id: "III.C.5",
                prompt: "5. a două ape curgătoare;",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "2 ape curgătoare – 2p (câte 1p pentru fiecare)",
                modelAnswer: "Tajo (Tejo), Duero (Douro) (alte exemple: Guadiana, Minho, Mondego)."
              },
              {
                id: "III.C.6",
                prompt: "6. a trei orașe.",
                type: "open_text",
                points: 3,
                pointSteps: [0, 1, 2, 3],
                baremText: "3 orașe – 3p (câte 1p pentru fiecare)",
                modelAnswer: "Lisabona, Porto, Coimbra (alte exemple: Braga, Setubal, Faro, Funchal, Evora)."
              }
            ]
          },
          {
            letter: "D",
            instruction: "Tabelul de mai jos prezintă cantitatea totală de mărfuri transportate în România pe căi ferate și căi rutiere, în anii 1990 și 2021. Sursa: Institutul Național de Statistică (*Valorile au fost rotunjite.)",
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
                prompt: "1. Calculaţi cu cât a scăzut cantitatea de mărfuri transportate pe căile feroviare în anul 2021 față de anul 1990.",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["162 milioane tone", "162 mil. tone", "162"],
                numericRange: [161.9, 162.1],
                unit: "milioane tone",
                baremText: "162 milioane tone – 2p"
              },
              {
                id: "III.D.2",
                prompt: "2. Calculaţi cu cât a fost mai mare cantitatea de mărfuri transportate pe căi rutiere decât cea transportată pe căi feroviare în anul 1990.",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["1.715 milioane tone", "1715 milioane tone", "1.715", "1715", "1.715.000 milioane tone"],
                numericRange: [1714.9, 1715.1],
                unit: "milioane tone",
                baremText: "1.715 milioane tone – 2p (în baremul oficial apare eroarea de tipar 1.715.000 milioane tone)"
              },
              {
                id: "III.D.3",
                prompt: "3. Explicați faptul că transporturile rutiere sunt mult mai utilizate pentru transportul mărfurilor în comparație cu transporturile feroviare.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "Se acordă 2p pentru o explicație corectă. Pentru răspuns parţial corect/incomplet se acordă 1p.",
                modelAnswer: "Transportul rutier oferă o flexibilitate mult mai mare, permițând livrarea mărfurilor direct „din poartă în poartă”, accesul în localități lipsite de cale ferată, precum și o viteză comercială mai bună față de infrastructura feroviară adesea degradată."
              }
            ]
          },
          {
            letter: "E",
            instruction: "Răspundeți la cerințele de mai jos:",
            maxPoints: 4,
            items: [
              {
                id: "III.E.1",
                prompt: "1. Prezentați un avantaj și un dezavantaj al utilizării energiei eoliene.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "Se acordă 1p pentru un avantaj și 1p pentru un dezavantaj al utilizării energiei eoliene.",
                modelAnswer: "Avantaj: este o sursă de energie regenerabilă și nepoluantă (nu emite gaze cu efect de seră). Dezavantaj: producția de energie este inconstantă, depinzând de viteza și variabilitatea vântului (alte dezavantaje: poluare fonică, impact vizual, pericol pentru păsări)."
              },
              {
                id: "III.E.2",
                prompt: "2. Explicați faptul că, în zona litorală, amplitudinea termică anuală are valori mai reduse decât în restul Podișului Dobrogei.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "Se acordă 2p pentru o explicație corectă. Pentru răspuns parţial corect/incomplet se acordă 1p.",
                modelAnswer: "Marea Neagră acționează ca un regulator termic (datorită inerției termice a apei): vara se încălzește mai lent și răcorește aerul din zona litorală, iar iarna cedează treptat căldura acumulată, moderând temperaturile scăzute; astfel, diferența dintre temperaturile verii și ale iernii (amplitudinea termică) este mai mică decât în interiorul Podișului Dobrogei."
              }
            ]
          }
        ]
      }
    }
  }
);
