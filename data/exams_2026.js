window.BAC_EXAMS = window.BAC_EXAMS || [];
window.BAC_EXAMS.push(
  // =========================================================================
  // 1. 2026 - Varianta 3 (Sesiunea de vară)
  // =========================================================================
  {
    id: "2026-var-03",
    year: 2026,
    session: "Sesiunea de vară",
    variant: "Varianta 3",
    pdfSubject: "assets/pdfs/E_d_geografie_2026_var_03_LRO.pdf",
    pdfBarem: "assets/pdfs/E_d_geografie_2026_bar_03_LRO.pdf",
    subjects: {
      I: {
        title: "SUBIECTUL I",
        maxPoints: 30,
        mapImage: "assets/images/2026-var-03/map_eu.png",
        mapCaption: "Harta de mai sus se referă la subiectul I A – D. Pe hartă sunt marcate oraşe-capitală cu numere de la 1 la 15 și state cu numere de la 16 la 25.",
        sections: [
          {
            letter: "A",
            instruction: "Precizaţi:",
            maxPoints: 4,
            items: [
              {
                id: "I.A.1",
                prompt: "1. numele statului marcat, pe hartă, cu numărul 18;",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Finlanda"],
                numericRange: null,
                unit: "",
                baremText: "18 – Finlanda (2p)"
              },
              {
                id: "I.A.2",
                prompt: "2. numele oraşului-capitală marcat, pe hartă, cu numărul 11.",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Sofia"],
                numericRange: null,
                unit: "",
                baremText: "11 – Sofia (2p)"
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
                prompt: "1. Orașul-capitală marcat, pe hartă, cu numărul 6 se numește ...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Lisabona"],
                numericRange: null,
                unit: "",
                baremText: "6 – Lisabona (2p)"
              },
              {
                id: "I.B.2",
                prompt: "2. Statul marcat, pe hartă, cu numărul 24 se numește ...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Germania"],
                numericRange: null,
                unit: "",
                baremText: "24 – Germania (2p)"
              },
              {
                id: "I.B.3",
                prompt: "3. Versantul estic al Munților (Alpilor) Scandinaviei se află în statul marcat, pe hartă, cu numărul ...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["23"],
                numericRange: [23, 23],
                unit: "",
                baremText: "23 (2p)"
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
                prompt: "1. Orașul-capitală Belgrad este marcat, pe hartă, cu numărul:",
                type: "mcq",
                points: 2,
                options: { a: "3", b: "9", c: "10", d: "11" },
                correctOption: "b",
                baremText: "b (2p)"
              },
              {
                id: "I.C.2",
                prompt: "2. Fluviul Sena străbate orașul-capitală marcat, pe hartă, cu numărul:",
                type: "mcq",
                points: 2,
                options: { a: "3", b: "4", c: "5", d: "12" },
                correctOption: "d",
                baremText: "d (2p)"
              },
              {
                id: "I.C.3",
                prompt: "3. Statul marcat, pe hartă, cu numărul 19 se numește:",
                type: "mcq",
                points: 2,
                options: { a: "Belarus", b: "Estonia", c: "Letonia", d: "Lituania" },
                correctOption: "c",
                baremText: "c (2p)"
              },
              {
                id: "I.C.4",
                prompt: "4. O producție mare de (ulei de) măsline se obține în statul marcat, pe hartă, cu numărul:",
                type: "mcq",
                points: 2,
                options: { a: "18", b: "21", c: "24", d: "25" },
                correctOption: "d",
                baremText: "d (2p)"
              },
              {
                id: "I.C.5",
                prompt: "5. Orașul-capitală marcat, pe hartă, cu numărul 2 se numește:",
                type: "mcq",
                points: 2,
                options: { a: "Bratislava", b: "Minsk", c: "Praga", d: "Varșovia" },
                correctOption: "d",
                baremText: "d (2p)"
              }
            ]
          },
          {
            letter: "D",
            instruction: "Prezentați trei deosebiri între clima statului marcat, pe hartă, cu numărul 21 şi clima statului marcat, pe hartă, cu numărul 22.",
            notes: [
              "Nota 1: Deosebirile se pot referi la oricare dintre următoarele elemente de climă: factori genetici, tip de climă, temperaturi medii anuale/vara/iarna, amplitudine termică, precipitaţii medii anuale/vara/iarna, vânturi cu frecvenţă ridicată, alte aspecte climatice.",
              "Nota 2: Punctajul complet va fi acordat numai dacă deosebirile vor fi prezentate comparativ şi nu separat.",
              "Nota 3: Nu este necesară precizarea numelor statelor, se poate face referire la statele respective cu numerele cu care sunt marcate pe hartă."
            ],
            maxPoints: 6,
            items: [
              {
                id: "I.D",
                prompt: "Prezentați cele trei deosebiri comparative între clima statului 21 și clima statului 22:",
                type: "open_text",
                points: 6,
                pointSteps: [0, 1, 2, 3, 4, 5, 6],
                baremText: "Se acordă câte 2p pentru fiecare deosebire corect prezentată între clima statului marcat, pe hartă, cu numărul 21 (Islanda) şi clima statului marcat, pe hartă, cu numărul 22 (Italia). Pentru prezentarea separată a celor două state se acordă jumătate de punctaj. Pentru fiecare răspuns parţial corect/incomplet se acordă câte 1p.",
                modelAnswer: "1. Tipul de climă: în statul 21 (Islanda) predomină clima subpolară (cu influențe oceanice în sud), în timp ce în statul 22 (Italia) predomină clima mediteraneeană (subtropicală), alături de etajul alpin în nord.\n2. Temperaturile medii anuale: în statul 21 temperaturile medii anuale sunt scăzute (0–5°C), comparativ cu statul 22, unde temperaturile medii anuale sunt mult mai ridicate (15–18°C).\n3. Vânturile dominante: în statul 21 bat cu frecvență ridicată vânturile polare și vânturile de vest, pe când în statul 22 bat vânturi calde (Sirocco) și vânturi reci locale (Bora, Tramontana)."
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
                prompt: "1. Explicați prezența lacurilor glaciare în Munții Alpi.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "Se acordă 2p pentru o explicație corect prezentată. Pentru răspuns parţial corect/incomplet se acordă 1p. În situația în care candidatul precizează, de exemplu, doar relief/altitudine/ghețari/climă etc., fără însă a prezenta complet explicația, se acordă 1p.",
                modelAnswer: "Datorită altitudinilor foarte mari ale Munților Alpi (peste 4000 m), în Cuaternar s-au format ghețari montani care au sculptat circuri și văi glaciare; după topirea ghețarilor, apa provenită din topire și din precipitații s-a acumulat în aceste excavații, formând lacurile glaciare."
              },
              {
                id: "I.E.2",
                prompt: "2. Precizați numele orașului în care se află cel mai mare port maritim european (ca trafic de mărfuri), precum și numele statului în care se găsește.",
                type: "multi_short_text",
                points: 2,
                fields: [
                  { label: "Orașul", points: 1, acceptedAnswers: ["Rotterdam"] },
                  { label: "Statul", points: 1, acceptedAnswers: ["Olanda", "Țările de Jos", "Netherlands", "Nederland"] }
                ],
                baremText: "Rotterdam – 1p; Netherlands/Nederland/Țările de Jos/Olanda – 1p."
              }
            ]
          }
        ]
      },
      II: {
        title: "SUBIECTUL al II-lea",
        maxPoints: 30,
        mapImage: "assets/images/2026-var-03/map_ro.png",
        mapCaption: "Harta de mai sus se referă la subiectul II A – E. Pe hartă sunt marcate oraşe cu numere de la 1 la 6, râuri cu numere de la 7 la 12 și unităţi/subunități de relief cu numere de la 13 la 20.",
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
                acceptedAnswers: ["Tulcea"],
                numericRange: null,
                unit: "",
                baremText: "4 – Tulcea (2p)"
              },
              {
                id: "II.A.2",
                prompt: "2. numele râului marcat, pe hartă, cu numărul 11.",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Argeș", "Arges"],
                numericRange: null,
                unit: "",
                baremText: "11 – Argeș (2p)"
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
                acceptedAnswers: ["Jiu", "Jiul"],
                numericRange: null,
                unit: "",
                baremText: "10 – Jiu (2p)"
              },
              {
                id: "II.B.2",
                prompt: "2. Relief vulcanic cu conuri și cratere, precum și lacul vulcanic Sfânta Ana se află în subunitatea de relief marcată, pe hartă, cu numărul ...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["19"],
                numericRange: [19, 19],
                unit: "",
                baremText: "19 (2p)"
              },
              {
                id: "II.B.3",
                prompt: "3. Orașul marcat, pe hartă, cu numărul 3 se numește...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Reșița", "Resita"],
                numericRange: null,
                unit: "",
                baremText: "3 – Reșița (2p)"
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
                prompt: "1. Orașul marcat, pe hartă, cu numărul 2 se numește:",
                type: "mcq",
                points: 2,
                options: { a: "Alba Iulia", b: "Bistrița", c: "Cluj-Napoca", d: "Târgu Mureș" },
                correctOption: "d",
                baremText: "d (2p)"
              },
              {
                id: "II.C.2",
                prompt: "2. Sare, petrol și gaze naturale se găsesc în subsolul subunității de relief marcate, pe hartă, cu numărul:",
                type: "mcq",
                points: 2,
                options: { a: "17", b: "18", c: "19", d: "20" },
                correctOption: "d",
                baremText: "d (2p)"
              },
              {
                id: "II.C.3",
                prompt: "3. Orașul marcat, pe hartă, cu numărul 6 se numește:",
                type: "mcq",
                points: 2,
                options: { a: "Bacău", b: "Bârlad", c: "Buzău", d: "Focșani" },
                correctOption: "d",
                baremText: "d (2p)"
              },
              {
                id: "II.C.4",
                prompt: "4. Culturile de cereale ocupă suprafețe întinse în subunitățile de relief marcate, pe hartă, cu numerele:",
                type: "mcq",
                points: 2,
                options: { a: "13 și 15", b: "14 și 16", c: "17 și 19", d: "18 și 20" },
                correctOption: "b",
                baremText: "b (2p)"
              },
              {
                id: "II.C.5",
                prompt: "5. Râul marcat, pe hartă, cu numărul 7 străbate orașul:",
                type: "mcq",
                points: 2,
                options: { a: "Arad", b: "Oradea", c: "Satu Mare", d: "Timișoara" },
                correctOption: "b",
                baremText: "b (2p)"
              }
            ]
          },
          {
            letter: "D",
            instruction: "Prezentați trei deosebiri între relieful subunităţii marcate, pe hartă, cu numărul 17 şi relieful subunităţii marcate, pe hartă, cu numărul 18.",
            notes: [
              "Nota 1: Deosebirile se pot referi la oricare dintre următoarele aspecte ale reliefului: mod de formare, categorii/tipuri de roci pe care s-a format relieful, altitudini, gradul de fragmentare, trepte de relief, tipuri genetice de relief, orientarea culmilor şi a văilor principale, dispunerea depresiunilor, alte aspecte specifice ale reliefului.",
              "Nota 2: Punctajul complet va fi acordat numai dacă cele trei deosebiri vor fi prezentate comparativ şi nu separat.",
              "Nota 3: Nu este necesară precizarea numelor subunităților de relief, se poate face referire la subunităţile de relief respective cu numerele cu care sunt marcate pe hartă."
            ],
            maxPoints: 6,
            items: [
              {
                id: "II.D",
                prompt: "Prezentați cele trei deosebiri comparative între relieful subunității 17 și relieful subunității 18:",
                type: "open_text",
                points: 6,
                pointSteps: [0, 1, 2, 3, 4, 5, 6],
                baremText: "Se acordă câte 2p pentru fiecare deosebire corect prezentată între relieful subunităţii marcate, pe hartă, cu numărul 17 (Câmpia Jijiei/Moldovei) şi relieful subunităţii marcate, pe hartă, cu numărul 18 (Grupele Parâng și Retezat-Godeanu). Pentru tratarea separată se acordă jumătate din punctaj. Pentru răspuns parțial corect/incomplet se acordă câte 1p.",
                modelAnswer: "1. Mod de formare: subunitatea 17 (Câmpia Moldovei/Jijiei) s-a format prin depunere de sedimente (sedimentare), în timp ce subunitatea 18 (Grupele Parâng și Retezat-Godeanu) s-a format prin încrețirea scoarței terestre (orogeneza alpină).\n2. Altitudini: în subunitatea 17 altitudinile sunt reduse (sub 265 m), comparativ cu subunitatea 18, unde altitudinile depășesc 2500 m (2519 m în Vf. Parângu Mare și 2509 m în Vf. Peleaga).\n3. Tipuri de roci: subunitatea 17 este alcătuită din roci sedimentare (argile, marne, nisipuri), pe când subunitatea 18 este alcătuită preponderent din roci metamorfice (șisturi cristaline), cu intruziuni granitice și calcare."
              }
            ]
          },
          {
            letter: "E",
            instruction: "Pentru subunitatea de relief marcată, pe hartă, cu numărul 15:",
            maxPoints: 4,
            items: [
              {
                id: "II.E.1",
                prompt: "1. prezentați o cauză care determină cantitatea mare de precipitații din această subunitate de relief;",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "Se acordă 2p pentru o cauză corect prezentată. Pentru răspuns parţial corect/incomplet se acordă 1p. În situația în care candidatul precizează, de exemplu, doar vânturile de vest/influențe climatice oceanice/altitudine/etaj climatic de munte etc., fără însă a prezenta cauza complet, se acordă 1p.",
                modelAnswer: "Munții Apuseni (subunitatea 15) constituie o barieră orografică în calea maselor de aer umed aduse din vest de vânturile de vest (influențe oceanice), determinând ascensiunea aerului, condensarea vaporilor și căderea unor precipitații bogate (peste 1200–1400 mm/an)."
              },
              {
                id: "II.E.2",
                prompt: "2. precizați două resurse de subsol.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "Se acordă 2p, câte 1p pentru fiecare resursă de subsol corect precizată.",
                modelAnswer: "Minereuri auro-argentifere (aur, argint) și bauxită (sau minereuri de cupru, fier, marmură, andezit, calcar)."
              }
            ]
          }
        ]
      },
      III: {
        title: "SUBIECTUL al III-lea",
        maxPoints: 30,
        chartImage: "assets/images/2026-var-03/chart.png",
        chartCaption: "Reprezentarea grafică de mai jos se referă la subiectul III A-B și prezintă producția de energie electrică din diverse resurse în trei state ale Uniunii Europene, la nivelul anului 2023. (Sursa: Eurostat)",
        sections: [
          {
            letter: "A",
            instruction: "Precizați:",
            maxPoints: 4,
            items: [
              {
                id: "III.A.1",
                prompt: "1. numele statului cu cea mai mare pondere a energiei nucleare în producția de energie electrică și valoarea acesteia;",
                type: "multi_short_text",
                points: 2,
                fields: [
                  { label: "Statul", points: 1, acceptedAnswers: ["Franța", "Franta"] },
                  { label: "Valoarea (%)", points: 1, numericRange: [64, 66] }
                ],
                baremText: "Franța – 1p; se acceptă orice valoare cuprinsă între 64 și 66% – 1p."
              },
              {
                id: "III.A.2",
                prompt: "2. numele statului cu cea mai mare pondere a energiei solare în producția de energie electrică și valoarea acesteia.",
                type: "multi_short_text",
                points: 2,
                fields: [
                  { label: "Statul", points: 1, acceptedAnswers: ["Luxemburg", "Luxembourg"] },
                  { label: "Valoarea (%)", points: 1, numericRange: [20, 22] }
                ],
                baremText: "Luxemburg – 1p; se acceptă orice valoare cuprinsă între 20 și 22% – 1p."
              }
            ]
          },
          {
            letter: "B",
            instruction: "Analizați reprezentarea grafică și răspundeți la cerințele de mai jos:",
            maxPoints: 6,
            items: [
              {
                id: "III.B.1",
                prompt: "1. Calculați ponderea totală a surselor de energie regenerabilă pentru Franța.",
                type: "short_text",
                points: 2,
                acceptedAnswers: [],
                numericRange: [24, 26],
                unit: "%",
                baremText: "se acceptă orice valoare cuprinsă între 24% și 26% – 2p."
              },
              {
                id: "III.B.2",
                prompt: "2. Explicați procentul redus de energie solară în producția de energie electrică din Finlanda.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "Se acordă 2p pentru o explicație corectă. Pentru răspuns parţial corect/incomplet se acordă 1p. În situația în care candidatul precizează, de exemplu, doar așezare geografică/relief/climă/radiație solară etc. fără însă a prezenta complet explicația, se acordă 1p.",
                modelAnswer: "Finlanda este situată la latitudini nordice mari (între 60° și 70° lat. N), ceea ce determină o durată redusă de strălucire a Soarelui (în special în sezonul rece) și o radiație solară scăzută, nefavorabilă producerii de energie solară pe scară largă."
              },
              {
                id: "III.B.3",
                prompt: "3. Explicați procentul ridicat de energie eoliană în producția de energie electrică din Luxemburg.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "Se acordă 2p pentru o explicație corectă. Pentru răspuns parţial corect/incomplet se acordă 1p. În situația în care candidatul precizează, de exemplu, doar așezare geografică/climă/vânturi/relief etc. fără însă a prezenta complet explicația, se acordă 1p.",
                modelAnswer: "Așezarea geografică în vestul Europei expune Luxemburgul acțiunii constante a vânturilor de vest, cu viteze favorabile producerii de energie eoliană, iar lipsa resurselor clasice de subsol și investițiile în energii regenerabile au stimulat dezvoltarea parcurilor eoliene."
              }
            ]
          },
          {
            letter: "C",
            instruction: "Pentru Ungaria, precizaţi:",
            maxPoints: 10,
            items: [
              {
                id: "III.C.1",
                prompt: "1. numele a două unități de relief;",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "2 unități de relief – 2p (câte 1p pentru fiecare).",
                modelAnswer: "Câmpia Panonică (Alföld / Marea Câmpie Ungară) și Munții Bakony (sau Munții Matra, Câmpia Mică/Kisalföld, Munții Bükk)."
              },
              {
                id: "III.C.2",
                prompt: "2. numele a trei ape curgătoare;",
                type: "open_text",
                points: 3,
                pointSteps: [0, 1, 2, 3],
                baremText: "3 ape curgătoare – 3p (câte 1p pentru fiecare).",
                modelAnswer: "Dunărea, Tisa și Drava (sau Mureș, Criș, Someș, Rába)."
              },
              {
                id: "III.C.3",
                prompt: "3. numele celui mai mare lac;",
                type: "short_text",
                points: 1,
                acceptedAnswers: ["Balaton", "Lacul Balaton"],
                numericRange: null,
                unit: "",
                baremText: "Balaton – 1p."
              },
              {
                id: "III.C.4",
                prompt: "4. numele a trei orașe;",
                type: "open_text",
                points: 3,
                pointSteps: [0, 1, 2, 3],
                baremText: "3 orașe – 3p (câte 1p pentru fiecare).",
                modelAnswer: "Budapesta, Debrecen și Szeged (sau Pécs, Győr, Miskolc)."
              },
              {
                id: "III.C.5",
                prompt: "5. tipul de vegetație naturală din regiunile de câmpie.",
                type: "short_text",
                points: 1,
                acceptedAnswers: ["pustă", "pusta", "stepă", "stepa", "silvostepă", "silvostepa", "stepă (pustă)", "vegetație de stepă", "vegetație de pustă"],
                numericRange: null,
                unit: "",
                baremText: "tipul de vegetație naturală din regiunile de câmpie (pustă/stepă; se acceptă și silvostepă) – 1p."
              }
            ]
          },
          {
            letter: "D",
            instruction: "Tabelul de mai jos prezintă procentul (%) populației cu vârsta de până la 14 ani, în două state europene, în anii 2009 și 2019. (Sursa: Eurostat)",
            table: {
              headers: ["Statul", "Anul 2009", "Anul 2019"],
              rows: [
                ["Portugalia", "15,4%", "13,7%"],
                ["România", "15,8%", "15,7%"]
              ]
            },
            maxPoints: 6,
            items: [
              {
                id: "III.D.1",
                prompt: "1. Calculați cu cât a scăzut procentul populației cu vârsta de până la 14 ani în Portugalia în anul 2019 față de anul 2009.",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["1,7%", "1,7", "1.7%", "1.7"],
                numericRange: [1.69, 1.71],
                unit: "%",
                baremText: "1,7% – 2p."
              },
              {
                id: "III.D.2",
                prompt: "2. Calculați cu cât a fost mai mare procentul populației cu vârsta de până la 14 ani în România față de Portugalia în anul 2019.",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["2%", "2", "2,0%", "2.0%"],
                numericRange: [1.99, 2.01],
                unit: "%",
                baremText: "2% – 2p."
              },
              {
                id: "III.D.3",
                prompt: "3. Prezentați un factor care determină scăderea procentului populației cu vârsta de până la 14 ani în aceste state.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "Se acordă 2p pentru un factor corect prezentat. Pentru răspuns parţial corect/incomplet se acordă 1p. În situația în care candidatul precizează, de exemplu, doar natalitate/bilanț (spor) natural/îmbătrânirea populației etc. fără însă a prezenta complet factorul, se acordă 1p.",
                modelAnswer: "Scăderea natalității, determinată de planificarea familială, emanciparea femeii, prioritizarea carierei și costurile ridicate ale creșterii copiilor, duce la reducerea ponderii populației tinere (0–14 ani)."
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
                prompt: "Prezentați un avantaj şi un dezavantaj pentru transportul naval al mărfurilor în Europa.",
                type: "open_text",
                points: 4,
                pointSteps: [0, 1, 2, 3, 4],
                baremText: "Se acordă 2p pentru prezentarea corectă a unui avantaj și 2p pentru prezentarea corectă a unui dezavantaj pentru transportul naval al mărfurilor în Europa. Pentru răspuns parţial corect/incomplet se acordă 1p. În situația în care candidatul precizează, de exemplu, doar costuri/volum de mărfuri/durată/viteză de transport/dependență de condiții naturale etc. fără însă a prezenta complet explicația, se acordă 1p.",
                modelAnswer: "Avantaj: transportul naval permite transportarea unor volume foarte mari de mărfuri pe distanțe lungi la costuri reduse pe unitatea de marfă.\nDezavantaj: are o viteză de deplasare redusă și depinde de condițiile hidrometeorologice (îngheț, ceață, furtuni sau nivel scăzut al apelor fluviale)."
              }
            ]
          }
        ]
      }
    }
  },

  // =========================================================================
  // 2. 2026 - Varianta 5 (Sesiunea de vară – rezervă)
  // =========================================================================
  {
    id: "2026-var-05",
    year: 2026,
    session: "Sesiunea de vară – rezervă",
    variant: "Varianta 5",
    pdfSubject: "assets/pdfs/E_d_geografie_2026_var_05_LRO.pdf",
    pdfBarem: "assets/pdfs/E_d_geografie_2026_bar_05_LRO.pdf",
    subjects: {
      I: {
        title: "SUBIECTUL I",
        maxPoints: 30,
        mapImage: "assets/images/2026-var-05/map_eu.png",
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
                acceptedAnswers: ["Bulgaria"],
                numericRange: null,
                unit: "",
                baremText: "24 – Bulgaria (2p)"
              },
              {
                id: "I.A.2",
                prompt: "2. numele oraşului-capitală marcat, pe hartă, cu numărul 12.",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Budapesta"],
                numericRange: null,
                unit: "",
                baremText: "12 – Budapesta (2p)"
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
                prompt: "1. Orașele Hamburg, München și Köln se află în statul marcat, pe hartă, cu numărul ...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["22"],
                numericRange: [22, 22],
                unit: "",
                baremText: "22 (2p)"
              },
              {
                id: "I.B.2",
                prompt: "2. Statul marcat, pe hartă, cu numărul 21 se numește...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Belgia"],
                numericRange: null,
                unit: "",
                baremText: "21 – Belgia (2p)"
              },
              {
                id: "I.B.3",
                prompt: "3. Orașul-capitală marcat, pe hartă, cu numărul 5 se numește ...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Atena"],
                numericRange: null,
                unit: "",
                baremText: "5 – Atena (2p)"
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
                prompt: "1. Orașul-capitală Varșovia este marcat, pe hartă, cu numărul:",
                type: "mcq",
                points: 2,
                options: { a: "3", b: "4", c: "8", d: "10" },
                correctOption: "a",
                baremText: "a (2p)"
              },
              {
                id: "I.C.2",
                prompt: "2. Statul marcat, pe hartă, cu numărul 16 se numește:",
                type: "mcq",
                points: 2,
                options: { a: "Andorra", b: "Luxemburg", c: "Monaco", d: "San Marino" },
                correctOption: "d",
                baremText: "d (2p)"
              },
              {
                id: "I.C.3",
                prompt: "3. Orașul-capitală marcat, pe hartă, cu numărul 9 se numește:",
                type: "mcq",
                points: 2,
                options: { a: "Belfast", b: "Dublin", c: "Londra", d: "Reykjavik" },
                correctOption: "b",
                baremText: "b (2p)"
              },
              {
                id: "I.C.4",
                prompt: "4. Pe teritoriul statului marcat, pe hartă, cu numărul 20 se află:",
                type: "mcq",
                points: 2,
                options: { a: "Munții Alpi", b: "Munții Carpați", c: "Munții Penini", d: "Munții Pirinei" },
                correctOption: "a",
                baremText: "a (2p)"
              },
              {
                id: "I.C.5",
                prompt: "5. Extrage petrol din platforma continentală a Mării Nordului statul marcat, pe hartă, cu numărul:",
                type: "mcq",
                points: 2,
                options: { a: "17", b: "19", c: "24", d: "25" },
                correctOption: "d",
                baremText: "d (2p)"
              }
            ]
          },
          {
            letter: "D",
            instruction: "Prezentați trei deosebiri între clima statului marcat, pe hartă, cu numărul 18 şi clima statului marcat, pe hartă, cu numărul 23.",
            notes: [
              "Nota 1: Deosebirile se pot referi la oricare dintre următoarele elemente de climă: factori genetici, tip de climă, temperaturi medii anuale/vara/iarna, amplitudine termică, precipitaţii medii anuale/vara/iarna, vânturi cu frecvenţă ridicată, alte aspecte climatice.",
              "Nota 2: Punctajul complet va fi acordat numai dacă deosebirile vor fi prezentate comparativ şi nu separat.",
              "Nota 3: Nu este necesară precizarea numelor statelor, se poate face referire la statele respective cu numerele cu care sunt marcate pe hartă."
            ],
            maxPoints: 6,
            items: [
              {
                id: "I.D",
                prompt: "Prezentați cele trei deosebiri comparative între clima statului 18 și clima statului 23:",
                type: "open_text",
                points: 6,
                pointSteps: [0, 1, 2, 3, 4, 5, 6],
                baremText: "Se acordă câte 2p pentru fiecare deosebire corect prezentată între clima statului marcat, pe hartă, cu numărul 18 (Republica Moldova) şi clima statului marcat, pe hartă, cu numărul 23 (Regatul Unit al Marii Britanii și Irlandei de Nord). Pentru prezentarea separată se acordă jumătate de punctaj. Pentru răspuns parţial corect/incomplet se acordă câte 1p.",
                modelAnswer: "1. Tipul de climă: în statul 18 (Republica Moldova) este prezentă clima temperat-continentală, în timp ce în statul 23 (Regatul Unit) predomină clima temperat-oceanică.\n2. Cantitatea de precipitații: în statul 18 precipitațiile medii anuale sunt mai reduse (400–600 mm/an), comparativ cu statul 23, unde precipitațiile sunt mai bogate (peste 800–1000 mm/an).\n3. Amplitudinea termică anuală: în statul 18 amplitudinea termică anuală este mare (peste 20–25°C), cu ierni reci și veri calde, pe când în statul 23 amplitudinea termică este redusă (10–12°C), cu ierni blânde și veri răcoroase."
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
                prompt: "1. Explicați lipsa pădurilor în statul marcat, pe hartă, cu numărul 19.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "Se acordă 2p pentru o explicație corectă. Pentru răspuns parţial corect/incomplet se acordă 1p. În situația în care candidatul precizează, de exemplu, doar relief/ghețari/vulcani/climă etc., fără însă a prezenta o explicație completă, se acordă 1p.",
                modelAnswer: "În statul 19 (Islanda), clima subpolară rece, cu temperaturi medii anuale scăzute și vânturi puternice, precum și solurile subțiri vulcanice și prezența calotelor glaciare nu permit dezvoltarea pădurilor, predominând vegetația de tundră."
              },
              {
                id: "I.E.2",
                prompt: "2. Precizați numele a două obiective turistice din orașul-capitală marcat, pe hartă, cu numărul 2.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "Se acordă 2p, câte 1p pentru fiecare obiectiv turistic din Paris corect precizat. Exemplu de răspuns: Turnul Eiffel, Catedrala Nôtre Dame/Sacré Coeur, Arcul de Triumf etc.",
                modelAnswer: "Turnul Eiffel și Muzeul Luvru (sau Catedrala Notre-Dame, Arcul de Triumf, Bazilica Sacré-Cœur)."
              }
            ]
          }
        ]
      },
      II: {
        title: "SUBIECTUL al II-lea",
        maxPoints: 30,
        mapImage: "assets/images/2026-var-05/map_ro.png",
        mapCaption: "Harta de mai sus se referă la subiectul II A – E. Pe hartă sunt marcate oraşe cu numere de la 1 la 6, râuri cu numere de la 7 la 12 și unităţi/subunități de relief cu numere de la 13 la 20.",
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
                acceptedAnswers: ["Constanța", "Constanta"],
                numericRange: null,
                unit: "",
                baremText: "1 – Constanța (2p)"
              },
              {
                id: "II.A.2",
                prompt: "2. numele râului marcat, pe hartă, cu numărul 11.",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Buzău", "Buzau"],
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
                prompt: "1. Orașul Slatina este marcat, pe hartă, cu numărul ...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["3"],
                numericRange: [3, 3],
                unit: "",
                baremText: "3 (2p)"
              },
              {
                id: "II.B.2",
                prompt: "2. Râul Târnava Mare este marcat, pe hartă, cu numărul ...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["12"],
                numericRange: [12, 12],
                unit: "",
                baremText: "12 (2p)"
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
            instruction: "Scrieţi, pe foaia de examen, doar litera (a, b, c sau d) corespunzătoare răspunsului corect pentru fiecare dintre afirmaţiile de mai jos:",
            maxPoints: 10,
            items: [
              {
                id: "II.C.1",
                prompt: "1. Zăcăminte auro-argentifere se află în subsolul subunității de relief marcate, pe hartă, cu numărul:",
                type: "mcq",
                points: 2,
                options: { a: "13", b: "15", c: "18", d: "20" },
                correctOption: "b",
                baremText: "b (2p)"
              },
              {
                id: "II.C.2",
                prompt: "2. Etajul pădurilor de conifere este bine dezvoltat în subunitatea de relief marcată, pe hartă, cu numărul:",
                type: "mcq",
                points: 2,
                options: { a: "17", b: "18", c: "19", d: "20" },
                correctOption: "a",
                baremText: "a (2p)"
              },
              {
                id: "II.C.3",
                prompt: "3. Influențe climatice submediteraneene pătrund în subunitatea de relief marcată, pe hartă, cu numărul:",
                type: "mcq",
                points: 2,
                options: { a: "13", b: "14", c: "18", d: "20" },
                correctOption: "a",
                baremText: "a (2p)"
              },
              {
                id: "II.C.4",
                prompt: "4. Râul marcat, pe hartă, cu numărul 9 se numește:",
                type: "mcq",
                points: 2,
                options: { a: "Jiu", b: "Lotru", c: "Motru", d: "Olt" },
                correctOption: "b",
                baremText: "b (2p)"
              },
              {
                id: "II.C.5",
                prompt: "5. Orașul marcat, pe hartă, cu numărul 5 se numește:",
                type: "mcq",
                points: 2,
                options: { a: "Alba Iulia", b: "Deva", c: "Cluj-Napoca", d: "Sibiu" },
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
                prompt: "Prezentați cele trei deosebiri comparative între relieful subunității 16 și relieful subunității 19:",
                type: "open_text",
                points: 6,
                pointSteps: [0, 1, 2, 3, 4, 5, 6],
                baremText: "Se acordă câte 2p pentru fiecare deosebire corect prezentată între relieful subunităţii marcate, pe hartă, cu numărul 16 (Subcarpații Getici) şi relieful subunităţii marcate, pe hartă, cu numărul 19 (sectorul estic al Câmpiei Române). Pentru tratarea separată se acordă jumătate din punctaj. Pentru răspuns parțial corect/incomplet se acordă câte 1p.",
                modelAnswer: "1. Mod de formare: subunitatea 16 (Subcarpații Getici) s-a format prin încrețirea stratelor sedimentare la marginea Carpaților, în timp ce subunitatea 19 (sectorul estic al Câmpiei Române) s-a format prin sedimentare (colmatarea unui fost lac/mare).\n2. Altitudini: în subunitatea 16 altitudinile sunt mai mari (între 300 și 1218 m în Vf. Mățău), comparativ cu subunitatea 19, unde altitudinile sunt reduse (sub 100 m, coborând spre 10–20 m în lunca Siretului și Dunării).\n3. Tipuri genetice de relief: în subunitatea 16 predomină relieful de dealuri și depresiuni subcarpatice (cu alunecări de teren și cute diapire), pe când în subunitatea 19 predomină câmpiile tabulare acoperite cu loess, crovuri și dune de nisip."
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
                prompt: "1. Precizați doi factori naturali care au contribuit la formarea unității de relief marcate, pe hartă, cu numărul 14.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "Se acordă 2p, câte 1p pentru fiecare factor natural care a contribuit la formarea Deltei Dunării.",
                modelAnswer: "Cantitatea mare de aluviuni transportate de Dunăre și amplitudinea foarte redusă a mareelor Mării Negre (sau panta redusă a platformei continentale, curenții marini litorali)."
              },
              {
                id: "II.E.2",
                prompt: "2. Prezentaţi modul în care unul dintre factorii precizați la subpunctul anterior a contribuit la formarea unității de relief marcate, pe hartă, cu numărul 14.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "Se acordă 2p pentru prezentarea corectă a modului în care unul dintre factorii precizați la subpunctul anterior a contribuit la formarea Deltei Dunării. Pentru răspuns parţial corect/incomplet se acordă 1p. În situația în care candidatul precizează, de exemplu, doar aluviuni/maree etc., fără însă a prezenta complet modul de acțiune, se acordă 1p.",
                modelAnswer: "Lipsa mareelor puternice în Marea Neagră (amplitudine de doar câțiva centimetri) a împiedicat împrăștierea aluviunilor aduse de Dunăre în larg, permițând depunerea și acumularea acestora la gura de vărsare și formarea treptată a grindurilor și insulelor deltei."
              }
            ]
          }
        ]
      },
      III: {
        title: "SUBIECTUL al III-lea",
        maxPoints: 30,
        chartImage: "assets/images/2026-var-05/chart.png",
        chartCaption: "Reprezentarea grafică de mai jos se referă la subiectul III A-B și prezintă temperatura și precipitațiile medii lunare de la stația meteorologică din orașul Iraklion, din Insula Creta (Grecia). (Sursa: Global Historical Climatology Network)",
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
                  { label: "Valoarea (°C)", points: 1, numericRange: [26, 28] },
                  { label: "Luna", points: 1, acceptedAnswers: ["iulie", "VII", "7"] }
                ],
                baremText: "se acceptă orice valoare cuprinsă între 26°C și 28°C – 1p; iulie / VII – 1p."
              },
              {
                id: "III.A.2",
                prompt: "2. valoarea maximă a cantității de precipitații medii lunare, precum și luna în care se înregistrează.",
                type: "multi_short_text",
                points: 2,
                fields: [
                  { label: "Valoarea (mm)", points: 1, numericRange: [91, 95] },
                  { label: "Luna", points: 1, acceptedAnswers: ["decembrie", "XII", "12"] }
                ],
                baremText: "se acceptă orice valoare cuprinsă între 91 mm și 95 mm – 1p; decembrie / XII – 1p."
              }
            ]
          },
          {
            letter: "B",
            instruction: "Analizați reprezentarea grafică și răspundeți la cerințele de mai jos:",
            maxPoints: 6,
            items: [
              {
                id: "III.B.1",
                prompt: "1. Calculați amplitudinea termică medie anuală.",
                type: "short_text",
                points: 2,
                acceptedAnswers: [],
                numericRange: [14, 16.5],
                unit: "°C",
                baremText: "se acceptă orice valoare cuprinsă între 14°C și 16,5°C – 2p."
              },
              {
                id: "III.B.2",
                prompt: "2. Calculați diferența dintre cea mai ridicată și cea redusă cantitate de precipitații medii lunare.",
                type: "short_text",
                points: 2,
                acceptedAnswers: [],
                numericRange: [90, 95],
                unit: "mm",
                baremText: "se acceptă orice valoare cuprinsă între 90 mm și 95 mm – 2p."
              },
              {
                id: "III.B.3",
                prompt: "3. Precizați tipul de climă în care se află orașul Iraklion.",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["mediteraneeană", "mediteraneeana", "subtropicală", "subtropicala", "climă mediteraneeană", "clima mediteraneeana", "climă subtropicală", "clima subtropicala", "mediteraneean", "subtropical"],
                numericRange: null,
                unit: "",
                baremText: "mediteraneeană (subtropicală) – 2p."
              }
            ]
          },
          {
            letter: "C",
            instruction: "Pentru Portugalia, precizaţi:",
            maxPoints: 10,
            items: [
              {
                id: "III.C.1",
                prompt: "1. numele unui stat vecin;",
                type: "short_text",
                points: 1,
                acceptedAnswers: ["Spania"],
                numericRange: null,
                unit: "",
                baremText: "un stat vecin (Spania) – 1p."
              },
              {
                id: "III.C.2",
                prompt: "2. numele unității acvatice la care are ieșire;",
                type: "short_text",
                points: 1,
                acceptedAnswers: ["Oceanul Atlantic", "Atlantic"],
                numericRange: null,
                unit: "",
                baremText: "Oceanul Atlantic – 1p."
              },
              {
                id: "III.C.3",
                prompt: "3. numele a două unități de relief;",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "2 unități de relief – 2p (câte 1p pentru fiecare).",
                modelAnswer: "Podișul Meseta (partea vestică) și Serra da Estrela (sau Câmpia Lisabonei / Câmpia litorală a Portugaliei)."
              },
              {
                id: "III.C.4",
                prompt: "4. numele a două ape curgătoare;",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "2 ape curgătoare – 2p (câte 1p pentru fiecare).",
                modelAnswer: "Tejo (Tajo) și Douro (Duero) (sau Guadiana, Minho)."
              },
              {
                id: "III.C.5",
                prompt: "5. un tip de climă;",
                type: "short_text",
                points: 1,
                acceptedAnswers: ["mediteraneeană", "mediteraneeana", "subtropicală", "subtropicala", "temperat-oceanică", "temperat oceanica", "oceanică", "oceanica", "climă mediteraneeană", "climă temperat-oceanică"],
                numericRange: null,
                unit: "",
                baremText: "un tip de climă – 1p."
              },
              {
                id: "III.C.6",
                prompt: "6. numele a trei orașe.",
                type: "open_text",
                points: 3,
                pointSteps: [0, 1, 2, 3],
                baremText: "3 orașe – 3p (câte 1p pentru fiecare).",
                modelAnswer: "Lisabona, Porto și Coimbra (sau Braga, Faro, Setúbal)."
              }
            ]
          },
          {
            letter: "D",
            instruction: "Tabelul de mai jos prezintă date statistice, la nivelul anului 2023, cu privire la numărul de imigranţi şi emigranţi în două state europene. (Sursa: Eurostat)",
            table: {
              headers: ["Statul", "Număr de imigranţi", "Număr de emigranţi"],
              rows: [
                ["Spania", "1.250.991 persoane", "608.695 persoane"],
                ["Republica Moldova", "97.517 persoane", "130.084 persoane"]
              ]
            },
            maxPoints: 6,
            items: [
              {
                id: "III.D.1",
                prompt: "1. Calculaţi bilanţul migratoriu pentru Spania.",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["642.296 persoane", "642.296", "642296", "642296 persoane", "+642.296", "+642.296 persoane"],
                numericRange: [642296, 642296],
                unit: "persoane",
                baremText: "642.296 persoane – 2p."
              },
              {
                id: "III.D.2",
                prompt: "2. Calculaţi bilanţul migratoriu pentru Republica Moldova.",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["-32.567 persoane", "-32.567", "-32567", "-32567 persoane"],
                numericRange: [-32567, -32567],
                unit: "persoane",
                baremText: "-32.567 persoane – 2p."
              },
              {
                id: "III.D.3",
                prompt: "3. Prezentaţi o cauză care explică faptul ca Spania este o ţară cu un flux mare de imigranţi.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "Se acordă 2p pentru o cauză corect prezentată. Pentru răspuns parţial corect/incomplet se acordă 1p. În situația în care candidatul precizează, de exemplu, doar dezvoltare economică/locuri de muncă etc., fără a prezenta cauza complet, se acordă 1p.",
                modelAnswer: "Nivelul ridicat de dezvoltare economică al Spaniei (în special în turism, servicii și agricultură) oferă numeroase locuri de muncă și salarii mai mari decât în statele de origine ale imigranților, atrăgând forță de muncă din America Latină, Africa de Nord și Europa de Est."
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
                prompt: "Prezentați două premise naturale (factori de favorabilitate) care explică ponderea mare a hidroenergiei în Norvegia.",
                type: "open_text",
                points: 4,
                pointSteps: [0, 1, 2, 3, 4],
                baremText: "Se acordă 4p, câte 2p pentru fiecare premisă naturală corect prezentată. Pentru răspuns parţial corect/incomplet se acordă câte 1p. În situația în care candidatul precizează, de exemplu, doar râuri/relief/pante/climă/precipitații etc., fără însă a prezenta premisa complet, se acordă câte 1p.",
                modelAnswer: "1. Relieful muntos (Alpii Scandinaviei) cu pante accentuate determină viteze mari de curgere ale râurilor, conferindu-le un potențial hidroenergetic foarte ridicat.\n2. Clima temperat-oceanică și subpolară aduce precipitații bogate (peste 1000–2000 mm/an pe versantul vestic) și topirea zăpezilor/ghețarilor, asigurând râurilor debite mari și constante pe tot parcursul anului."
              }
            ]
          }
        ]
      }
    }
  },

  // =========================================================================
  // 3. 2026 - Varianta 1 (Sesiunea de toamnă)
  // =========================================================================
  {
    id: "2026-var-01",
    year: 2026,
    session: "Sesiunea de toamnă",
    variant: "Varianta 1",
    pdfSubject: "assets/pdfs/E_d_geografie_2026_var_01_LRO.pdf",
    pdfBarem: "assets/pdfs/E_d_geografie_2026_bar_01_LRO.pdf",
    subjects: {
      I: {
        title: "SUBIECTUL I",
        maxPoints: 30,
        mapImage: "assets/images/2026-var-01/map_eu.png",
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
                acceptedAnswers: ["Portugalia"],
                numericRange: null,
                unit: "",
                baremText: "24 – Portugalia (2p)"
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
                prompt: "1. Orașul-capitală marcat, pe hartă, cu numărul 9 se numește ...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Paris"],
                numericRange: null,
                unit: "",
                baremText: "9 – Paris (2p)"
              },
              {
                id: "I.B.2",
                prompt: "2. Statul marcat, pe hartă, cu numărul 25 se numește ...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Norvegia"],
                numericRange: null,
                unit: "",
                baremText: "25 – Norvegia (2p)"
              },
              {
                id: "I.B.3",
                prompt: "3. Orașele-port Varna și Burgas se află în statul marcat, pe hartă, cu numărul ...",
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
                id: "I.C.1",
                prompt: "1. Orașul-capitală Budapesta este marcat, pe hartă, cu numărul:",
                type: "mcq",
                points: 2,
                options: { a: "5", b: "11", c: "12", d: "13" },
                correctOption: "d",
                baremText: "d (2p)"
              },
              {
                id: "I.C.2",
                prompt: "2. Fluviul Tamisa străbate orașul-capitală marcat, pe hartă, cu numărul:",
                type: "mcq",
                points: 2,
                options: { a: "1", b: "7", c: "10", d: "12" },
                correctOption: "c",
                baremText: "c (2p)"
              },
              {
                id: "I.C.3",
                prompt: "3. Orașul-capitală Berna este marcat, pe hartă, cu numărul:",
                type: "mcq",
                points: 2,
                options: { a: "2", b: "6", c: "7", d: "11" },
                correctOption: "a",
                baremText: "a (2p)"
              },
              {
                id: "I.C.4",
                prompt: "4. Orașul-capitală al statului marcat, pe hartă, cu numărul 22 se numește:",
                type: "mcq",
                points: 2,
                options: { a: "Copenhaga", b: "Minsk", c: "Riga", d: "Vilnius" },
                correctOption: "c",
                baremText: "c (2p)"
              },
              {
                id: "I.C.5",
                prompt: "5. Statul marcat, pe hartă, cu numărul 19 se numește:",
                type: "mcq",
                points: 2,
                options: { a: "Bulgaria", b: "Polonia", c: "Slovacia", d: "Slovenia" },
                correctOption: "b",
                baremText: "b (2p)"
              }
            ]
          },
          {
            letter: "D",
            instruction: "Prezentați trei deosebiri între clima statului marcat, pe hartă, cu numărul 18 şi clima statului marcat, pe hartă, cu numărul 23.",
            notes: [
              "Nota 1: Deosebirile se pot referi la oricare dintre următoarele elemente de climă: factori genetici, tip de climă, temperaturi medii anuale/vara/iarna, amplitudine termică, precipitaţii medii anuale/vara/iarna, vânturi cu frecvenţă ridicată, alte aspecte climatice.",
              "Nota 2: Punctajul complet va fi acordat numai dacă deosebirile vor fi prezentate comparativ şi nu separat.",
              "Nota 3: Nu este necesară precizarea numelor statelor, se poate face referire la statele respective cu numerele cu care sunt marcate pe hartă."
            ],
            maxPoints: 6,
            items: [
              {
                id: "I.D",
                prompt: "Prezentați cele trei deosebiri comparative între clima statului 18 și clima statului 23:",
                type: "open_text",
                points: 6,
                pointSteps: [0, 1, 2, 3, 4, 5, 6],
                baremText: "Se acordă câte 2p pentru fiecare deosebire corect prezentată între clima statului marcat, pe hartă, cu numărul 18 (Republica Moldova) şi clima statului marcat, pe hartă, cu numărul 23 (Italia). Pentru prezentarea separată se acordă jumătate de punctaj. Pentru fiecare răspuns parţial corect/incomplet se acordă câte 1p.",
                modelAnswer: "1. Tipul de climă: în statul 18 (Republica Moldova) predomină clima temperat-continentală, în timp ce în statul 23 (Italia) predomină clima mediteraneeană (subtropicală).\n2. Temperaturile medii iarna: în statul 18 iernile sunt reci, cu temperaturi medii sub 0°C (-3...-5°C), comparativ cu statul 23, unde iernile sunt blânde, cu temperaturi pozitive (8–12°C în sud).\n3. Regimul precipitațiilor: în statul 18 maximul de precipitații se înregistrează vara (400–600 mm/an), pe când în statul 23 precipitațiile cad predominant iarna, verile fiind secetoase (600–800 mm/an în regiunile mediteraneene)."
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
                prompt: "1. Prezentați o cauză a densității reduse a populaţiei în statul al cărui oraș-capitală este marcat, pe hartă, cu numărul 3.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "Se acordă 2p pentru o cauză corect prezentată. Pentru răspuns parţial corect/incomplet se acordă 1p. În situația în care candidatul precizează, de exemplu, doar ghețari/vulcani/relief/climă etc., fără însă a prezenta o explicație completă, se acordă 1p.",
                modelAnswer: "În Islanda (capitala 3 – Reykjavik), clima subpolară rece, relieful vulcanic accidentat și suprafețele întinse acoperite de ghețari din interiorul insulei limitează locuirea, populația concentrându-se aproape exclusiv pe litoralul sud-vestic."
              },
              {
                id: "I.E.2",
                prompt: "2. Precizați numele a două unități de relief din statul al cărui oraș-capitală este marcat, pe hartă, cu numărul 15.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "Se acordă 2p, câte 1p pentru fiecare unitate de relief din Germania, corect precizată.",
                modelAnswer: "Câmpia Germano-Polonă (Câmpia Nord-Europeană) și Munții Pădurea Neagră (sau Alpii Bavarezi, Podișul Bavariei, Munții Harz, Masivul Șistos Renan)."
              }
            ]
          }
        ]
      },
      II: {
        title: "SUBIECTUL al II-lea",
        maxPoints: 30,
        mapImage: "assets/images/2026-var-01/map_ro.png",
        mapCaption: "Harta de mai sus se referă la subiectul II A – E. Pe hartă sunt marcate oraşe cu numere de la 1 la 6, râuri cu numere de la 7 la 12 și unităţi/subunități de relief cu numere de la 13 la 20.",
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
                acceptedAnswers: ["Iași", "Iasi"],
                numericRange: null,
                unit: "",
                baremText: "5 – Iași (2p)"
              },
              {
                id: "II.A.2",
                prompt: "2. numele râului marcat, pe hartă, cu numărul 9.",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Someș", "Somes", "Someșul"],
                numericRange: null,
                unit: "",
                baremText: "9 – Someș (2p)"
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
                prompt: "1. Orașul marcat, pe hartă, cu numărul 3 se numește ...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Arad"],
                numericRange: null,
                unit: "",
                baremText: "3 – Arad (2p)"
              },
              {
                id: "II.B.2",
                prompt: "2. Râul marcat, pe hartă, cu numărul 11 se numește ...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Prut", "Prutul"],
                numericRange: null,
                unit: "",
                baremText: "11 – Prut (2p)"
              },
              {
                id: "II.B.3",
                prompt: "3. Orașul Vaslui este marcat, pe hartă, cu numărul ...",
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
                prompt: "1. Grinduri se află în unitatea de relief marcată, pe hartă, cu numărul:",
                type: "mcq",
                points: 2,
                options: { a: "13", b: "15", c: "16", d: "20" },
                correctOption: "d",
                baremText: "d (2p)"
              },
              {
                id: "II.C.2",
                prompt: "2. Zăcăminte de petrol, gaze naturale și sare există în subunitatea de relief marcată, pe hartă, cu numărul:",
                type: "mcq",
                points: 2,
                options: { a: "17", b: "18", c: "19", d: "20" },
                correctOption: "a",
                baremText: "a (2p)"
              },
              {
                id: "II.C.3",
                prompt: "3. Influențe climatice submediteraneene pătrund în subunitatea de relief marcată, pe hartă, cu numărul:",
                type: "mcq",
                points: 2,
                options: { a: "13", b: "14", c: "18", d: "19" },
                correctOption: "a",
                baremText: "a (2p)"
              },
              {
                id: "II.C.4",
                prompt: "4. Orașul marcat, pe hartă, cu numărul 6 se numește:",
                type: "mcq",
                points: 2,
                options: { a: "Alba Iulia", b: "Deva", c: "Petroșani", d: "Sibiu" },
                correctOption: "d",
                baremText: "d (2p)"
              },
              {
                id: "II.C.5",
                prompt: "5. Râul marcat, pe hartă, cu numărul 7 se numește:",
                type: "mcq",
                points: 2,
                options: { a: "Mureș", b: "Someșul Mare", c: "Someșul Mic", d: "Târnava Mică" },
                correctOption: "d",
                baremText: "d (2p)"
              }
            ]
          },
          {
            letter: "D",
            instruction: "Prezentați trei deosebiri între relieful subunităţii marcate, pe hartă, cu numărul 14 şi relieful subunităţii marcate, pe hartă, cu numărul 19.",
            notes: [
              "Nota 1: Deosebirile se pot referi la oricare dintre următoarele aspecte ale reliefului: mod de formare, categorii/tipuri de roci pe care s-a format relieful, altitudini, gradul de fragmentare, trepte de relief, tipuri genetice de relief, orientarea culmilor şi a văilor principale, dispunerea depresiunilor, alte aspecte specifice ale reliefului.",
              "Nota 2: Punctajul complet va fi acordat numai dacă cele trei deosebiri vor fi prezentate comparativ şi nu separat.",
              "Nota 3: Nu este necesară precizarea numelor subunităților de relief, se poate face referire la subunităţile de relief respective cu numerele cu care sunt marcate pe hartă."
            ],
            maxPoints: 6,
            items: [
              {
                id: "II.D",
                prompt: "Prezentați cele trei deosebiri comparative între relieful subunității 14 și relieful subunității 19:",
                type: "open_text",
                points: 6,
                pointSteps: [0, 1, 2, 3, 4, 5, 6],
                baremText: "Se acordă câte 2p pentru fiecare deosebire corect prezentată între relieful subunităţii marcate, pe hartă, cu numărul 14 (Grupele Bucegi și Făgăraș) şi relieful subunităţii marcate, pe hartă, cu numărul 19 (Podișul Sucevei). Pentru tratarea separată se acordă jumătate din punctaj. Pentru răspuns parţial corect/incomplet se acordă câte 1p.",
                modelAnswer: "1. Mod de formare: subunitatea 14 (Grupele Bucegi și Făgăraș) s-a format prin încrețirea scoarței terestre în orogeneza alpină, în timp ce subunitatea 19 (Podișul Sucevei) s-a format prin sedimentare pe fundament rigid de platformă.\n2. Altitudini: în subunitatea 14 altitudinile depășesc 2500 m (2544 m în Vf. Moldoveanu, 2505 m în Vf. Omu), comparativ cu subunitatea 19, unde altitudinile nu depășesc 600–700 m (688 m în Dealul Ciungi).\n3. Tipuri genetice de relief: în subunitatea 14 există relief glaciar (circuri, creste, văi glaciare) și relief carstic/pe conglomerate, pe când în subunitatea 19 predomină relieful structural (cueste, platouri structurale) și eroziunea torențială."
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
                prompt: "1. Prezentați un factor natural (o premisă naturală) care favorizează cultivarea cerealelor pe suprafețe mari în subunitatea de relief marcată, pe hartă, cu numărul 16.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "Se acordă 2p pentru un factor natural (o premisă naturală) corect prezentat(ă). Pentru răspuns parţial corect/incomplet se acordă 1p. În situația în care candidatul precizează, de exemplu, doar relief/climă/ape/soluri etc., fără însă a prezenta o explicație completă, se acordă 1p.",
                modelAnswer: "Prezența solurilor foarte fertile din clasa molisoluri (cernoziomuri și cernoziomuri cambice) pe terenuri netede de câmpie (subunitatea 16) favorizează mecanizarea lucrărilor agricole și obținerea unor recolte mari de cereale."
              },
              {
                id: "II.E.2",
                prompt: "2. Precizaţi numele a două unități / subunități de relief, pe care le străbate sau le delimitează râul marcat, pe hartă, cu numărul 8.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "Se acordă 2p, câte 1p pentru fiecare unitate / subunitate de relief, pe care o străbate sau o delimitează râul Jiu.",
                modelAnswer: "Subcarpații Getici și Podișul Getic (sau Câmpia Olteniei / Câmpia Română, Grupa Parâng, Grupa Retezat-Godeanu)."
              }
            ]
          }
        ]
      },
      III: {
        title: "SUBIECTUL al III-lea",
        maxPoints: 30,
        chartImage: "assets/images/2026-var-01/chart.png",
        chartCaption: "Reprezentarea grafică de mai jos se referă la subiectul III A-B și prezintă producția de ulei de măsline în principalele state europene producătoare, pentru anii de recoltă 2019-2020 și 2022-2023. (Sursa: International Olive Council)",
        sections: [
          {
            letter: "A",
            instruction: "Precizați:",
            maxPoints: 4,
            items: [
              {
                id: "III.A.1",
                prompt: "1. numele statului cu cea mai mare producție de ulei de măsline, în anul de recoltă 2019-2020, precum și valoarea acesteia;",
                type: "multi_short_text",
                points: 2,
                fields: [
                  { label: "Statul", points: 1, acceptedAnswers: ["Spania"] },
                  { label: "Valoarea (tone)", points: 1, numericRange: [1100000, 1140000] }
                ],
                baremText: "Spania – 1p; se acceptă orice valoare cuprinsă între 1.100.000 și 1.140.000 tone – 1p."
              },
              {
                id: "III.A.2",
                prompt: "2. numele statului cu cea mai mică producție de ulei de măsline, în anul de recoltă 2022-2023, precum și valoarea acesteia.",
                type: "multi_short_text",
                points: 2,
                fields: [
                  { label: "Statul", points: 1, acceptedAnswers: ["Portugalia"] },
                  { label: "Valoarea (tone)", points: 1, numericRange: [110000, 140000] }
                ],
                baremText: "Portugalia – 1p; se acceptă orice valoare cuprinsă între 110.000 și 140.000 tone (ha în barem) – 1p."
              }
            ]
          },
          {
            letter: "B",
            instruction: "Analizați reprezentarea grafică și răspundeți la cerințele de mai jos:",
            maxPoints: 6,
            items: [
              {
                id: "III.B.1",
                prompt: "1. Calculați producția de ulei de măsline obținută de statele din Peninsula Iberică în anul de recoltă 2019-2020.",
                type: "short_text",
                points: 2,
                acceptedAnswers: [],
                numericRange: [1220000, 1280000],
                unit: "tone",
                baremText: "se acceptă orice valoare cuprinsă între 1.220.000 și 1.280.000 tone – 2p."
              },
              {
                id: "III.B.2",
                prompt: "2. Calculați diferența dintre producțiile de ulei de măsline din anii de recoltă de pe grafic din Italia.",
                type: "short_text",
                points: 2,
                acceptedAnswers: [],
                numericRange: [100000, 120000],
                unit: "tone",
                baremText: "se acceptă orice valoare cuprinsă între 100.000 și 120.000 tone – 2p."
              },
              {
                id: "III.B.3",
                prompt: "3. Precizați tipul de climă care oferă cele mai bune condiții de creştere şi dezvoltare a culturilor de măslini.",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["mediteraneeană", "mediteraneeana", "subtropicală", "subtropicala", "climă mediteraneeană", "clima mediteraneeana", "climă subtropicală", "clima subtropicala"],
                numericRange: null,
                unit: "",
                baremText: "climă mediteraneeană/subtropicală – 2p."
              }
            ]
          },
          {
            letter: "C",
            instruction: "Pentru Spania, precizaţi numele a:",
            maxPoints: 10,
            items: [
              {
                id: "III.C.1",
                prompt: "1. două state vecine;",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "2 state vecine – 2p (câte 1p pentru fiecare).",
                modelAnswer: "Portugalia și Franța (sau Andorra, Regatul Unit – prin Gibraltar)."
              },
              {
                id: "III.C.2",
                prompt: "2. două unități de relief;",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "2 unități de relief – 2p (câte 1p pentru fiecare).",
                modelAnswer: "Podișul Meseta și Munții Pirinei (sau Cordiliera Betică / Sierra Nevada, Munții Cantabrici, Câmpia Andaluziei, Câmpia Aragonului)."
              },
              {
                id: "III.C.3",
                prompt: "3. două ape curgătoare;",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "2 ape curgătoare – 2p (câte 1p pentru fiecare).",
                modelAnswer: "Ebro și Tajo (sau Duero, Guadalquivir, Guadiana)."
              },
              {
                id: "III.C.4",
                prompt: "4. patru orașe.",
                type: "open_text",
                points: 4,
                pointSteps: [0, 1, 2, 3, 4],
                baremText: "4 orașe – 4p (câte 1p pentru fiecare).",
                modelAnswer: "Madrid, Barcelona, Valencia și Sevilla (sau Bilbao, Zaragoza, Málaga)."
              }
            ]
          },
          {
            letter: "D",
            instruction: "Tabelul de mai jos prezintă numărul navelor care au făcut escală în principalele porturi ale unor state din Uniunea Europeană în anii 2013 și 2023. (Sursa: Eurostat)",
            table: {
              headers: ["Anul", "Finlanda", "Grecia", "Italia", "Malta", "România"],
              rows: [
                ["2013", "32.673", "466.682", "406.488", "22.882", "4.593"],
                ["2023", "23.997", "477.115", "449.131", "45.949", "5.210"]
              ]
            },
            maxPoints: 6,
            items: [
              {
                id: "III.D.1",
                prompt: "1. Precizați numele statului care a avut o dublare a numărului de nave care au făcut escală în intervalul de timp din tabel.",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Malta"],
                numericRange: null,
                unit: "",
                baremText: "Malta – 2p."
              },
              {
                id: "III.D.2",
                prompt: "2. Calculaţi diferența dintre numărul navelor care au făcut escală în anii 2013 și 2023 în porturile din statul care are ieșire la Marea Baltică.",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["8.676 nave", "8.676", "8676", "8676 nave"],
                numericRange: [8676, 8676],
                unit: "nave",
                baremText: "8.676 nave – 2p."
              },
              {
                id: "III.D.3",
                prompt: "3. Calculați cu cât a crescut numărul de nave care au făcut escală în porturile din România în anul 2023 față de anul 2013.",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["617 nave", "617"],
                numericRange: [617, 617],
                unit: "nave",
                baremText: "617 nave – 2p."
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
                prompt: "1. Prezentaţi un avantaj al transporturilor de mărfuri feroviare faţă de transporturile rutiere.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "Se acordă 2p pentru un avantaj al transporturilor de mărfuri feroviare faţă de transporturile rutiere corect prezentat. Pentru răspuns parţial corect/incomplet se acordă 1p. În situația în care candidatul precizează, de exemplu, doar costuri/timp/distanțe/cantități etc., fără însă a prezenta o explicație completă, se acordă 1p.",
                modelAnswer: "Transportul feroviar permite transportarea unei cantități mult mai mari de mărfuri (în special mărfuri grele și voluminoase) pe distanțe lungi, la costuri mai reduse și cu un nivel mai mic de poluare comparativ cu transportul rutier."
              },
              {
                id: "III.E.2",
                prompt: "2. Precizaţi numele celor două state care au aderat la Uniunea Europeană în anul 2007.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "Bulgaria – 1p; România – 1p.",
                modelAnswer: "România și Bulgaria."
              }
            ]
          }
        ]
      }
    }
  },

  // =========================================================================
  // 4. 2026 - Varianta 4 (Sesiunea specială)
  // =========================================================================
  {
    id: "2026-var-04",
    year: 2026,
    session: "Sesiunea specială",
    variant: "Varianta 4",
    pdfSubject: "assets/pdfs/E_d_geografie_2026_var_04_LRO.pdf",
    pdfBarem: "assets/pdfs/E_d_geografie_2026_bar_04_LRO.pdf",
    subjects: {
      I: {
        title: "SUBIECTUL I",
        maxPoints: 30,
        mapImage: "assets/images/2026-var-04/map_eu.png",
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
                acceptedAnswers: ["Polonia"],
                numericRange: null,
                unit: "",
                baremText: "25 – Polonia (2p)"
              },
              {
                id: "I.A.2",
                prompt: "2. numele oraşului-capitală marcat, pe hartă, cu numărul 1.",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Madrid"],
                numericRange: null,
                unit: "",
                baremText: "1 – Madrid (2p)"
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
                acceptedAnswers: ["Moscova"],
                numericRange: null,
                unit: "",
                baremText: "10 – Moscova (2p)"
              },
              {
                id: "I.B.2",
                prompt: "2. Statul marcat, pe hartă, cu numărul 16 se numește ...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Serbia"],
                numericRange: null,
                unit: "",
                baremText: "16 – Serbia (2p)"
              },
              {
                id: "I.B.3",
                prompt: "3. Orașele Bălți, Tighina și Chișinău se află în statul marcat, pe hartă, cu numărul ...",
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
                prompt: "1. Orașul-capitală Oslo este marcat, pe hartă, cu numărul:",
                type: "mcq",
                points: 2,
                options: { a: "5", b: "9", c: "11", d: "14" },
                correctOption: "d",
                baremText: "d (2p)"
              },
              {
                id: "I.C.2",
                prompt: "2. Orașul-capitală marcat, pe hartă, cu numărul 6 se numește:",
                type: "mcq",
                points: 2,
                options: { a: "Amsterdam", b: "Bruxelles", c: "Copenhaga", d: "Luxembourg" },
                correctOption: "a",
                baremText: "a (2p)"
              },
              {
                id: "I.C.3",
                prompt: "3. Vegetația de stepă numită pustă este caracteristică statului al cărui oraș-capitală este marcat, pe hartă, cu numărul:",
                type: "mcq",
                points: 2,
                options: { a: "4", b: "5", c: "11", d: "14" },
                correctOption: "a",
                baremText: "a (2p)"
              },
              {
                id: "I.C.4",
                prompt: "4. Statul marcat, pe hartă, cu numărul 19 se numește:",
                type: "mcq",
                points: 2,
                options: { a: "Belarus", b: "Estonia", c: "Letonia", d: "Lituania" },
                correctOption: "a",
                baremText: "a (2p)"
              },
              {
                id: "I.C.5",
                prompt: "5. Fluviul Tamisa străbate teritoriul statului marcat, pe hartă, cu numărul:",
                type: "mcq",
                points: 2,
                options: { a: "18", b: "19", c: "22", d: "23" },
                correctOption: "d",
                baremText: "d (2p)"
              }
            ]
          },
          {
            letter: "D",
            instruction: "Prezentați trei deosebiri între clima statului marcat, pe hartă, cu numărul 20 şi clima statului marcat, pe hartă, cu numărul 24.",
            notes: [
              "Nota 1: Deosebirile se pot referi la oricare dintre următoarele elemente de climă: factori genetici, tip de climă, temperaturi medii anuale/vara/iarna, amplitudine termică, precipitaţii medii anuale/vara/iarna, vânturi cu frecvenţă ridicată, alte aspecte climatice.",
              "Nota 2: Punctajul complet va fi acordat numai dacă deosebirile vor fi prezentate comparativ şi nu separat.",
              "Nota 3: Nu este necesară precizarea numelor statelor, se poate face referire la statele respective cu numerele cu care sunt marcate pe hartă."
            ],
            maxPoints: 6,
            items: [
              {
                id: "I.D",
                prompt: "Prezentați cele trei deosebiri comparative între clima statului 20 și clima statului 24:",
                type: "open_text",
                points: 6,
                pointSteps: [0, 1, 2, 3, 4, 5, 6],
                baremText: "Se acordă câte 2p pentru fiecare deosebire corect prezentată între clima statului marcat, pe hartă, cu numărul 20 (Islanda) şi clima statului marcat, pe hartă, cu numărul 24 (Grecia). Pentru prezentarea separată se acordă jumătate de punctaj. Pentru răspuns parţial corect/incomplet se acordă câte 1p.",
                modelAnswer: "1. Tipul de climă: în statul 20 (Islanda) predomină clima subpolară, în timp ce în statul 24 (Grecia) predomină clima mediteraneeană (subtropicală).\n2. Temperaturile medii anuale: în statul 20 temperaturile medii anuale sunt scăzute (0–5°C), comparativ cu statul 24, unde temperaturile medii anuale sunt ridicate (16–20°C).\n3. Precipitațiile: în statul 20 precipitațiile cad pe tot parcursul anului (în special în sud, influențat de Curentul Atlanticului de Nord, 800–1500 mm/an), pe când în statul 24 precipitațiile sunt mai reduse (400–700 mm/an) și cad preponderent iarna, verile fiind calde și secetoase."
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
                prompt: "1. Explicați faptul că în statul marcat, pe hartă, cu numărul 22 densitatea populației este redusă.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "Se acordă 2p pentru o explicație corectă. Pentru răspuns parţial corect/incomplet se acordă 1p. În situația în care candidatul precizează, de exemplu, doar relief /climă etc., fără însă a prezenta o explicație completă, se acordă 1p.",
                modelAnswer: "În statul 22 (Suedia), poziția la latitudini nordice mari determină o climă rece (temperat-rece și subpolară în nord), iar relieful muntos din vest (Alpii Scandinaviei) și suprafețele întinse de păduri de conifere limitează locuirea, populația concentrându-se în partea sudică."
              },
              {
                id: "I.E.2",
                prompt: "2. Precizați numele a două orașe din statul marcat, pe hartă, cu numărul 21.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "Se acordă 2p, câte 1p pentru fiecare oraș din Portugalia corect precizat.",
                modelAnswer: "Lisabona și Porto (sau Coimbra, Braga, Faro)."
              }
            ]
          }
        ]
      },
      II: {
        title: "SUBIECTUL al II-lea",
        maxPoints: 30,
        mapImage: "assets/images/2026-var-04/map_ro.png",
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
                acceptedAnswers: ["Craiova"],
                numericRange: null,
                unit: "",
                baremText: "6 – Craiova (2p)"
              },
              {
                id: "II.A.2",
                prompt: "2. numele râului marcat, pe hartă, cu numărul 11.",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Bistrița", "Bistrita"],
                numericRange: null,
                unit: "",
                baremText: "11 – Bistrița (2p)"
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
                prompt: "2. Gaz metan se exploatează din subsolul subunității de relief marcate, pe hartă, cu numărul ...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["15"],
                numericRange: [15, 15],
                unit: "",
                baremText: "15 (2p)"
              },
              {
                id: "II.B.3",
                prompt: "3. Orașul marcat, pe hartă, cu numărul 4 se numește ...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Sibiu"],
                numericRange: null,
                unit: "",
                baremText: "4 – Sibiu (2p)"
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
                options: { a: "Bega", b: "Crișul Alb", c: "Mureș", d: "Timiș" },
                correctOption: "a",
                baremText: "a (2p)"
              },
              {
                id: "II.C.2",
                prompt: "2. Munți formați în orogeneza hercinică există în unitatea de relief marcată, pe hartă, cu numărul:",
                type: "mcq",
                points: 2,
                options: { a: "14", b: "17", c: "19", d: "20" },
                correctOption: "d",
                baremText: "d (2p)"
              },
              {
                id: "II.C.3",
                prompt: "3. Influențe climatice oceanice pătrund în subunitatea de relief marcată, pe hartă, cu numărul:",
                type: "mcq",
                points: 2,
                options: { a: "14", b: "16", c: "17", d: "18" },
                correctOption: "b",
                baremText: "b (2p)"
              },
              {
                id: "II.C.4",
                prompt: "4. Râul marcat, pe hartă, cu numărul 10 se numește:",
                type: "mcq",
                points: 2,
                options: { a: "Barcău", b: "Crișul Repede", c: "Someșul Mare", d: "Someșul Mic" },
                correctOption: "d",
                baremText: "d (2p)"
              },
              {
                id: "II.C.5",
                prompt: "5. Orașul marcat, pe hartă, cu numărul 5 se numește:",
                type: "mcq",
                points: 2,
                options: { a: "Alexandria", b: "București", c: "Călărași", d: "Giurgiu" },
                correctOption: "a",
                baremText: "a (2p)"
              }
            ]
          },
          {
            letter: "D",
            instruction: "Prezentați trei deosebiri între relieful subunităţii marcate, pe hartă, cu numărul 13 şi relieful subunităţii marcate, pe hartă, cu numărul 18.",
            notes: [
              "Nota 1: Deosebirile se pot referi la oricare dintre următoarele aspecte ale reliefului: mod de formare, categorii/tipuri de roci pe care s-a format relieful, altitudini, gradul de fragmentare, trepte de relief, tipuri genetice de relief, orientarea culmilor şi a văilor principale, dispunerea depresiunilor, alte aspecte specifice ale reliefului.",
              "Nota 2: Punctajul complet va fi acordat numai dacă cele trei deosebiri vor fi prezentate comparativ şi nu separat.",
              "Nota 3: Nu este necesară precizarea numelor subunităților de relief, se poate face referire la subunităţile de relief respective cu numerele cu care sunt marcate pe hartă."
            ],
            maxPoints: 6,
            items: [
              {
                id: "II.D",
                prompt: "Prezentați cele trei deosebiri comparative între relieful subunității 13 și relieful subunității 18:",
                type: "open_text",
                points: 6,
                pointSteps: [0, 1, 2, 3, 4, 5, 6],
                baremText: "Se acordă câte 2p pentru fiecare deosebire corect prezentată între relieful subunităţii marcate, pe hartă, cu numărul 13 (Grupa Parâng) şi relieful subunităţii marcate, pe hartă, cu numărul 18 (Câmpia Moldovei/Jijiei). Pentru tratarea separată se acordă jumătate din punctaj. Pentru răspuns parţial corect/incomplet se acordă câte 1p.",
                modelAnswer: "1. Mod de formare: subunitatea 13 (Grupa Parâng) s-a format prin încrețirea scoarței terestre în orogeneza alpină, în timp ce subunitatea 18 (Câmpia Moldovei/Jijiei) s-a format prin sedimentare.\n2. Altitudini: în subunitatea 13 altitudinile depășesc 2500 m (2519 m în Vf. Parângu Mare), comparativ cu subunitatea 18, unde altitudinile sunt sub 265 m.\n3. Tipuri genetice de relief: în subunitatea 13 sunt prezente relieful glaciar și relieful carstic (peșteri, chei), pe când în subunitatea 18 predomină relieful structural (cueste) și colinar-fluvial cu alunecări de teren."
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
                prompt: "1. Prezentați o cauză a reducerii suprafețelor ocupate cu vegetație de stepă şi silvostepă din subunitatea de relief marcată, pe hartă, cu numărul 17.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "Se acordă 2p pentru o cauză corect prezentată. Pentru răspuns parţial corect/incomplet se acordă 1p. În situația în care candidatul precizează, de exemplu, doar agricultură/relief/soluri/climă/precipitații etc., fără însă a prezenta cauza complet, se acordă 1p.",
                modelAnswer: "Desțelenirea pe scară largă a terenurilor plane cu soluri foarte fertile (cernoziomuri) din subunitatea 17 (sectorul estic al Câmpiei Române) pentru transformarea lor în terenuri arabile cultivate cu cereale și plante tehnice a determinat reducerea drastică a vegetației naturale de stepă și silvostepă."
              },
              {
                id: "II.E.2",
                prompt: "2. Precizați numele a două orașe-reședință de județ străbătute de râul marcat, pe hartă, cu numărul 12.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "Se acordă 2p, câte 1p pentru fiecare oraș-reședință de județ străbătut de râul Olt.",
                modelAnswer: "Râmnicu Vâlcea și Slatina (sau Miercurea Ciuc, Sfântu Gheorghe)."
              }
            ]
          }
        ]
      },
      III: {
        title: "SUBIECTUL al III-lea",
        maxPoints: 30,
        chartImage: "assets/images/2026-var-04/chart.png",
        chartCaption: "Reprezentarea grafică de mai jos se referă la subiectul III A-B și prezintă temperatura și precipitațiile medii lunare de la stația meteorologică din orașul Nantes, din vestul Franței. (Sursa: Global Historical Climatology Network)",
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
                  { label: "Valoarea (°C)", points: 1, numericRange: [18.5, 19.5] },
                  { label: "Luna", points: 1, acceptedAnswers: ["iulie", "VII", "7"] }
                ],
                baremText: "se acceptă orice valoare cuprinsă între 18,5°C și 19,5°C – 1p; iulie / VII – 1p."
              },
              {
                id: "III.A.2",
                prompt: "2. valoarea maximă a cantității de precipitații medii lunare, precum și luna în care se înregistrează.",
                type: "multi_short_text",
                points: 2,
                fields: [
                  { label: "Valoarea (mm)", points: 1, numericRange: [86, 89] },
                  { label: "Luna", points: 1, acceptedAnswers: ["noiembrie", "XI", "11"] }
                ],
                baremText: "se acceptă orice valoare cuprinsă între 86 mm și 89 mm – 1p; noiembrie / XI – 1p."
              }
            ]
          },
          {
            letter: "B",
            instruction: "Analizați reprezentarea grafică și răspundeți la cerințele de mai jos:",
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
                baremText: "se acceptă orice valoare cuprinsă între 13°C și 15°C – 2p."
              },
              {
                id: "III.B.2",
                prompt: "2. Precizați tipul de climă în care se află orașul Nantes.",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["climă temperat-oceanică", "clima temperat-oceanica", "temperat-oceanică", "temperat-oceanica", "temperat oceanică", "temperat oceanica", "oceanică", "oceanica"],
                numericRange: null,
                unit: "",
                baremText: "climă temperat-oceanică – 2p."
              },
              {
                id: "III.B.3",
                prompt: "3. Explicați cantitatea relativ mare de precipitații ce se înregistrează la această stație meteorologică.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "Se acordă 2p pentru o explicație corect prezentată. Pentru răspuns parţial corect/incomplet se acordă 1p. În situația în care candidatul precizează, de exemplu, doar poziția geografică/Oceanul Atlantic/tipul de climă/vânturile de vest etc., fără însă a prezenta o explicație completă, se acordă 1p.",
                modelAnswer: "Poziția orașului Nantes în vestul Franței, în apropierea Oceanului Atlantic, face ca acesta să fie expus permanent maselor de aer umed aduse de vânturile de vest, care generează precipitații bogate și relativ uniform distribuite pe tot parcursul anului."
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
                prompt: "1. numele a două insule care aparțin Italiei;",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "2 insule care aparțin Italiei – 2p (câte 1p pentru fiecare).",
                modelAnswer: "Sicilia și Sardinia (sau Elba, Capri)."
              },
              {
                id: "III.C.2",
                prompt: "2. numele a două unități de relief;",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "2 unități de relief – 2p (câte 1p pentru fiecare).",
                modelAnswer: "Munții Apenini și Câmpia Padului (sau Munții Alpi)."
              },
              {
                id: "III.C.3",
                prompt: "3. numele a două ape curgătoare;",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "2 ape curgătoare – 2p (câte 1p pentru fiecare).",
                modelAnswer: "Pad (Po) și Tibru (sau Adige, Arno)."
              },
              {
                id: "III.C.4",
                prompt: "4. numele a trei orașe;",
                type: "open_text",
                points: 3,
                pointSteps: [0, 1, 2, 3],
                baremText: "3 orașe – 3p (câte 1p pentru fiecare).",
                modelAnswer: "Roma, Milano și Napoli (sau Torino, Veneția, Florența, Palermo)."
              },
              {
                id: "III.C.5",
                prompt: "5. un tip de vegetație.",
                type: "short_text",
                points: 1,
                acceptedAnswers: ["mediteraneeană", "mediteraneeana", "vegetație mediteraneeană", "vegetatie mediteraneeana", "maquis", "garriga", "păduri de foioase", "paduri de foioase", "păduri de conifere", "paduri de conifere", "vegetație alpină", "vegetatie alpina"],
                numericRange: null,
                unit: "",
                baremText: "un tip de vegetație – 1p."
              }
            ]
          },
          {
            letter: "D",
            instruction: "Tabelul de mai jos prezintă suprafața împădurită a două state din Uniunea Europeană, în anii 2010 și 2020. (Sursa: Eurostat)",
            table: {
              headers: ["Statul", "anul 2010", "anul 2020"],
              rows: [
                ["Finlanda", "22.242 ha", "22.409 ha"],
                ["Austria", "3.863 ha", "3.899 ha"]
              ]
            },
            maxPoints: 6,
            items: [
              {
                id: "III.D.1",
                prompt: "1. Pentru Finlanda, calculați diferența dintre suprafața împădurită în anul 2010 și cea din anul 2020.",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["167 ha", "167"],
                numericRange: [167, 167],
                unit: "ha",
                baremText: "167 ha – 2p."
              },
              {
                id: "III.D.2",
                prompt: "2. Pentru Austria, calculați diferența dintre suprafața împădurită în anul 2010 și cea din anul 2020.",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["36 ha", "36"],
                numericRange: [36, 36],
                unit: "ha",
                baremText: "36 ha – 2p."
              },
              {
                id: "III.D.3",
                prompt: "3. Prezentați un factor natural care determină suprafața extinsă a pădurilor în Finlanda.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "Se acordă 2p pentru un factor natural corect prezentat. Pentru răspuns parţial corect/incomplet se acordă 1p. În situația în care candidatul precizează, de exemplu, doar poziția geografică/climă etc., fără însă a prezenta complet factorul natural, se acordă 1p.",
                modelAnswer: "Clima temperat-rece (boreală), cu ierni lungi, veri răcoroase și precipitații suficiente, împreună cu solurile podzolice acide, creează condiții optime pentru dezvoltarea întinsă a pădurilor de conifere (taigaua)."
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
                prompt: "1. Prezentați o cauză care explică lipsa viețuitoarelor în stratul de adâncime al apelor Mării Negre.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "Se acordă 2p pentru o cauză corect prezentată. Pentru răspuns parţial corect/incomplet se acordă 1p. În situația în care candidatul precizează, de exemplu, doar lipsă oxigen/hidrogen sulfurat etc., fără însă a prezenta cauza complet, se acordă 1p.",
                modelAnswer: "Lipsa curenților verticali în Marea Neagră împiedică oxigenarea stratului de adâncime (sub 180–200 m), unde se acumulează cantități mari de hidrogen sulfurat (H2S) toxic, făcând imposibilă existența viețuitoarelor (cu excepția bacteriilor anaerobe)."
              },
              {
                id: "III.E.2",
                prompt: "2. Precizați numele a două orașe-port românești la Marea Neagră.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "Se acordă 2p, câte 1p pentru fiecare oraș-port românesc la Marea Neagră.",
                modelAnswer: "Constanța și Mangalia (sau Năvodari/Midia, Sulina)."
              }
            ]
          }
        ]
      }
    }
  },

  // =========================================================================
  // 5. 2026 - Simulare națională
  // =========================================================================
  {
    id: "2026-simulare",
    year: 2026,
    session: "Simulare națională",
    variant: "Simulare",
    pdfSubject: "assets/pdfs/E_d_geografie_2026_var_simulare_LRO.pdf",
    pdfBarem: "assets/pdfs/E_d_geografie_2026_bar_simulare_LRO.pdf",
    subjects: {
      I: {
        title: "SUBIECTUL I",
        maxPoints: 30,
        mapImage: "assets/images/2026-simulare/map_eu.png",
        mapCaption: "Harta de mai sus se referă la subiectul I A – E. Pe hartă sunt marcate oraşe-capitală cu numere de la 1 la 15 și state cu numere de la 16 la 25.",
        sections: [
          {
            letter: "A",
            instruction: "Precizaţi:",
            maxPoints: 4,
            items: [
              {
                id: "I.A.1",
                prompt: "1. numele statului marcat, pe hartă, cu numărul 21;",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Portugalia"],
                numericRange: null,
                unit: "",
                baremText: "21 – Portugalia (2p)"
              },
              {
                id: "I.A.2",
                prompt: "2. numele oraşului-capitală marcat, pe hartă, cu numărul 9.",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Sofia"],
                numericRange: null,
                unit: "",
                baremText: "9 – Sofia (2p)"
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
                prompt: "1. Orașul-capitală marcat, pe hartă, cu numărul 12 se numește ...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Moscova"],
                numericRange: null,
                unit: "",
                baremText: "12 – Moscova (2p)"
              },
              {
                id: "I.B.2",
                prompt: "2. Statul marcat, pe hartă, cu numărul 18 se numește ...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Austria"],
                numericRange: null,
                unit: "",
                baremText: "18 – Austria (2p)"
              },
              {
                id: "I.B.3",
                prompt: "3. Orașul-capitală Vilnius este marcat, pe hartă, cu numărul ...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["3"],
                numericRange: [3, 3],
                unit: "",
                baremText: "3 (2p)"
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
                prompt: "1. Orașul-capitală Roma este marcat, pe hartă, cu numărul:",
                type: "mcq",
                points: 2,
                options: { a: "1", b: "2", c: "6", d: "8" },
                correctOption: "a",
                baremText: "a (2p)"
              },
              {
                id: "I.C.2",
                prompt: "2. Fluviul Nipru străbate orașul-capitală marcat, pe hartă, cu numărul:",
                type: "mcq",
                points: 2,
                options: { a: "5", b: "11", c: "13", d: "15" },
                correctOption: "a",
                baremText: "a (2p)"
              },
              {
                id: "I.C.3",
                prompt: "3. Munții Alpi și Munții Pirinei se găsesc pe teritoriul statului marcat, pe hartă, cu numărul:",
                type: "mcq",
                points: 2,
                options: { a: "18", b: "20", c: "24", d: "25" },
                correctOption: "c",
                baremText: "c (2p)"
              },
              {
                id: "I.C.4",
                prompt: "4. Statul marcat, pe hartă, cu numărul 22 se numește:",
                type: "mcq",
                points: 2,
                options: { a: "Belarus", b: "Finlanda", c: "Letonia", d: "Lituania" },
                correctOption: "a",
                baremText: "a (2p)"
              },
              {
                id: "I.C.5",
                prompt: "5. Orașul-capitală marcat, pe hartă, cu numărul 7 se numește:",
                type: "mcq",
                points: 2,
                options: { a: "Amsterdam", b: "Bruxelles", c: "Luxembourg", d: "Oslo" },
                correctOption: "b",
                baremText: "b (2p)"
              }
            ]
          },
          {
            letter: "D",
            instruction: "Prezentați trei deosebiri între clima statului marcat, pe hartă, cu numărul 16 şi clima statului marcat, pe hartă, cu numărul 20.",
            notes: [
              "Nota 1: Deosebirile se pot referi la oricare dintre următoarele elemente de climă: factori genetici, tip de climă, temperaturi medii anuale/vara/iarna, amplitudine termică, precipitaţii medii anuale/vara/iarna, vânturi cu frecvenţă ridicată, alte aspecte climatice.",
              "Nota 2: Punctajul complet va fi acordat numai dacă deosebirile vor fi prezentate comparativ şi nu separat.",
              "Nota 3: Nu este necesară precizarea numelor statelor, se poate face referire la statele respective cu numerele cu care sunt marcate pe hartă."
            ],
            maxPoints: 6,
            items: [
              {
                id: "I.D",
                prompt: "Prezentați cele trei deosebiri comparative între clima statului 16 și clima statului 20:",
                type: "open_text",
                points: 6,
                pointSteps: [0, 1, 2, 3, 4, 5, 6],
                baremText: "Se acordă câte 2p pentru fiecare deosebire corect prezentată între clima statului marcat, pe hartă, cu numărul 16 (Grecia) şi clima statului marcat, pe hartă, cu numărul 20 (Irlanda). Pentru prezentarea separată se acordă jumătate de punctaj. Pentru răspuns parţial corect/incomplet se acordă câte 1p.",
                modelAnswer: "1. Tipul de climă: în statul 16 (Grecia) predomină clima mediteraneeană (subtropicală), în timp ce în statul 20 (Irlanda) predomină clima temperat-oceanică.\n2. Cantitatea și regimul precipitațiilor: în statul 16 precipitațiile sunt mai reduse (400–700 mm/an) și cad mai ales iarna, verile fiind secetoase, comparativ cu statul 20, unde precipitațiile sunt bogate (1000–1500 mm/an) și cad uniform pe tot parcursul anului.\n3. Temperaturile medii anuale: în statul 16 temperaturile medii anuale sunt ridicate (16–20°C), cu veri fierbinți, pe când în statul 20 temperaturile medii anuale sunt mai scăzute (9–11°C), cu veri răcoroase."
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
                prompt: "1. Prezentaţi o cauza a suprafețelor reduse ocupate de culturi agricole în statul marcat, pe hartă, cu numărul 25.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "Se acordă 2p pentru o cauză corect prezentată. Pentru răspuns parţial corect/incomplet se acordă 1p. În situația în care candidatul precizează, de exemplu, doar relief/climă/vegetație/soluri etc., fără însă a prezenta o explicație completă, se acordă 1p.",
                modelAnswer: "În statul 25 (Suedia), clima temperat-rece și subpolară din cea mai mare parte a teritoriului (cu sezon de vegetație scurt), precum și solurile podzolice acide și suprafețele întinse ocupate de păduri de conifere limitează extinderea terenurilor arabile."
              },
              {
                id: "I.E.2",
                prompt: "2. Precizați două orașe din statul marcat, pe hartă, cu numărul 23.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "Se acordă 2p, câte 1p pentru fiecare oraș din Ungaria corect precizat.",
                modelAnswer: "Budapesta și Debrecen (sau Szeged, Pécs, Győr, Miskolc)."
              }
            ]
          }
        ]
      },
      II: {
        title: "SUBIECTUL al II-lea",
        maxPoints: 30,
        mapImage: "assets/images/2026-simulare/map_ro.png",
        mapCaption: "Harta de mai sus se referă la subiectul II A – E. Pe hartă sunt marcate oraşe cu numere de la 1 la 6, râuri cu numere de la 7 la 12 și unităţi/subunități de relief cu numere de la 13 la 20.",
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
                acceptedAnswers: ["Suceava"],
                numericRange: null,
                unit: "",
                baremText: "1 – Suceava (2p)"
              },
              {
                id: "II.A.2",
                prompt: "2. numele râului marcat, pe hartă, cu numărul 10.",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Bistrița", "Bistrita"],
                numericRange: null,
                unit: "",
                baremText: "10 – Bistrița (2p)"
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
                prompt: "1. Orașul marcat, pe hartă, cu numărul 4 se numește ...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Timișoara", "Timisoara"],
                numericRange: null,
                unit: "",
                baremText: "4 – Timișoara (2p)"
              },
              {
                id: "II.B.2",
                prompt: "2. Orașul – capitală București este traversat de râul marcat, pe hartă, cu numărul ...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["9"],
                numericRange: [9, 9],
                unit: "",
                baremText: "9 (2p)"
              },
              {
                id: "II.B.3",
                prompt: "3. Orașul Buzău este marcat, pe hartă, cu numărul ...",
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
                id: "II.C.1",
                prompt: "1. Orașul marcat, pe hartă, cu numărul 2 se numește:",
                type: "mcq",
                points: 2,
                options: { a: "Baia Mare", b: "Cluj-Napoca", c: "Satu Mare", d: "Zalău" },
                correctOption: "a",
                baremText: "a (2p)"
              },
              {
                id: "II.C.2",
                prompt: "2. Zăcăminte de gaz metan se exploatează în subunitatea de relief marcată, pe hartă, cu numărul:",
                type: "mcq",
                points: 2,
                options: { a: "14", b: "16", c: "19", d: "20" },
                correctOption: "a",
                baremText: "a (2p)"
              },
              {
                id: "II.C.3",
                prompt: "3. Influențe climatice submediteraneene pătrund în unitatea de relief marcată, pe hartă, cu numărul:",
                type: "mcq",
                points: 2,
                options: { a: "13", b: "14", c: "16", d: "19" },
                correctOption: "c",
                baremText: "c (2p)"
              },
              {
                id: "II.C.4",
                prompt: "4. A apărut în antichitate cu numele de Tomis, orașul marcat, pe hartă, cu numărul:",
                type: "mcq",
                points: 2,
                options: { a: "1", b: "3", c: "4", d: "5" },
                correctOption: "b",
                baremText: "b (2p)"
              },
              {
                id: "II.C.5",
                prompt: "5. Brațul Dunării marcat, pe hartă, cu numărul 12 se numește:",
                type: "mcq",
                points: 2,
                options: { a: "Borcea", b: "Chilia", c: "Sfântu Gheorghe", d: "Sulina" },
                correctOption: "d",
                baremText: "d (2p)"
              }
            ]
          },
          {
            letter: "D",
            instruction: "Prezentați trei deosebiri între relieful subunităţii marcate, pe hartă, cu numărul 15 şi relieful subunităţii marcate, pe hartă, cu numărul 17.",
            notes: [
              "Nota 1: Deosebirile se pot referi la oricare dintre următoarele aspecte ale reliefului: mod de formare, categorii/tipuri de roci pe care s-a format relieful, altitudini, gradul de fragmentare, trepte de relief, tipuri genetice de relief, orientarea culmilor şi a văilor principale, dispunerea depresiunilor, alte aspecte specifice ale reliefului.",
              "Nota 2: Punctajul complet va fi acordat numai dacă cele trei deosebiri vor fi prezentate comparativ şi nu separat.",
              "Nota 3: Nu este necesară precizarea numelor subunităților de relief, se poate face referire la subunităţile de relief respective cu numerele cu care sunt marcate pe hartă."
            ],
            maxPoints: 6,
            items: [
              {
                id: "II.D",
                prompt: "Prezentați cele trei deosebiri comparative între relieful subunității 15 și relieful subunității 17:",
                type: "open_text",
                points: 6,
                pointSteps: [0, 1, 2, 3, 4, 5, 6],
                baremText: "Se acordă câte 2p pentru fiecare deosebire corect prezentată între relieful subunităţii marcate, pe hartă, cu numărul 15 (Câmpia Olteniei) şi relieful subunităţii marcate, pe hartă, cu numărul 17 (Carpații Curburii/Grupa Sudică a Carpaților Orientali). Pentru tratarea separată se acordă jumătate din punctaj. Pentru răspuns parţial corect/incomplet se acordă câte 1p.",
                modelAnswer: "1. Mod de formare: subunitatea 15 (Câmpia Olteniei) s-a format prin sedimentare (depuneri fluvio-lacustre), în timp ce subunitatea 17 (Carpații Curburii) s-a format prin încrețirea scoarței terestre în orogeneza alpină.\n2. Altitudini: în subunitatea 15 altitudinile sunt reduse (sub 200 m), comparativ cu subunitatea 17, unde altitudinile ajung până la 1954 m (Vf. Ciucaș).\n3. Tipuri de roci: subunitatea 15 este alcătuită din roci sedimentare neconsolidate (nisipuri, pietrișuri, loess), pe când subunitatea 17 este alcătuită din roci sedimentare cutate (fliș: gresii, conglomerate, marne)."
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
                prompt: "1. Explicaţi absența reliefului glaciar în subunitatea de relief marcată, pe hartă cu numărul 20.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "Se acordă 2p pentru o explicație corectă. Pentru răspuns parţial corect/incomplet se acordă 1p. În situația în care candidatul precizează, de exemplu, altitudine/relief etc., fără a prezenta o explicație completă, se acordă 1p.",
                modelAnswer: "Subunitatea 20 (Munții Apuseni) are altitudini maxime de 1849 m (Vf. Bihor), sub limita zăpezilor persistente din Cuaternar (cca. 1900–2000 m), astfel încât nu s-au putut forma ghețari montani care să sculpteze relief glaciar."
              },
              {
                id: "II.E.2",
                prompt: "2. Precizaţi numele a două oraşe-reşedinţă de judeţ, pe care le străbate râul marcat, pe hartă, cu numărul 11.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "Se acordă 2p, câte 1p pentru fiecare oraș-reședință de județ străbătut de râul Mureș.",
                modelAnswer: "Târgu Mureș și Alba Iulia (sau Deva, Arad)."
              }
            ]
          }
        ]
      },
      III: {
        title: "SUBIECTUL al III-lea",
        maxPoints: 30,
        chartImage: "assets/images/2026-simulare/chart.png",
        chartCaption: "Reprezentarea grafică de mai jos se referă la subiectul III A-B și prezintă suprafața viticolă (teren cultivat cu viță-de-vie) în câteva state europene, în anii 2015 și 2020. (Sursa: Eurostat)",
        sections: [
          {
            letter: "A",
            instruction: "Precizați:",
            maxPoints: 4,
            items: [
              {
                id: "III.A.1",
                prompt: "1. numele statului cu cea mai mare suprafață viticolă în anul 2015 și valoarea acesteia;",
                type: "multi_short_text",
                points: 2,
                fields: [
                  { label: "Statul", points: 1, acceptedAnswers: ["Spania"] },
                  { label: "Valoarea (ha)", points: 1, numericRange: [900000, 950000] }
                ],
                baremText: "Spania – 1p; se acceptă orice valoare cuprinsă între 900.000 și 950.000 ha – 1p."
              },
              {
                id: "III.A.2",
                prompt: "2. numele statului cu cea mai mică suprafață viticolă în anul 2020 și valoarea acesteia.",
                type: "multi_short_text",
                points: 2,
                fields: [
                  { label: "Statul", points: 1, acceptedAnswers: ["Ungaria"] },
                  { label: "Valoarea (ha)", points: 1, numericRange: [50000, 70000] }
                ],
                baremText: "Ungaria – 1p; se acceptă orice valoare cuprinsă între 50.000 și 70.000 ha – 1p."
              }
            ]
          },
          {
            letter: "B",
            instruction: "Analizați reprezentarea grafică și răspundeți la cerințele de mai jos:",
            maxPoints: 6,
            items: [
              {
                id: "III.B.1",
                prompt: "1. Precizați numele statului care a înregistrat o creștere a suprafeței viticole în perioada dată.",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Italia"],
                numericRange: null,
                unit: "",
                baremText: "Italia – 2p."
              },
              {
                id: "III.B.2",
                prompt: "2. Calculați diferența dintre suprafețele viticole din Franța și din România în anul 2020.",
                type: "short_text",
                points: 2,
                acceptedAnswers: [],
                numericRange: [610000, 630000],
                unit: "ha",
                baremText: "se acceptă orice valoare cuprinsă între 610.000 și 630.000 ha – 2p."
              },
              {
                id: "III.B.3",
                prompt: "3. Pentru România, precizați numele unei unități de relief în care se cultivă viță de vie pe suprafețe mari.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "Se acordă 2p pentru o unitate sau subunitate de relief din România în care se cultivă viță de vie pe suprafețe mari.",
                modelAnswer: "Subcarpații de Curbură (sau Podișul Moldovei, Podișul Dobrogei, Podișul Târnavelor, Dealurile de Vest, Câmpia Olteniei)."
              }
            ]
          },
          {
            letter: "C",
            instruction: "Pentru Serbia, precizaţi numele a:",
            maxPoints: 10,
            items: [
              {
                id: "III.C.1",
                prompt: "1. trei state vecine;",
                type: "open_text",
                points: 3,
                pointSteps: [0, 1, 2, 3],
                baremText: "3 state vecine – 3p (câte 1p pentru fiecare).",
                modelAnswer: "România, Ungaria și Bulgaria (sau Croația, Bosnia și Herțegovina, Muntenegru, Macedonia de Nord)."
              },
              {
                id: "III.C.2",
                prompt: "2. două unități de relief;",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "2 unități de relief – 2p (câte 1p pentru fiecare).",
                modelAnswer: "Câmpia Panonică (Voivodina) și Alpii Dinarici (sau Munții Balcani / Stara Planina, Munții Carpați)."
              },
              {
                id: "III.C.3",
                prompt: "3. două ape curgătoare;",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "2 ape curgătoare – 2p (câte 1p pentru fiecare).",
                modelAnswer: "Dunărea și Sava (sau Tisa, Morava, Drina)."
              },
              {
                id: "III.C.4",
                prompt: "4. trei orașe.",
                type: "open_text",
                points: 3,
                pointSteps: [0, 1, 2, 3],
                baremText: "3 orașe – 3p (câte 1p pentru fiecare).",
                modelAnswer: "Belgrad, Novi Sad și Niš (sau Subotica, Kragujevac)."
              }
            ]
          },
          {
            letter: "D",
            instruction: "Tabelul de mai jos prezintă procentul (%) populației urbane din populația totală, în câteva state europene, la nivelul anului 2023. (Sursa: Banca Mondială)",
            table: {
              headers: ["", "Belgia", "Bulgaria", "România", "Slovacia", "Suedia"],
              rows: [
                ["Procentul (%) populației urbane", "98%", "77%", "55%", "54%", "89%"]
              ]
            },
            maxPoints: 6,
            items: [
              {
                id: "III.D.1",
                prompt: "1. Precizați numele statului cu cel mai mic procent al populației rurale din populația totală.",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Belgia"],
                numericRange: null,
                unit: "",
                baremText: "Belgia – 2p."
              },
              {
                id: "III.D.2",
                prompt: "2. Calculaţi procentul populației rurale din Suedia.",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["11%", "11"],
                numericRange: [11, 11],
                unit: "%",
                baremText: "11% – 2p."
              },
              {
                id: "III.D.3",
                prompt: "3. Calculaţi diferența dintre procentele populației urbane din Bulgaria și din România.",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["22%", "22"],
                numericRange: [22, 22],
                unit: "%",
                baremText: "22% – 2p."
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
                prompt: "1. Prezentați un factor natural care a contribuit la dezvoltarea turismului în Delta Dunării.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "Se acordă 2p pentru un factor natural corect prezentat. Pentru răspuns parţial corect/incomplet se acordă 1p. În situația în care candidatul precizează, de exemplu, doar peisaje/climă/brațele Dunării/canale/lacuri/vegetație/faună etc., fără a prezenta o explicație completă, se acordă 1p.",
                modelAnswer: "Biodiversitatea unică în Europa (peste 300 de specii de păsări, inclusiv pelicani, numeroase specii de pești și păduri subtropicale precum Pădurea Letea) atrage turiști pasionați de ecoturism, observarea păsărilor (birdwatching) și pescuit sportiv."
              },
              {
                id: "III.E.2",
                prompt: "2. Precizați numele a două obiective turistice din Carpații Meridionali.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "Se acordă 2p, câte 1p pentru fiecare obiectiv turistic din Carpații Meridionali al cărui nume este corect precizat. Exemplu de răspuns: Vârful Moldoveanu, Lacul Bâlea, nume de peșteri, cascade, chei/defilee, șosele de altitudine, parcuri naționale/naturale/rezervații etc.",
                modelAnswer: "Lacul Bâlea și Transfăgărășanul (sau Sfinxul și Babele din Bucegi, Parcul Național Retezat, Peștera Muierilor, Vârful Moldoveanu)."
              }
            ]
          }
        ]
      }
    }
  },

  // =========================================================================
  // 6. 2026 - Model oficial
  // =========================================================================
  {
    id: "2026-model",
    year: 2026,
    session: "Model oficial",
    variant: "Model",
    pdfSubject: "assets/pdfs/E_d_geografie_2026_var_Model.pdf",
    pdfBarem: "assets/pdfs/E_d_geografie_2026_bar_Model.pdf",
    subjects: {
      I: {
        title: "SUBIECTUL I",
        maxPoints: 30,
        mapImage: "assets/images/2026-model/map_eu.png",
        mapCaption: "Harta de mai sus se referă la subiectul I A – E. Pe hartă sunt marcate oraşe-capitală cu numere de la 1 la 15 și state cu numere de la 16 la 25.",
        sections: [
          {
            letter: "A",
            instruction: "Precizaţi:",
            maxPoints: 4,
            items: [
              {
                id: "I.A.1",
                prompt: "1. numele statului marcat, pe hartă, cu numărul 21;",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Franța", "Franta"],
                numericRange: null,
                unit: "",
                baremText: "21 – Franța (2p)"
              },
              {
                id: "I.A.2",
                prompt: "2. numele oraşului-capitală marcat, pe hartă, cu numărul 4.",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Minsk"],
                numericRange: null,
                unit: "",
                baremText: "4 – Minsk (2p)"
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
                prompt: "1. Orașul-capitală marcat, pe hartă, cu numărul 5 se numește ...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Atena"],
                numericRange: null,
                unit: "",
                baremText: "5 – Atena (2p)"
              },
              {
                id: "I.B.2",
                prompt: "2. Statul marcat, pe hartă, cu numărul 20 se numește ...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Finlanda"],
                numericRange: null,
                unit: "",
                baremText: "20 – Finlanda (2p)"
              },
              {
                id: "I.B.3",
                prompt: "3. Lacurile glaciare Ladoga și Onega se află în statul al cărui oraș-capitală este marcat, pe hartă, cu numărul ...",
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
            instruction: "Scrieţi, pe foaia de examen, doar litera (a, b, c sau d) corespunzătoare răspunsului corect pentru fiecare dintre afirmaţiile de mai jos:",
            maxPoints: 10,
            items: [
              {
                id: "I.C.1",
                prompt: "1. Orașul-capitală Bruxelles este marcat, pe hartă, cu numărul:",
                type: "mcq",
                points: 2,
                options: { a: "1", b: "2", c: "3", d: "12" },
                correctOption: "c",
                baremText: "c (2p)"
              },
              {
                id: "I.C.2",
                prompt: "2. Fluviul Dunărea străbate orașul-capitală marcat, pe hartă, cu numărul:",
                type: "mcq",
                points: 2,
                options: { a: "6", b: "7", c: "9", d: "13" },
                correctOption: "c",
                baremText: "c (2p)"
              },
              {
                id: "I.C.3",
                prompt: "3. Orașul-capitală marcat, pe hartă, cu numărul 10 se numește:",
                type: "mcq",
                points: 2,
                options: { a: "Madrid", b: "Roma", c: "Viena", d: "Zagreb" },
                correctOption: "b",
                baremText: "b (2p)"
              },
              {
                id: "I.C.4",
                prompt: "4. Munții Penini și Munții Cambrieni se află pe teritoriul statului marcat, pe hartă, cu numărul:",
                type: "mcq",
                points: 2,
                options: { a: "19", b: "20", c: "21", d: "24" },
                correctOption: "a",
                baremText: "a (2p)"
              },
              {
                id: "I.C.5",
                prompt: "5. Statul marcat, pe hartă, cu numărul 18 se numește:",
                type: "mcq",
                points: 2,
                options: { a: "Estonia", b: "Letonia", c: "Lituania", d: "Luxemburg" },
                correctOption: "c",
                baremText: "c (2p)"
              }
            ]
          },
          {
            letter: "D",
            instruction: "Prezentați trei deosebiri între clima statului marcat, pe hartă, cu numărul 17 şi clima statului marcat, pe hartă, cu numărul 24.",
            notes: [
              "Nota 1: Deosebirile se pot referi la oricare dintre următoarele elemente de climă: factori genetici, tip de climă, temperaturi medii anuale/vara/iarna, amplitudine termică, precipitaţii medii anuale/vara/iarna, vânturi cu frecvenţă ridicată, alte aspecte climatice.",
              "Nota 2: Punctajul complet va fi acordat numai dacă deosebirile vor fi prezentate comparativ şi nu separat.",
              "Nota 3: Nu este necesară precizarea numelor statelor. Se poate face referire la statele respective cu numerele cu care sunt marcate pe hartă."
            ],
            maxPoints: 6,
            items: [
              {
                id: "I.D",
                prompt: "Prezentați cele trei deosebiri comparative între clima statului 17 și clima statului 24:",
                type: "open_text",
                points: 6,
                pointSteps: [0, 1, 2, 3, 4, 5, 6],
                baremText: "Se acordă câte 2p pentru fiecare deosebire corect prezentată între clima statului marcat, pe hartă, cu numărul 17 (Republica Moldova) şi clima statului marcat, pe hartă, cu numărul 24 (Norvegia). Pentru prezentarea separată se acordă jumătate de punctaj. Pentru răspuns parţial corect/incomplet se acordă câte 1p.",
                modelAnswer: "1. Tipul de climă: în statul 17 (Republica Moldova) predomină clima temperat-continentală, în timp ce în statul 24 (Norvegia) se întâlnesc clima temperat-oceanică (pe litoralul vestic) și clima subpolară/alpină (în nord și la munte).\n2. Cantitatea de precipitații: în statul 17 precipitațiile medii anuale sunt reduse (400–600 mm/an), comparativ cu statul 24, unde pe litoralul vestic precipitațiile sunt foarte bogate (1500–2500 mm/an).\n3. Temperaturile medii vara: în statul 17 verile sunt calde (peste 20–22°C), pe când în statul 24 verile sunt răcoroase (10–15°C)."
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
                prompt: "1. Prezentaţi un factor natural care favorizează potenţialul agricol ridicat al statului al cărui oraș-capitală este marcat, pe hartă, cu numărul 14.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "Se acordă 2p pentru prezentarea corectă a unui factor natural. Pentru răspuns parţial corect/incomplet se acordă 1p. În situația în care candidatul precizează, de exemplu, doar relief / climă / soluri etc., fără însă a prezenta o explicație completă, se acordă 1p.",
                modelAnswer: "Ucraina (capitala 14 – Kiev) dispune de suprafețe foarte întinse de câmpie (Câmpia Est-Europeană) acoperite cu soluri extrem de fertile (cernoziomuri), care favorizează practicarea agriculturii mecanizate și obținerea unor producții mari de cereale și plante tehnice."
              },
              {
                id: "I.E.2",
                prompt: "2. Explicați potențialul turistic ridicat al statului marcat, pe hartă, cu numărul 22.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "Se acordă 2p pentru o explicație corectă. Pentru răspuns parţial corect/incomplet se acordă 1p. În situația în care candidatul precizează, de exemplu, doar așezare geografică / climă / patrimoniu cultural etc., fără însă a prezenta o explicație completă, se acordă 1p.",
                modelAnswer: "Statul 22 (Malta) are un potențial turistic ridicat datorită poziției insulare în Marea Mediterană și climei mediteraneene calde, cu veri însorite, care favorizează turismul litoral, la care se adaugă un bogat patrimoniu cultural-istoric (Valletta, temple megalitice)."
              }
            ]
          }
        ]
      },
      II: {
        title: "SUBIECTUL al II-lea",
        maxPoints: 30,
        mapImage: "assets/images/2026-model/map_ro.png",
        mapCaption: "Harta de mai sus se referă la subiectul II A – E. Pe hartă sunt marcate râuri cu numere de la 1 la 6, oraşe cu numere de la 7 la 12 și unităţi/subunități de relief cu numere de la 13 la 20.",
        sections: [
          {
            letter: "A",
            instruction: "Precizaţi:",
            maxPoints: 4,
            items: [
              {
                id: "II.A.1",
                prompt: "1. numele oraşului marcat, pe hartă, cu numărul 8;",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Brăila", "Braila"],
                numericRange: null,
                unit: "",
                baremText: "8 – Brăila (2p)"
              },
              {
                id: "II.A.2",
                prompt: "2. numele râului marcat, pe hartă, cu numărul 2.",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Trotuș", "Trotus"],
                numericRange: null,
                unit: "",
                baremText: "2 – Trotuș (2p)"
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
                prompt: "1. Râul marcat, pe hartă, cu numărul 5 se numește ...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Buzău", "Buzau"],
                numericRange: null,
                unit: "",
                baremText: "5 – Buzău (2p)"
              },
              {
                id: "II.B.2",
                prompt: "2. Orașul marcat, pe hartă, cu numărul 7 se numește ...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Deva"],
                numericRange: null,
                unit: "",
                baremText: "7 – Deva (2p)"
              },
              {
                id: "II.B.3",
                prompt: "3. Delta Dunării este marcată, pe hartă, cu numărul ...",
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
                prompt: "1. Orașul marcat, pe hartă, cu numărul 10 este străbătut de râul:",
                type: "mcq",
                points: 2,
                options: { a: "Bistrița", b: "Moldova", c: "Suceava", d: "Siret" },
                correctOption: "a",
                baremText: "a (2p)"
              },
              {
                id: "II.C.2",
                prompt: "2. Zăcăminte de petrol, gaze naturale și cărbuni există în subunitatea de relief marcată, pe hartă, cu numărul:",
                type: "mcq",
                points: 2,
                options: { a: "13", b: "15", c: "16", d: "17" },
                correctOption: "b",
                baremText: "b (2p)"
              },
              {
                id: "II.C.3",
                prompt: "3. Influențe climatice submediteraneene pătrund în subunitatea de relief marcată, pe hartă, cu numărul:",
                type: "mcq",
                points: 2,
                options: { a: "13", b: "14", c: "16", d: "18" },
                correctOption: "b",
                baremText: "b (2p)"
              },
              {
                id: "II.C.4",
                prompt: "4. Râul marcat, pe hartă, cu numărul 4 se numește:",
                type: "mcq",
                points: 2,
                options: { a: "Barcău", b: "Crișul Alb", c: "Crișul Negru", d: "Crișul Repede" },
                correctOption: "c",
                baremText: "c (2p)"
              },
              {
                id: "II.C.5",
                prompt: "5. Relief vulcanic se găsește în subunitatea de relief marcată, pe hartă, cu numărul:",
                type: "mcq",
                points: 2,
                options: { a: "14", b: "15", c: "18", d: "19" },
                correctOption: "c",
                baremText: "c (2p)"
              }
            ]
          },
          {
            letter: "D",
            instruction: "Prezentați trei deosebiri între relieful subunităţii marcate, pe hartă, cu numărul 13 şi relieful subunităţii marcate, pe hartă, cu numărul 19.",
            notes: [
              "Nota 1: Deosebirile se pot referi la oricare dintre următoarele aspecte ale reliefului: mod de formare, categorii/tipuri de roci pe care s-a format relieful, altitudini, gradul de fragmentare, trepte de relief, tipuri genetice de relief, orientarea culmilor şi a văilor principale, dispunerea depresiunilor, alte aspecte specifice ale reliefului.",
              "Nota 2: Punctajul complet va fi acordat numai dacă cele trei deosebiri vor fi prezentate comparativ şi nu separat.",
              "Nota 3: Nu este necesară precizarea numelor unităților de relief. Se poate face referire la unităţile de relief respective cu numerele cu care sunt marcate pe hartă."
            ],
            maxPoints: 6,
            items: [
              {
                id: "II.D",
                prompt: "Prezentați cele trei deosebiri comparative între relieful subunității 13 și relieful subunității 19:",
                type: "open_text",
                points: 6,
                pointSteps: [0, 1, 2, 3, 4, 5, 6],
                baremText: "Se acordă câte 2p pentru fiecare deosebire corect prezentată între relieful subunităţii marcate, pe hartă, cu numărul 13 (Podișul Bârladului) şi relieful subunităţii marcate, pe hartă, cu numărul 19 (Grupa Sudică a Carpaților Orientali/Carpații Curburii). Pentru tratarea separată se acordă jumătate din punctaj. Pentru răspuns parţial corect/incomplet se acordă câte 1p.",
                modelAnswer: "1. Mod de formare: subunitatea 13 (Podișul Bârladului) s-a format prin sedimentare, în timp ce subunitatea 19 (Carpații Curburii) s-a format prin încrețirea scoarței terestre în orogeneza alpină.\n2. Altitudini: în subunitatea 13 altitudinile nu depășesc 561 m (Dealul Doroșanu), comparativ cu subunitatea 19, unde altitudinile ating 1954 m (Vf. Ciucaș).\n3. Tipuri de roci: subunitatea 13 este alcătuită din roci sedimentare necutate (nisipuri, argile, gresii, calcare oolitice), pe când subunitatea 19 este alcătuită din roci sedimentare cutate (fliș)."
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
                prompt: "1. Explicați modul în care un factor natural influenţează regimul hidrologic al râului marcat, pe hartă, cu numărul 1.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "Se acordă 2p pentru o explicație corectă. Pentru răspuns parţial corect/incomplet se acordă 1p. În situația în care candidatul precizează, de exemplu, doar ploi / ninsori / îngheț-dezgheț etc., fără însă a prezenta o explicație completă, se acordă 1p.",
                modelAnswer: "Clima (precipitațiile și temperaturile) influențează regimul hidrologic al râului Jiu (1): primăvara, topirea zăpezilor din Carpații Meridionali suprapusă peste ploile bogate determină ape mari de primăvară, în timp ce vara și iarna (datorită secetei, respectiv înghețului) debitele scad."
              },
              {
                id: "II.E.2",
                prompt: "2. Prezentați un factor natural care favorizează cultivarea viţei de vie în subunitatea de relief marcată, pe hartă, cu numărul 17.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "Se acordă 2p pentru prezentarea unui factor natural care favorizează cultivarea viţei de vie în Câmpia Olteniei. În situația în care candidatul precizează, de exemplu, doar relief/climă/soluri (nisipuri) etc., fără însă a prezenta complet factorul natural, se acordă 1p.",
                modelAnswer: "Prezența solurilor nisipoase (psamosoluri) și a dunelor de nisip din Câmpia Olteniei (subunitatea 17), combinate cu influențele climatice submediteraneene (veri calde și însorite), creează condiții excelente pentru dezvoltarea culturilor de viță-de-vie."
              }
            ]
          }
        ]
      },
      III: {
        title: "SUBIECTUL al III-lea",
        maxPoints: 30,
        chartImage: "assets/images/2026-model/chart.png",
        chartCaption: "Reprezentarea grafică de mai jos se referă la subiectul III A-B și prezintă temperaturile medii anuale ale celor mai calzi ani din România, în perioada 2007 – 2023. (Sursa: ANM)",
        sections: [
          {
            letter: "A",
            instruction: "Precizați:",
            maxPoints: 4,
            items: [
              {
                id: "III.A.1",
                prompt: "1. anul în care s-a înregistrat cea mai ridicată temperatură medie anuală și valoarea acesteia;",
                type: "multi_short_text",
                points: 2,
                fields: [
                  { label: "Anul", points: 1, acceptedAnswers: ["2023"], numericRange: [2023, 2023] },
                  { label: "Valoarea (°C)", points: 1, acceptedAnswers: ["11,4", "11.4", "11,4°C", "11.4°C"], numericRange: [11.39, 11.41] }
                ],
                baremText: "2023 – 1p; 11,4°C – 1p."
              },
              {
                id: "III.A.2",
                prompt: "2. anul în care s-a înregistrat cea mai scăzută temperatură medie anuală și valoarea acesteia.",
                type: "multi_short_text",
                points: 2,
                fields: [
                  { label: "Anul", points: 1, acceptedAnswers: ["2009"], numericRange: [2009, 2009] },
                  { label: "Valoarea (°C)", points: 1, numericRange: [10.1, 10.2] }
                ],
                baremText: "2009 – 1p; se acceptă orice valoare cuprinsă între 10,1 și 10,2°C – 1p."
              }
            ]
          },
          {
            letter: "B",
            instruction: "Analizați reprezentarea grafică și răspundeți la cerințele de mai jos:",
            maxPoints: 6,
            items: [
              {
                id: "III.B.1",
                prompt: "1. Calculați amplitudinea termică medie dintre valoarea cea mai ridicată și valoarea cea mai scăzută a temperaturilor medii anuale din tabel.",
                type: "short_text",
                points: 2,
                acceptedAnswers: [],
                numericRange: [1.2, 1.3],
                unit: "°C",
                baremText: "se acceptă orice valoare cuprinsă între 1,2 și 1,3°C – 2p."
              },
              {
                id: "III.B.2",
                prompt: "2. Calculați cu câte grade a fost mai ridicată temperatura medie anuală în anul 2023 față de 2022.",
                type: "short_text",
                points: 2,
                acceptedAnswers: [],
                numericRange: [0.7, 0.8],
                unit: "°C",
                baremText: "se acceptă orice valoare cuprinsă între 0,7 și 0,8°C – 2p."
              },
              {
                id: "III.B.3",
                prompt: "3. Calculați cu câte grade a fost mai ridicată temperatura medie anuală în anul 2019 față de 2007.",
                type: "short_text",
                points: 2,
                acceptedAnswers: [],
                numericRange: [0.4, 0.6],
                unit: "°C",
                baremText: "se acceptă orice valoare cuprinsă între 0,4 și 0,6°C – 2p."
              }
            ]
          },
          {
            letter: "C",
            instruction: "Pentru Bulgaria, precizaţi numele:",
            maxPoints: 10,
            items: [
              {
                id: "III.C.1",
                prompt: "1. a trei state vecine;",
                type: "open_text",
                points: 3,
                pointSteps: [0, 1, 2, 3],
                baremText: "3 state vecine – 3p (câte 1p pentru fiecare).",
                modelAnswer: "România, Grecia și Serbia (sau Turcia, Macedonia de Nord)."
              },
              {
                id: "III.C.2",
                prompt: "2. unității acvatice la care are ieșire;",
                type: "short_text",
                points: 1,
                acceptedAnswers: ["Marea Neagră", "Marea Neagra"],
                numericRange: null,
                unit: "",
                baremText: "Marea Neagră – 1p."
              },
              {
                id: "III.C.3",
                prompt: "3. a trei unități de relief;",
                type: "open_text",
                points: 3,
                pointSteps: [0, 1, 2, 3],
                baremText: "3 unități de relief – 3p (câte 1p pentru fiecare).",
                modelAnswer: "Munții Balcani (Stara Planina), Munții Rodopi și Câmpia Mariței (sau Munții Rila, Munții Pirin, Podișul Prebalcanic)."
              },
              {
                id: "III.C.4",
                prompt: "4. a trei orașe.",
                type: "open_text",
                points: 3,
                pointSteps: [0, 1, 2, 3],
                baremText: "3 orașe – 3p (câte 1p pentru fiecare).",
                modelAnswer: "Sofia, Plovdiv și Varna (sau Burgas, Ruse, Stara Zagora)."
              }
            ]
          },
          {
            letter: "D",
            instruction: "Tabelul de mai jos prezintă structura populaţiei ocupate, pe sectoare, în trei state europene, în anul 2009. (Sursa: The World Factbook 2010)",
            table: {
              headers: ["", "Agricultură (%)", "Industrie (%)", "Servicii (%)"],
              rows: [
                ["Franţa", "X", "24,4", "71,8"],
                ["România", "29,7", "23,2", "47,1"],
                ["Regatul Unit al Marii Britanii şi Irlandei de Nord", "1,4", "18,2", "80,4"]
              ]
            },
            maxPoints: 6,
            items: [
              {
                id: "III.D.1",
                prompt: "1. Calculaţi procentul populaţiei ocupate în agricultură în Franța.",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["3,8%", "3,8", "3.8%", "3.8"],
                numericRange: [3.79, 3.81],
                unit: "%",
                baremText: "3,8% – 2p."
              },
              {
                id: "III.D.2",
                prompt: "2. Explicaţi procentul ridicat al populaţiei ocupate în agricultură în România.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "Se acordă 2p pentru o explicație corectă. Pentru răspuns parţial corect/incomplet se acordă 1p. În situația în care candidatul precizează, de exemplu, doar mecanizare slabă / populație rurală numeroasă / îmbătrânită / fără putere financiară etc. fără însă a prezenta o explicație completă, se acordă 1p.",
                modelAnswer: "România are o pondere ridicată a populației rurale (aproape jumătate din populație), iar agricultura este în mare măsură de subzistență, fărâmițată în exploatații mici și insuficient mecanizată, ceea ce necesită un volum mare de forță de muncă."
              },
              {
                id: "III.D.3",
                prompt: "3. Explicaţi procentul ridicat al populaţiei ocupate în sectorul Servicii în Regatul Unit al Marii Britanii şi Irlandei de Nord.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "Se acordă 2p pentru o explicație corectă. Pentru răspuns parţial corect/incomplet se acordă 1p. În situația în care candidatul precizează, de exemplu, doar sectorul servicii puternic dezvoltat / turism cultural / centru financiar global etc. fără însă a prezenta o explicație completă, se acordă 1p.",
                modelAnswer: "Regatul Unit este o economie postindustrială foarte dezvoltată, în care serviciile financiar-bancare (Londra fiind unul dintre cele mai mari centre financiare ale lumii), comerțul, turismul, transporturile și educația concentrează majoritatea forței de muncă."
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
                prompt: "1. Explicați faptul că Islanda obține o producție mare de energie electrică din surse geotermale.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "Se acordă 2p pentru o explicație corectă. Pentru răspuns parţial corect/incomplet se acordă 1p. În situația în care candidatul precizează, de exemplu, doar insulă vulcanică / activitate vulcanică / vulcani / gheizere etc. fără însă a prezenta o explicație completă, se acordă 1p.",
                modelAnswer: "Islanda este situată pe Dorsala Medio-Atlantică, o zonă de divergență a plăcilor tectonice cu activitate vulcanică intensă, unde magma aflată aproape de suprafață încălzește apele subterane, generând ape termale și aburi (gheizere) folosiți în centralele geotermale pentru producerea de energie electrică."
              },
              {
                id: "III.E.2",
                prompt: "2. Precizaţi numele a două unităţi montane din Europa formate în orogeneza hercinică.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "Se acordă câte 1p pentru fiecare unitate montană din Europa formată în orogeneza hercinică, corect precizată.",
                modelAnswer: "Masivul Central Francez și Munții Pădurea Neagră (sau Munții Ural, Munții Vosgi, Munții Harz, Munții Măcin, Munții Penini, Munții Metaliferi/Erzgebirge)."
              }
            ]
          }
        ]
      }
    }
  }
);
