window.BAC_EXAMS = window.BAC_EXAMS || [];
window.BAC_EXAMS.push(
  {
    id: "2024-var-03",
    year: 2024,
    session: "Sesiunea de vară",
    variant: "Varianta 3",
    pdfSubject: "assets/pdfs/E_d_geografie_2024_var_03_LRO.pdf",
    pdfBarem: "assets/pdfs/E_d_geografie_2024_bar_03_LRO.pdf",
    subjects: {
      I: {
        title: "SUBIECTUL I",
        maxPoints: 30,
        mapImage: "assets/images/2024-var-03/map_eu.png",
        mapCaption: "Harta de mai sus se referă la subiectul I A – E. Pe hartă sunt marcate state cu litere şi oraşe-capitală cu numere.",
        sections: [
          {
            letter: "A",
            instruction: "Precizaţi:",
            maxPoints: 4,
            items: [
              {
                id: "I.A.1",
                prompt: "1. numele statului marcat, pe hartă, cu litera C;",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Finlanda"],
                numericRange: null,
                unit: "",
                baremText: "1. C – Finlanda (2p)"
              },
              {
                id: "I.A.2",
                prompt: "2. numele oraşului-capitală marcat, pe hartă, cu numărul 10.",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Berlin"],
                numericRange: null,
                unit: "",
                baremText: "2. 10 – Berlin (2p)"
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
                prompt: "1. Orașul-capitală marcat, pe hartă, cu numărul 3 se numește...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Atena"],
                numericRange: null,
                unit: "",
                baremText: "1. 3 – Atena (2p)"
              },
              {
                id: "I.B.2",
                prompt: "2. Fluviul Tamisa străbate orașul-capitală marcat, pe hartă, cu numărul ...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["15"],
                numericRange: [15, 15],
                unit: "",
                baremText: "2. 15 (2p)"
              },
              {
                id: "I.B.3",
                prompt: "3. Statul marcat, pe hartă, cu litera A se numește...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Danemarca"],
                numericRange: null,
                unit: "",
                baremText: "3. A – Danemarca (2p)"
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
                prompt: "1. Orașul-capitală al statului marcat, pe hartă, cu litera F se numește:",
                type: "mcq",
                points: 2,
                options: { a: "Amsterdam", b: "Berna", c: "Bruxelles", d: "Luxembourg" },
                correctOption: "c",
                baremText: "1. c (2p)"
              },
              {
                id: "I.C.2",
                prompt: "2. Orașul-capitală al statului marcat, pe hartă, cu litera I este străbătut de fluviul:",
                type: "mcq",
                points: 2,
                options: { a: "Dunărea", b: "Pad", c: "Rin (Rhin)", d: "Sena" },
                correctOption: "a",
                baremText: "2. a (2p)"
              },
              {
                id: "I.C.3",
                prompt: "3. În statul marcat, pe hartă, cu litera B se află versantul sudic al Munților:",
                type: "mcq",
                points: 2,
                options: { a: "Alpi", b: "Apenini", c: "Carpați", d: "Pirinei" },
                correctOption: "d",
                baremText: "3. d (2p)"
              },
              {
                id: "I.C.4",
                prompt: "4. Statul marcat, pe hartă, cu litera G se numește:",
                type: "mcq",
                points: 2,
                options: { a: "Albania", b: "Bosnia și Herțegovina", c: "Croația", d: "Slovenia" },
                correctOption: "a",
                baremText: "4. a (2p)"
              },
              {
                id: "I.C.5",
                prompt: "5. Orașul-capitală marcat, pe hartă, cu numărul 12 se numește:",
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
            instruction: "Prezentați trei deosebiri între clima statului marcat, pe hartă, cu litera E şi clima statului marcat, pe hartă, cu litera H.",
            notes: [
              "Nota 1: Deosebirile se pot referi la oricare dintre următoarele elemente de climă: factori genetici, tip de climă, temperaturi medii anuale/vara/iarna, amplitudine termică, precipitaţii medii anuale/vara/iarna, vânturi cu frecvenţă ridicată, alte aspecte climatice.",
              "Nota 2: Punctajul complet va fi acordat numai dacă deosebirile vor fi prezentate comparativ şi nu separat.",
              "Nota 3: Nu este necesară precizarea numelor statelor, se poate face referire la statele respective cu literele cu care sunt marcate pe hartă."
            ],
            maxPoints: 6,
            items: [
              {
                id: "I.D",
                prompt: "Prezentați cele trei deosebiri comparative între clima statului E și clima statului H:",
                type: "open_text",
                points: 6,
                pointSteps: [0, 1, 2, 3, 4, 5, 6],
                baremText: "Se acordă câte 2p pentru fiecare deosebire corect prezentată între clima statului marcat, pe hartă, cu litera E (Islanda) şi clima statului marcat, pe hartă, cu litera H (Republica Moldova). Punctajul complet va fi acordat numai dacă deosebirile vor fi prezentate comparativ şi nu separat. Pentru prezentarea separată a celor două state se acordă jumătate de punctaj. Pentru fiecare răspuns parţial corect/incomplet se acordă câte 1p.",
                modelAnswer: "1. Tipul de climă: în statul E (Islanda) predomină clima subpolară (și temperat-oceanică în sud), în timp ce în statul H (Republica Moldova) se întâlnește clima temperat-continentală.\n2. Temperaturile medii anuale: în statul E temperaturile medii anuale sunt mai scăzute (0–5°C), pe când în statul H sunt mai ridicate (8–10°C).\n3. Precipitațiile medii anuale: în statul E precipitațiile sunt mai bogate (peste 1000 mm/an în sud, sub influența Curentului Atlanticului de Nord și a ciclonilor oceanici), comparativ cu statul H, unde precipitațiile sunt mai reduse (450–600 mm/an)."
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
                prompt: "1. două orașe din statul marcat, pe hartă, cu litera D.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "1. Se acordă 2p, câte 1p pentru fiecare oraș din Bulgaria, corect precizat.",
                modelAnswer: "Sofia, Plovdiv (sau Varna, Burgas, Ruse)."
              },
              {
                id: "I.E.2",
                prompt: "2. două unități de relief din statul marcat, pe hartă, cu litera D.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "2. Se acordă 2p, câte 1p pentru fiecare unitate de relief din Bulgaria, corect precizată.",
                modelAnswer: "Munții Balcani (Stara Planina), Munții Rodopi (sau Munții Rila, Munții Pirin, Câmpia Dunării, Câmpia Traciei)."
              }
            ]
          }
        ]
      },
      II: {
        title: "SUBIECTUL al II-lea",
        maxPoints: 30,
        mapImage: "assets/images/2024-var-03/map_ro.png",
        mapCaption: "Harta de mai sus se referă la subiectul II A – E. Pe hartă sunt marcate unităţi de relief cu litere, râuri cu numere de la 1 la 6 şi oraşe cu numere de la 7 la 12.",
        sections: [
          {
            letter: "A",
            instruction: "Precizaţi:",
            maxPoints: 4,
            items: [
              {
                id: "II.A.1",
                prompt: "1. numele oraşului marcat, pe hartă, cu numărul 11;",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Brașov", "Brasov"],
                numericRange: null,
                unit: "",
                baremText: "1. 11 – Brașov (2p)"
              },
              {
                id: "II.A.2",
                prompt: "2. numele râului marcat, pe hartă, cu numărul 5.",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Bistrița", "Bistrita"],
                numericRange: null,
                unit: "",
                baremText: "2. 5 – Bistrița (2p)"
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
                prompt: "1. Râul marcat, pe hartă, cu numărul 1 se numește ...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Prut"],
                numericRange: null,
                unit: "",
                baremText: "1. 1 – Prut (2p)"
              },
              {
                id: "II.B.2",
                prompt: "2. Orașul marcat, pe hartă, cu numărul 10 se numește...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Arad"],
                numericRange: null,
                unit: "",
                baremText: "2. 10 – Arad (2p)"
              },
              {
                id: "II.B.3",
                prompt: "3. Munții Banatului reprezintă unitatea de relief marcată, pe hartă, cu litera ...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["F"],
                numericRange: null,
                unit: "",
                baremText: "3. F (2p)"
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
                prompt: "1. Orașul marcat, pe hartă, cu numărul 9 este străbătut de râul:",
                type: "mcq",
                points: 2,
                options: { a: "Jijia", b: "Moldova", c: "Siret", d: "Suceava" },
                correctOption: "d",
                baremText: "1. d (2p)"
              },
              {
                id: "II.C.2",
                prompt: "2. În unitatea de relief marcată, pe hartă, cu litera E pătrund influențe climatice:",
                type: "mcq",
                points: 2,
                options: { a: "continentale (de ariditate)", b: "oceanice", c: "pontice", d: "submediteraneene" },
                correctOption: "b",
                baremText: "2. b (2p)"
              },
              {
                id: "II.C.3",
                prompt: "3. Râul marcat, pe hartă, cu numărul 2 străbate orașul:",
                type: "mcq",
                points: 2,
                options: { a: "Baia Mare", b: "Oradea", c: "Satu Mare", d: "Timișoara" },
                correctOption: "b",
                baremText: "3. b (2p)"
              },
              {
                id: "II.C.4",
                prompt: "4. În unitatea de relief marcată, pe hartă, cu litera A există resurse de:",
                type: "mcq",
                points: 2,
                options: { a: "minereuri neferoase", b: "minereuri de aur și argint", c: "minereu de fier", d: "petrol și gaze naturale" },
                correctOption: "d",
                baremText: "4. d (2p)"
              },
              {
                id: "II.C.5",
                prompt: "5. Orașul marcat, pe hartă, cu numărul 8 se numește:",
                type: "mcq",
                points: 2,
                options: { a: "Craiova", b: "Râmnicu Vâlcea", c: "Slatina", d: "Târgu Jiu" },
                correctOption: "c",
                baremText: "5. c (2p)"
              }
            ]
          },
          {
            letter: "D",
            instruction: "Prezentați trei deosebiri între relieful unităţii marcate, pe hartă, cu litera D şi relieful unităţii marcate, pe hartă, cu litera H.",
            notes: [
              "Nota 1: Deosebirile se pot referi la oricare dintre următoarele aspecte ale reliefului: mod de formare, categorii/tipuri de roci pe care s-a format relieful, altitudini, gradul de fragmentare, trepte de relief, tipuri genetice de relief, orientarea culmilor şi a văilor principale, dispunerea depresiunilor, alte aspecte specifice ale reliefului.",
              "Nota 2: Punctajul complet va fi acordat numai dacă cele trei deosebiri vor fi prezentate comparativ şi nu separat.",
              "Nota 3: Nu este necesară precizarea numelor unităților de relief, se poate face referire la unităţile de relief respective cu literele cu care sunt marcate pe hartă."
            ],
            maxPoints: 6,
            items: [
              {
                id: "II.D",
                prompt: "Prezentați cele trei deosebiri comparative între relieful unității D și relieful unității H:",
                type: "open_text",
                points: 6,
                pointSteps: [0, 1, 2, 3, 4, 5, 6],
                baremText: "Se acordă câte 2p pentru fiecare deosebire corect prezentată între relieful unităţii marcate, pe hartă, cu litera D (Grupa Parâng) şi relieful unităţii marcate, pe hartă, cu litera H (Câmpia Moldovei/Jijiei). Punctajul complet va fi acordat numai dacă deosebirile vor fi prezentate comparativ şi nu separat. Pentru tratarea separată a celor două unităţi de relief se acordă jumătate din punctaj. Pentru fiecare răspuns parţial corect/incomplet se acordă câte 1p.",
                modelAnswer: "1. Modul de formare: unitatea D (Grupa Parâng) s-a format prin încrețirea scoarței terestre în orogeneza alpină, în timp ce unitatea H (Câmpia Moldovei/Jijiei) s-a format prin depunerea sedimentelor în Marea Sarmatică.\n2. Altitudinile: în unitatea D altitudinile sunt mult mai mari, depășind 2500 m (Vf. Parângu Mare – 2519 m), pe când în unitatea H altitudinile sunt reduse, în general sub 200–250 m.\n3. Alcătuirea petrografică: unitatea D este alcătuită predominant din șisturi cristaline (cu intruziuni granitice și calcare), în timp ce unitatea H este alcătuită din roci sedimentare (argile, marne, nisipuri)."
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
                prompt: "1. Prezentați modul în care un factor natural a contribuit la formarea unității de relief marcate, pe hartă, cu litera C.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "1. Se acordă 2p, pentru prezentarea modului în care un factor natural a contribuit la formarea Deltei Dunării. Pentru răspuns parţial corect/incomplet se acordă 1p.",
                modelAnswer: "Cantitatea mare de aluviuni (nisipuri, mâluri) transportate de fluviul Dunărea și depuse la gura de vărsare în Marea Neagră, în condițiile lipsei mareelor puternice și ale unei platforme continentale cu adâncimi mici, a dus la colmatarea treptată a fostului golf marin și la formarea Deltei Dunării."
              },
              {
                id: "II.E.2",
                prompt: "2. Precizați numele a două orașe cu peste 50.000 de locuitori situate în subunitatea de relief marcată, pe hartă, cu litera B.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "2. Se acordă 2p, câte 1p pentru fiecare oraș cu peste 50.000 de locuitori situat în partea de est a Câmpiei Române, corect precizat. De exemplu: București, Pitești, Târgoviște, Ploiești, Buzău, Focșani, Galați, Brăila, Călărași (se acceptă și Slobozia).",
                modelAnswer: "București, Ploiești (sau Brăila, Galați, Buzău, Focșani, Călărași, Târgoviște, Pitești, Slobozia)."
              }
            ]
          }
        ]
      },
      III: {
        title: "SUBIECTUL al III-lea",
        maxPoints: 30,
        chartImage: "assets/images/2024-var-03/chart.png",
        chartCaption: "Reprezentarea grafică de mai jos se referă la subiectul III A-B și prezintă bilanțul (sporul) natural în Europa, în perioada 1950-2015. Sursa: population.un.org/wpp/DataQuery",
        sections: [
          {
            letter: "A",
            instruction: "Precizați:",
            maxPoints: 4,
            items: [
              {
                id: "III.A.1",
                prompt: "1. valoarea maximă a bilanțului (sporului) natural, precum și perioada în care s-a înregistrat;",
                type: "multi_short_text",
                points: 2,
                fields: [
                  { label: "Valoarea maximă (‰)", points: 1, numericRange: [10.5, 10.8] },
                  { label: "Perioada", points: 1, acceptedAnswers: ["1955-1960", "1955 - 1960", "1955–1960"] }
                ],
                baremText: "1. se acceptă orice valoare cuprinsă între 10,5‰ și 10,8‰ – 1p; 1955-1960 – 1p"
              },
              {
                id: "III.A.2",
                prompt: "2. valoarea minimă a bilanțului (sporului) natural, precum și perioada în care s-a înregistrat.",
                type: "multi_short_text",
                points: 2,
                fields: [
                  { label: "Valoarea minimă (‰)", points: 1, numericRange: [-1.6, -1.4] },
                  { label: "Perioada", points: 1, acceptedAnswers: ["2000-2005", "2000 - 2005", "2000–2005"] }
                ],
                baremText: "2. se acceptă orice valoare cuprinsă între -1,4‰ și -1,6‰ – 1p; 2000-2005 – 1p"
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
                prompt: "1. Calculați diferența dintre valoarea maximă și valoarea minimă a bilanțului (sporului) natural din Europa.",
                type: "short_text",
                points: 2,
                acceptedAnswers: [],
                numericRange: [11.9, 12.4],
                unit: "‰",
                baremText: "1. se acceptă orice valoare cuprinsă între 11,9‰ și 12,4‰ – 2p"
              },
              {
                id: "III.B.2",
                prompt: "2. Calculați diferența dintre valoarea bilanțului (sporului) natural în perioada 1965-1970 și valoarea bilanțului (sporului) natural în perioada 1985-1990.",
                type: "short_text",
                points: 2,
                acceptedAnswers: [],
                numericRange: [3.8, 4.3],
                unit: "‰",
                baremText: "2. se acceptă orice valoare cuprinsă între 3,8‰ și 4,3‰ – 2p"
              },
              {
                id: "III.B.3",
                prompt: "3. Prezentați o cauză care explică scăderea bilanțului (sporului) natural din Europa, începând din anul 1990.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "3. se acordă 2p pentru o cauză corect prezentată. Pentru răspuns parţial corect/incomplet se acordă 1p.",
                modelAnswer: "Scăderea accentuată a ratei natalității, determinată de planificarea familială, implicarea tot mai mare a femeilor în cariera profesională, creșterea vârstei la căsătorie și costurile ridicate ale creșterii copiilor, asociată cu îmbătrânirea demografică și creșterea ratei mortalității."
              }
            ]
          },
          {
            letter: "C",
            instruction: "Pentru Ungaria, precizaţi numele a:",
            maxPoints: 10,
            items: [
              {
                id: "III.C.1",
                prompt: "1. trei state vecine;",
                type: "open_text",
                points: 3,
                pointSteps: [0, 1, 2, 3],
                baremText: "1. 3 state vecine – 3p (câte 1p pentru fiecare)",
                modelAnswer: "România, Slovacia, Austria (sau Ucraina, Serbia, Croația, Slovenia)."
              },
              {
                id: "III.C.2",
                prompt: "2. două unități de relief;",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "2. 2 unități de relief – 2p (câte 1p pentru fiecare)",
                modelAnswer: "Câmpia Panonică (Alföld / Marea Câmpie Ungară), Munții Bakony (sau Munții Matra, Munții Bükk, Câmpia Mică / Kisalföld)."
              },
              {
                id: "III.C.3",
                prompt: "3. două ape curgătoare;",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "3. 2 ape curgătoare – 2p (câte 1p pentru fiecare)",
                modelAnswer: "Dunărea, Tisa (sau Mureș, Someș, Criș, Drava, Rába)."
              },
              {
                id: "III.C.4",
                prompt: "4. trei orașe.",
                type: "open_text",
                points: 3,
                pointSteps: [0, 1, 2, 3],
                baremText: "4. 3 orașe – 3p (câte 1p pentru fiecare)",
                modelAnswer: "Budapesta, Debrecen, Szeged (sau Miskolc, Pécs, Győr)."
              }
            ]
          },
          {
            letter: "D",
            instruction: "Tabelul de mai jos prezintă temperaturile medii lunare în ianuarie și în iulie, la stațiile meteorologice din orașele Paris (48,8º latitudine N și 2,5º longitudine E) și Kiev (50,4º latitudine N și 30,5º longitudine E). Sursa: Global Historical Climatology Network",
            table: {
              headers: ["Stația meteorologică", "Temperatura medie în luna ianuarie", "Temperatura medie în luna iulie"],
              rows: [
                ["Paris", "4ºC", "19,1ºC"],
                ["Kiev", "-3,3ºC", "21,2ºC"]
              ]
            },
            maxPoints: 6,
            items: [
              {
                id: "III.D.1",
                prompt: "1. Calculați amplitudinea termică medie anuală în orașul Paris.",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["15,1", "15.1", "15,1°C", "15.1°C", "15,1 °C", "15.1 °C"],
                numericRange: [15.09, 15.11],
                unit: "°C",
                baremText: "1. Paris: 15,1°C – 2p"
              },
              {
                id: "III.D.2",
                prompt: "2. Calculați amplitudinea termică medie anuală în orașul Kiev.",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["24,5", "24.5", "24,5°C", "24.5°C", "24,5 °C", "24.5 °C"],
                numericRange: [24.49, 24.51],
                unit: "°C",
                baremText: "2. Kiev: 24,5°C – 2p"
              },
              {
                id: "III.D.3",
                prompt: "3. Prezentați o cauză care explică diferența dintre valoarea amplitudinii termice anuale din cele două orașe, deși sunt situate la latitudini apropiate.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "3. Se acordă 2p pentru o cauză corect prezentată. Pentru răspuns parţial corect/incomplet se acordă 1p.",
                modelAnswer: "Poziția geografică diferită față de Oceanul Atlantic: Parisul este situat în vestul Europei, aproape de ocean, având climă temperat-oceanică cu veri răcoroase și ierni blânde (amplitudine termică mică), în timp ce Kievul se află în estul continentului, departe de ocean, sub influența maselor de aer continentale, având veri calde și ierni geroase (amplitudine termică mare)."
              }
            ]
          },
          {
            letter: "E",
            instruction: "Prezentați o cauză care explică:",
            maxPoints: 4,
            items: [
              {
                id: "III.E.1",
                prompt: "1. suprafețele mari cultivate cu cereale în Câmpia de Vest;",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "1. Se acordă 2p pentru o cauză corect prezentată. Pentru răspuns parţial corect/incomplet se acordă 1p.",
                modelAnswer: "Prezența reliefului neted de câmpie (care permite mecanizarea lucrărilor agricole) și a solurilor foarte fertile din clasa molisoluri (cernoziomuri), favorizate de un climat temperat-continental cu influențe oceanice și precipitații suficiente."
              },
              {
                id: "III.E.2",
                prompt: "2. lipsa viețuitoarelor în stratul de adâncime al apelor Mării Negre.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "2. Se acordă 2p pentru o cauză corect prezentată. Pentru răspuns parţial corect/incomplet se acordă 1p.",
                modelAnswer: "Lipsa curenților verticali și schimbul redus de ape cu Marea Mediterană determină lipsa oxigenului și acumularea de hidrogen sulfurat (H₂S), un gaz toxic, la adâncimi de peste 180–200 m, făcând imposibilă existența viețuitoarelor (cu excepția bacteriilor anaerobe)."
              }
            ]
          }
        ]
      }
    }
  },
  {
    id: "2024-var-08",
    year: 2024,
    session: "Sesiunea de toamnă",
    variant: "Varianta 8",
    pdfSubject: "assets/pdfs/E_d_geografie_2024_var_08_LRO.pdf",
    pdfBarem: "assets/pdfs/E_d_geografie_2024_bar_08_LRO.pdf",
    subjects: {
      I: {
        title: "SUBIECTUL I",
        maxPoints: 30,
        mapImage: "assets/images/2024-var-08/map_eu.png",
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
                acceptedAnswers: ["Suedia"],
                numericRange: null,
                unit: "",
                baremText: "1. A – Suedia (2p)"
              },
              {
                id: "I.A.2",
                prompt: "2. numele oraşului-capitală marcat, pe hartă, cu numărul 12.",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Londra"],
                numericRange: null,
                unit: "",
                baremText: "2. 12 – Londra (2p)"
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
                prompt: "1. Orașul-capitală marcat, pe hartă, cu numărul 2 se numește ...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Atena"],
                numericRange: null,
                unit: "",
                baremText: "1. 2 – Atena (2p)"
              },
              {
                id: "I.B.2",
                prompt: "2. Statul marcat, pe hartă, cu litera J se numește ...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Croația", "Croatia"],
                numericRange: null,
                unit: "",
                baremText: "2. J – Croația (2p)"
              },
              {
                id: "I.B.3",
                prompt: "3. Podișul numit Meseta se află în statul marcat, pe hartă, cu litera ...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["B"],
                numericRange: null,
                unit: "",
                baremText: "3. B (2p)"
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
                prompt: "1. Orașul-capitală Berna este marcat, pe hartă, cu numărul:",
                type: "mcq",
                points: 2,
                options: { a: "1", b: "4", c: "5", d: "6" },
                correctOption: "a",
                baremText: "1. a (2p)"
              },
              {
                id: "I.C.2",
                prompt: "2. Se cultivă trandafiri pe suprafețe mari în Valea Trandafirilor (străbătută de râurile Marița și Tundja) în statul marcat, pe hartă, cu litera:",
                type: "mcq",
                points: 2,
                options: { a: "E", b: "G", c: "H", d: "I" },
                correctOption: "b",
                baremText: "2. b (2p)"
              },
              {
                id: "I.C.3",
                prompt: "3. Orașul-capitală al statului marcat, pe hartă, cu litera E se numește:",
                type: "mcq",
                points: 2,
                options: { a: "Bratislava", b: "Budapesta", c: "Praga", d: "Viena" },
                correctOption: "a",
                baremText: "3. a (2p)"
              },
              {
                id: "I.C.4",
                prompt: "4. Statul marcat, pe hartă, cu litera I se numește:",
                type: "mcq",
                points: 2,
                options: { a: "Belarus", b: "Estonia", c: "Letonia", d: "Lituania" },
                correctOption: "d",
                baremText: "4. d (2p)"
              },
              {
                id: "I.C.5",
                prompt: "5. Vulcani activi există în statul marcat, pe hartă, cu litera:",
                type: "mcq",
                points: 2,
                options: { a: "A", b: "B", c: "F", d: "I" },
                correctOption: "c",
                baremText: "5. c (2p)"
              }
            ]
          },
          {
            letter: "D",
            instruction: "Prezentați trei deosebiri între clima statului marcat, pe hartă, cu litera D şi clima statului marcat, pe hartă, cu litera H.",
            notes: [
              "Nota 1: Deosebirile se pot referi la oricare dintre următoarele elemente de climă: factori genetici, tip de climă, temperaturi medii anuale/vara/iarna, amplitudine termică, precipitaţii medii anuale/vara/iarna, vânturi cu frecvenţă ridicată, alte aspecte climatice.",
              "Nota 2: Punctajul complet va fi acordat numai dacă deosebirile vor fi prezentate comparativ şi nu separat.",
              "Nota 3: Nu este necesară precizarea numelor statelor, se poate face referire la statele respective cu literele cu care sunt marcate pe hartă."
            ],
            maxPoints: 6,
            items: [
              {
                id: "I.D",
                prompt: "Prezentați cele trei deosebiri comparative între clima statului D și clima statului H:",
                type: "open_text",
                points: 6,
                pointSteps: [0, 1, 2, 3, 4, 5, 6],
                baremText: "Se acordă câte 2p pentru fiecare deosebire corect prezentată între clima statului marcat, pe hartă, cu litera D (Belgia) şi clima statului marcat, pe hartă, cu litera H (Republica Moldova). Punctajul complet va fi acordat numai dacă deosebirile vor fi prezentate comparativ şi nu separat. Pentru prezentarea separată a celor două state se acordă jumătate de punctaj. Pentru fiecare răspuns parţial corect/incomplet se acordă câte 1p.",
                modelAnswer: "1. Tipul de climă: în statul D (Belgia) predomină clima temperat-oceanică, în timp ce în statul H (Republica Moldova) se întâlnește clima temperat-continentală.\n2. Precipitațiile medii anuale: în statul D precipitațiile sunt mai bogate (800–1000 mm/an, repartizate uniform), comparativ cu statul H, unde precipitațiile sunt mai reduse (450–600 mm/an).\n3. Amplitudinea termică anuală: în statul D amplitudinea termică este mai mică (cca 15°C, cu ierni blânde și veri răcoroase), pe când în statul H amplitudinea termică este mai mare (peste 22–25°C, cu ierni geroase și veri calde)."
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
                prompt: "1. un factor natural care influențează diversitatea învelișului biopedogeografic în Europa.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "1. Se acordă 2p pentru un factor natural corect prezentat. Pentru răspuns parţial corect/incomplet se acordă 1p.",
                modelAnswer: "Clima (varietatea zonelor climatice de la sud la nord – mediteraneeană, temperată, subpolară) determină zonalitatea latitudinală a vegetației și solurilor (de la păduri și tufișuri mediteraneene și soluri terra rossa în sud, la păduri de foioase/conifere și tundră în nord). De asemenea, relieful impune etajarea altitudinală a vegetației și solurilor în zonele montane."
              },
              {
                id: "I.E.2",
                prompt: "2. o cauză care determină densitatea ridicată a populației în Țările de Jos (Olanda).",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "2. Se acordă 2p pentru o cauză corect prezentată. Pentru răspuns parţial corect/incomplet se acordă 1p.",
                modelAnswer: "Nivelul ridicat de dezvoltare economică (porturi mari precum Rotterdam, industrie și servicii avansate, agricultură intensivă) și relieful jos de câmpie, favorabil locuirii și dezvoltării unei rețele dense de așezări urbane (conurbația Randstad), pe o suprafață teritorială relativ redusă."
              }
            ]
          }
        ]
      },
      II: {
        title: "SUBIECTUL al II-lea",
        maxPoints: 30,
        mapImage: "assets/images/2024-var-08/map_ro.png",
        mapCaption: "Harta de mai sus se referă la subiectul II A – D. Pe hartă sunt marcate unităţi de relief cu litere, râuri cu numere de la 1 la 6 şi oraşe cu numere de la 7 la 12.",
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
                acceptedAnswers: ["Botoșani", "Botosani"],
                numericRange: null,
                unit: "",
                baremText: "1. 8 – Botoșani (2p)"
              },
              {
                id: "II.A.2",
                prompt: "2. numele râului marcat, pe hartă, cu numărul 1.",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Siret"],
                numericRange: null,
                unit: "",
                baremText: "2. 1 – Siret (2p)"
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
                prompt: "1. Orașul marcat, pe hartă, cu numărul 11 se numește ...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Giurgiu"],
                numericRange: null,
                unit: "",
                baremText: "1. 11 – Giurgiu (2p)"
              },
              {
                id: "II.B.2",
                prompt: "2. Hidrocentrala Porțile de Fier I se află pe artera hidrografică marcată, pe hartă, cu numărul ...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["6"],
                numericRange: [6, 6],
                unit: "",
                baremText: "2. 6 (2p)"
              },
              {
                id: "II.B.3",
                prompt: "3. Cel mai mare oraș, ca număr de locuitori, pe care îl străbate râul marcat, pe hartă, cu numărul 5 se numește ...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["București", "Bucuresti"],
                numericRange: null,
                unit: "",
                baremText: "3. București (2p)"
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
                prompt: "1. Zăcăminte de petrol, gaze naturale și cărbuni se găsesc în subunitatea de relief marcată, pe hartă, cu litera:",
                type: "mcq",
                points: 2,
                options: { a: "A", b: "B", c: "C", d: "D" },
                correctOption: "b",
                baremText: "1. b (2p)"
              },
              {
                id: "II.C.2",
                prompt: "2. Orașul marcat, pe hartă, cu numărul 10 se numește:",
                type: "mcq",
                points: 2,
                options: { a: "Bacău", b: "Focșani", c: "Iași", d: "Vaslui" },
                correctOption: "d",
                baremText: "2. d (2p)"
              },
              {
                id: "II.C.3",
                prompt: "3. Rafinării de petrol se găsesc în orașul marcat, pe hartă, cu numărul:",
                type: "mcq",
                points: 2,
                options: { a: "7", b: "9", c: "10", d: "12" },
                correctOption: "b",
                baremText: "3. b (2p)"
              },
              {
                id: "II.C.4",
                prompt: "4. Influențe climatice (scandinavo)-baltice pătrund în subunitatea de relief marcată, pe hartă, cu litera:",
                type: "mcq",
                points: 2,
                options: { a: "A", b: "B", c: "C", d: "D" },
                correctOption: "a",
                baremText: "4. a (2p)"
              },
              {
                id: "II.C.5",
                prompt: "5. Râul marcat, pe hartă, cu numărul 4 se numește:",
                type: "mcq",
                points: 2,
                options: { a: "Cerna", b: "Jiu", c: "Lotru", d: "Motru" },
                correctOption: "b",
                baremText: "5. b (2p)"
              }
            ]
          },
          {
            letter: "D",
            instruction: "Prezentați trei deosebiri între relieful subunităţii marcate, pe hartă, cu litera G şi relieful subunităţii marcate, pe hartă, cu litera H.",
            notes: [
              "Nota 1: Deosebirile se pot referi la oricare dintre următoarele aspecte ale reliefului: mod de formare, categorii/tipuri de roci pe care s-a format relieful, altitudini, gradul de fragmentare, trepte de relief, tipuri genetice de relief, orientarea culmilor şi a văilor principale, dispunerea depresiunilor, alte aspecte specifice ale reliefului.",
              "Nota 2: Punctajul complet va fi acordat numai dacă cele trei deosebiri vor fi prezentate comparativ şi nu separat.",
              "Nota 3: Nu este necesară precizarea numelor unităților de relief, se poate face referire la unităţile de relief respective cu literele cu care sunt marcate pe hartă."
            ],
            maxPoints: 6,
            items: [
              {
                id: "II.D",
                prompt: "Prezentați cele trei deosebiri comparative între relieful subunității G și relieful subunității H:",
                type: "open_text",
                points: 6,
                pointSteps: [0, 1, 2, 3, 4, 5, 6],
                baremText: "Se acordă câte 2p pentru fiecare deosebire corect prezentată între relieful subunităţii marcate, pe hartă, cu litera G (Carpații Curburii/Grupa Sudică a Carpaților Orientali) şi relieful subunităţii marcate, pe hartă, cu litera H (Podișul Târnavelor). Punctajul complet va fi acordat numai dacă deosebirile vor fi prezentate comparativ şi nu separat. Pentru tratarea separată a celor două unităţi de relief se acordă jumătate din punctaj. Pentru fiecare răspuns parţial corect/incomplet se acordă câte 1p.",
                modelAnswer: "1. Modul de formare: subunitatea G (Carpații Curburii) s-a format prin încrețirea scoarței terestre în orogeneza alpină, în timp ce subunitatea H (Podișul Târnavelor) s-a format prin sedimentare în bazinul Transilvaniei și modelare fluviatilă.\n2. Altitudinile: în subunitatea G altitudinile sunt mai mari, depășind 1900 m (Vf. Ciucaș – 1954 m), pe când în subunitatea H altitudinile sunt mai reduse, între 500 și 700 m.\n3. Alcătuirea petrografică: subunitatea G este alcătuită din roci sedimentare cutate (fliș – gresii, marne, conglomerate), în timp ce subunitatea H este alcătuită din roci sedimentare necutate sau ușor boltite în domuri (argile, marne, nisipuri, pietrișuri)."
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
                prompt: "1. Prezentați o cauză a prezenței lacurilor glaciare în Carpații Românești.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "1. Se acordă 2p pentru o cauză corect prezentată. Pentru răspuns parţial corect/incomplet se acordă 1p.",
                modelAnswer: "În Cuaternar, pe culmile înalte (peste 1800–2000 m) s-au instalat ghețari montani care au săpat circuri glaciare; după topirea ghețarilor, în aceste excavații s-a acumulat apa provenită din topirea zăpezilor și din precipitații, formând lacurile glaciare."
              },
              {
                id: "II.E.2",
                prompt: "2. Precizați numele a două subunități de relief (din Carpații Românești) în care există lacuri glaciare.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "2. Se acordă câte 1p pentru fiecare subunitate de relief precizată corect.",
                modelAnswer: "Munții Făgăraș, Munții Retezat (sau Munții Parâng, Munții Rodnei, Munții Țarcu-Godeanu)."
              }
            ]
          }
        ]
      },
      III: {
        title: "SUBIECTUL al III-lea",
        maxPoints: 30,
        chartImage: "assets/images/2024-var-08/chart.png",
        chartCaption: "Reprezentarea grafică de mai jos se referă la subiectul III A-B și prezintă lungimea în km a unor cursuri de apă de pe teritoriul României. Sursa: Anuarul statistic al României, 2022, INS",
        sections: [
          {
            letter: "A",
            instruction: "Precizați:",
            maxPoints: 4,
            items: [
              {
                id: "III.A.1",
                prompt: "1. numele cursului de apă cu cea mai mare lungime și valoarea acesteia;",
                type: "multi_short_text",
                points: 2,
                fields: [
                  { label: "Cursul de apă", points: 1, acceptedAnswers: ["Dunărea", "Dunarea"] },
                  { label: "Lungimea (km)", points: 1, numericRange: [1050, 1100] }
                ],
                baremText: "1. Dunărea – 1p; se acceptă orice valoare cuprinsă între 1.050 și 1.100 km – 1p"
              },
              {
                id: "III.A.2",
                prompt: "2. numele cursului de apă cu cea mai mică lungime și valoarea acesteia.",
                type: "multi_short_text",
                points: 2,
                fields: [
                  { label: "Cursul de apă", points: 1, acceptedAnswers: ["Prahova"] },
                  { label: "Lungimea (km)", points: 1, numericRange: [190, 210] }
                ],
                baremText: "2. Prahova – 1p; se acceptă orice valoare cuprinsă între 190 și 210 km – 1p"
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
                prompt: "1. Calculați cu cât este mai mare lungimea râului Mureș (în România) față de cea a râului Olt.",
                type: "short_text",
                points: 2,
                acceptedAnswers: [],
                numericRange: [120, 180],
                unit: "km",
                baremText: "1. se acceptă orice valoare cuprinsă între 120 și 180 km – 2p"
              },
              {
                id: "III.B.2",
                prompt: "2. Calculați cu cât este mai mare lungimea râului Dâmbovița față de cea a râului Prahova.",
                type: "short_text",
                points: 2,
                acceptedAnswers: [],
                numericRange: [70, 100],
                unit: "km",
                baremText: "2. se acceptă orice valoare cuprinsă între 70 și 100 km – 2p"
              },
              {
                id: "III.B.3",
                prompt: "3. Precizați numele a două capitale europene traversate de cursul de apă cu cea mai mare lungime.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "3. Se acordă câte 1p pentru fiecare capitală europeană traversată de Dunăre.",
                modelAnswer: "Viena, Budapesta (sau Bratislava, Belgrad)."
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
                prompt: "1. trei unități de relief;",
                type: "open_text",
                points: 3,
                pointSteps: [0, 1, 2, 3],
                baremText: "1. 3 unități de relief – 3p (câte 1p pentru fiecare)",
                modelAnswer: "Munții Alpi, Munții Pirinei, Masivul Central Francez (sau Bazinul Parisului, Câmpia Aquitaniei, Munții Jura, Munții Vosgi)."
              },
              {
                id: "III.C.2",
                prompt: "2. trei ape curgătoare;",
                type: "open_text",
                points: 3,
                pointSteps: [0, 1, 2, 3],
                baremText: "2. 3 ape curgătoare – 3p (câte 1p pentru fiecare)",
                modelAnswer: "Sena, Loara, Ron (sau Garonne, Rin)."
              },
              {
                id: "III.C.3",
                prompt: "3. patru orașe.",
                type: "open_text",
                points: 4,
                pointSteps: [0, 1, 2, 3, 4],
                baremText: "3. 4 orașe – 4p (câte 1p pentru fiecare)",
                modelAnswer: "Paris, Lyon, Marsilia, Bordeaux (sau Toulouse, Nisa, Strasbourg, Lille, Nantes)."
              }
            ]
          },
          {
            letter: "D",
            instruction: "Tabelul de mai jos prezintă numărul imigranților și pe cel al emigranților din Republica Moldova, în anii 2014 și 2018. Sursa: Biroul Național de Statistică al Republicii Moldova",
            table: {
              headers: ["", "2014", "2018"],
              rows: [
                ["Imigranți", "98.709 persoane", "116.385 persoane"],
                ["Emigranți", "123.379 persoane", "158.142 persoane"]
              ]
            },
            maxPoints: 6,
            items: [
              {
                id: "III.D.1",
                prompt: "1. Calculaţi diferența dintre numărul imigranților și numărul emigranților din Republica Moldova (bilanțul migratoriu al populației) în anul 2014.",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["-24.670", "-24670", "-24.670 persoane", "-24670 persoane"],
                numericRange: [-24670, -24670],
                unit: "persoane",
                baremText: "1. -24.670 persoane – 2p"
              },
              {
                id: "III.D.2",
                prompt: "2. Calculaţi cu cât a crescut numărul de emigranți din Republica Moldova în anul 2018 față de anul 2014.",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["34.763", "34763", "34.763 persoane", "34763 persoane"],
                numericRange: [34763, 34763],
                unit: "persoane",
                baremText: "2. 34.763 persoane – 2p"
              },
              {
                id: "III.D.3",
                prompt: "3. Prezentați o cauză care determină mișcarea migratorie a populației din Republica Moldova.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "3. Se acordă 2p pentru o cauză corect prezentată. Pentru răspuns parţial corect/incomplet se acordă 1p.",
                modelAnswer: "Nivelul mai redus de dezvoltare economică și al veniturilor (salariilor), precum și lipsa locurilor de muncă bine plătite, determină o parte importantă a populației active să emigreze spre statele mai dezvoltate din Uniunea Europeană sau alte regiuni."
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
                prompt: "1. anul în care România a devenit stat membru al Uniunii Europene.",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["2007"],
                numericRange: [2007, 2007],
                unit: "",
                baremText: "1. 2007 – 2p"
              },
              {
                id: "III.E.2",
                prompt: "2. numele a douǎ state vecine cu România, membre ale Uniunii Europene.",
                type: "multi_short_text",
                points: 2,
                fields: [
                  { label: "Statul 1", points: 1, acceptedAnswers: ["Bulgaria", "Ungaria"] },
                  { label: "Statul 2", points: 1, acceptedAnswers: ["Ungaria", "Bulgaria"] }
                ],
                baremText: "2. Bulgaria – 1p; Ungaria – 1p"
              }
            ]
          }
        ]
      }
    }
  },
  {
    id: "2024-var-04",
    year: 2024,
    session: "Sesiunea specială",
    variant: "Varianta 4",
    pdfSubject: "assets/pdfs/E_d_geografie_2024_var_04_LRO.pdf",
    pdfBarem: "assets/pdfs/E_d_geografie_2024_bar_04_LRO.pdf",
    subjects: {
      I: {
        title: "SUBIECTUL I",
        maxPoints: 30,
        mapImage: "assets/images/2024-var-04/map_eu.png",
        mapCaption: "Harta de mai sus se referă la subiectul I A – E. Pe hartă sunt marcate state cu litere şi oraşe-capitală cu numere.",
        sections: [
          {
            letter: "A",
            instruction: "Precizaţi:",
            maxPoints: 4,
            items: [
              {
                id: "I.A.1",
                prompt: "1. numele statului marcat, pe hartă, cu litera E;",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Irlanda"],
                numericRange: null,
                unit: "",
                baremText: "1. E – Irlanda (2p)"
              },
              {
                id: "I.A.2",
                prompt: "2. numele oraşului-capitală marcat, pe hartă, cu numărul 5.",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Budapesta"],
                numericRange: null,
                unit: "",
                baremText: "2. 5 – Budapesta (2p)"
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
                acceptedAnswers: ["Berlin"],
                numericRange: null,
                unit: "",
                baremText: "1. 15 – Berlin (2p)"
              },
              {
                id: "I.B.2",
                prompt: "2. Statul marcat, pe hartă, cu litera C se numește ...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Polonia"],
                numericRange: null,
                unit: "",
                baremText: "2. C – Polonia (2p)"
              },
              {
                id: "I.B.3",
                prompt: "3. Câmpia Voivodinei (parte a Câmpiei Panonice) se află în statul marcat, pe hartă, cu litera ...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["H"],
                numericRange: null,
                unit: "",
                baremText: "3. H (2p)"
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
                options: { a: "9", b: "10", c: "12", d: "14" },
                correctOption: "c",
                baremText: "1. c (2p)"
              },
              {
                id: "I.C.2",
                prompt: "2. Orașul-capitală marcat, pe hartă, cu numărul 13 se numește:",
                type: "mcq",
                points: 2,
                options: { a: "București", b: "Ljubljana", c: "Sofia", d: "Zagreb" },
                correctOption: "c",
                baremText: "2. c (2p)"
              },
              {
                id: "I.C.3",
                prompt: "3. Munții Alpi și Munții Pirinei se găsesc pe teritoriul statului marcat, pe hartă, cu litera:",
                type: "mcq",
                points: 2,
                options: { a: "A", b: "B", c: "C", d: "D" },
                correctOption: "d",
                baremText: "3. d (2p)"
              },
              {
                id: "I.C.4",
                prompt: "4. Statul insular marcat, pe hartă, cu litera G se numește:",
                type: "mcq",
                points: 2,
                options: { a: "Albania", b: "Cipru", c: "Grecia", d: "Malta" },
                correctOption: "d",
                baremText: "4. d (2p)"
              },
              {
                id: "I.C.5",
                prompt: "5. Fluviul Nipru străbate orașul-capitală marcat, pe hartă, cu numărul:",
                type: "mcq",
                points: 2,
                options: { a: "1", b: "6", c: "8", d: "9" },
                correctOption: "b",
                baremText: "5. b (2p)"
              }
            ]
          },
          {
            letter: "D",
            instruction: "Prezentați trei deosebiri între clima statului marcat, pe hartă, cu litera A şi clima statului marcat, pe hartă, cu litera I.",
            notes: [
              "Nota 1: Deosebirile se pot referi la oricare dintre următoarele elemente de climă: factori genetici, tip de climă, temperaturi medii anuale/vara/iarna, amplitudine termică, precipitaţii medii anuale/vara/iarna, vânturi cu frecvenţă ridicată, alte aspecte climatice.",
              "Nota 2: Punctajul complet va fi acordat numai dacă deosebirile vor fi prezentate comparativ şi nu separat.",
              "Nota 3: Nu este necesară precizarea numelor statelor, se poate face referire la statele respective cu literele cu care sunt marcate pe hartă."
            ],
            maxPoints: 6,
            items: [
              {
                id: "I.D",
                prompt: "Prezentați cele trei deosebiri comparative între clima statului A și clima statului I:",
                type: "open_text",
                points: 6,
                pointSteps: [0, 1, 2, 3, 4, 5, 6],
                baremText: "Se acordă câte 2p pentru fiecare deosebire corect formulată între clima statului marcat, pe hartă, cu litera A (Italia) şi clima statului marcat, pe hartă, cu litera I (Republica Moldova). Punctajul complet va fi acordat numai dacă deosebirile vor fi prezentate comparativ şi nu separat. Pentru prezentarea separată a celor două state se acordă jumătate de punctaj. Pentru fiecare răspuns parţial corect/incomplet se acordă câte 1p.",
                modelAnswer: "1. Tipul de climă: în statul A (Italia) predomină clima mediteraneeană (subtropicală), cu etajare montană în Alpi, în timp ce în statul I (Republica Moldova) predomină clima temperat-continentală.\n2. Temperaturile medii anuale: în statul A temperaturile medii anuale sunt mai ridicate (15–18°C în peninsula italiană), pe când în statul I sunt mai scăzute (8–10°C).\n3. Regimul precipitațiilor: în statul A precipitațiile cad preponderent iarna, iar verile sunt secetoase (600–800 mm/an), în timp ce în statul I precipitațiile cad mai ales vara (450–600 mm/an)."
              }
            ]
          },
          {
            letter: "E",
            instruction: "Prezentați două cauze ale densității reduse a populației în statul marcat, pe hartă, cu litera J.",
            maxPoints: 4,
            items: [
              {
                id: "I.E",
                prompt: "Prezentați cele două cauze ale densității reduse a populației în statul J:",
                type: "open_text",
                points: 4,
                pointSteps: [0, 1, 2, 3, 4],
                baremText: "Se acordă câte 2p pentru fiecare cauză corect prezentată. Pentru fiecare răspuns parţial corect/incomplet se acordă 1p.",
                modelAnswer: "1. Clima aspră (temperat-rece și subpolară în nord, cu ierni lungi și geroase) limitează locuirea și activitățile agricole pe mari suprafețe din nordul și centrul Finlandei.\n2. Suprafața extinsă ocupată de păduri de conifere (taiga), numeroase lacuri glaciare și mlaștini reduce spațiul favorabil dezvoltării așezărilor umane."
              }
            ]
          }
        ]
      },
      II: {
        title: "SUBIECTUL al II-lea",
        maxPoints: 30,
        mapImage: "assets/images/2024-var-04/map_ro.png",
        mapCaption: "Harta de mai sus se referă la subiectul II A – E. Pe hartă sunt marcate unităţi de relief cu litere, râuri cu numere de la 1 la 6 şi oraşe cu numere de la 7 la 12.",
        sections: [
          {
            letter: "A",
            instruction: "Precizaţi:",
            maxPoints: 4,
            items: [
              {
                id: "II.A.1",
                prompt: "1. numele oraşului marcat, pe hartă, cu numărul 12;",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Buzău", "Buzau"],
                numericRange: null,
                unit: "",
                baremText: "1. 12 – Buzău (2p)"
              },
              {
                id: "II.A.2",
                prompt: "2. numele râului marcat, pe hartă, cu numărul 1.",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Bistrița", "Bistrita"],
                numericRange: null,
                unit: "",
                baremText: "2. 1 – Bistrița (2p)"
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
                prompt: "1. Râul marcat, pe hartă, cu numărul 2 se numește ...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Olt"],
                numericRange: null,
                unit: "",
                baremText: "1. 2 – Olt (2p)"
              },
              {
                id: "II.B.2",
                prompt: "2. Este situat în Carpații de Curbură orașul marcat, pe hartă, cu numărul ...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["11"],
                numericRange: [11, 11],
                unit: "",
                baremText: "2. 11 (2p)"
              },
              {
                id: "II.B.3",
                prompt: "3. Orașul Drobeta-Turnu Severin este marcat, pe hartă, cu numărul ...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["7"],
                numericRange: [7, 7],
                unit: "",
                baremText: "3. 7 (2p)"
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
                prompt: "1. Orașul marcat, pe hartă, cu numărul 9 este străbătut de râul:",
                type: "mcq",
                points: 2,
                options: { a: "Mureș", b: "Someș", c: "Someșul Mare", d: "Someșul Mic" },
                correctOption: "b",
                baremText: "1. b (2p)"
              },
              {
                id: "II.C.2",
                prompt: "2. Petrol și gaze naturale se exploatează din unitatea de relief marcată, pe hartă, cu litera:",
                type: "mcq",
                points: 2,
                options: { a: "A", b: "B", c: "C", d: "D" },
                correctOption: "a",
                baremText: "2. a (2p)"
              },
              {
                id: "II.C.3",
                prompt: "3. Influențe climatice oceanice pătrund în unitatea de relief marcată, pe hartă, cu litera:",
                type: "mcq",
                points: 2,
                options: { a: "A", b: "B", c: "F", d: "H" },
                correctOption: "c",
                baremText: "3. c (2p)"
              },
              {
                id: "II.C.4",
                prompt: "4. Râul marcat, pe hartă, cu numărul 5 se numește:",
                type: "mcq",
                points: 2,
                options: { a: "Argeș", b: "Buzău", c: "Dâmbovița", d: "Ialomița" },
                correctOption: "d",
                baremText: "4. d (2p)"
              },
              {
                id: "II.C.5",
                prompt: "5. Orașul marcat, pe hartă, cu numărul 10 se numește:",
                type: "mcq",
                points: 2,
                options: { a: "Alba Iulia", b: "Deva", c: "Petroșani", d: "Sibiu" },
                correctOption: "a",
                baremText: "5. a (2p)"
              }
            ]
          },
          {
            letter: "D",
            instruction: "Prezentați trei deosebiri între relieful subunităţii marcate, pe hartă, cu litera D şi relieful subunităţii marcate, pe hartă, cu litera E.",
            notes: [
              "Nota 1: Deosebirile se pot referi la oricare dintre următoarele aspecte ale reliefului: mod de formare, categorii/tipuri de roci pe care s-a format relieful, altitudini, gradul de fragmentare, trepte de relief, tipuri genetice de relief, orientarea culmilor şi a văilor principale, dispunerea depresiunilor, alte aspecte specifice ale reliefului.",
              "Nota 2: Punctajul complet va fi acordat numai dacă cele trei deosebiri vor fi prezentate comparativ şi nu separat.",
              "Nota 3: Nu este necesară precizarea numelor unităților de relief, se poate face referire la unităţile de relief respective cu literele cu care sunt marcate pe hartă."
            ],
            maxPoints: 6,
            items: [
              {
                id: "II.D",
                prompt: "Prezentați cele trei deosebiri comparative între relieful subunității D și relieful subunității E:",
                type: "open_text",
                points: 6,
                pointSteps: [0, 1, 2, 3, 4, 5, 6],
                baremText: "Se acordă câte 2p pentru fiecare deosebire corect formulată între relieful subunităţii marcate, pe hartă, cu litera D (Grupele Bucegi și Făgăraș) şi relieful unităţii marcate, pe hartă, cu litera E (Podișul Bârladului). Punctajul complet va fi acordat numai dacă deosebirile vor fi prezentate comparativ şi nu separat. Pentru tratarea separată a celor două unităţi de relief se acordă jumătate din punctaj. Pentru fiecare răspuns parţial corect/incomplet se acordă câte 1p.",
                modelAnswer: "1. Modul de formare: subunitatea D (Grupele Bucegi și Făgăraș) s-a format prin încrețirea scoarței terestre în orogeneza alpină, în timp ce unitatea E (Podișul Bârladului) s-a format prin sedimentare în Marea Sarmatică și modelare fluviatilă.\n2. Altitudinile: în subunitatea D altitudinile sunt mult mai mari, depășind 2500 m (Vf. Moldoveanu – 2544 m, Vf. Omu – 2505 m), pe când în unitatea E altitudinile sunt reduse, atingând maximum 561 m (Dealul Doroșanu).\n3. Tipurile de relief: în subunitatea D este prezent relieful glaciar, carstic și pe conglomerate (Babele, Sfinxul), în timp ce în unitatea E predomină relieful structural (cueste) și procesele de versant (alunecări de teren, torențialitate)."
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
                prompt: "1. Prezentați o cauză a amplasării unui combinat siderurgic în orașul marcat, pe hartă, cu numărul 8.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "1. Se acordă 2p pentru o cauză corect prezentată. Pentru răspuns parţial corect/incomplet se acordă 1p.",
                modelAnswer: "Poziția geografică a orașului Galați la Dunărea maritimă (port fluvio-maritim), care permite transportul ieftin și facil pe apă al materiilor prime din import (minereu de fier, cărbune cocsificabil) și expedierea produselor siderurgice finite."
              },
              {
                id: "II.E.2",
                prompt: "2. Prezentați un factor natural care favorizează cultivarea cerealelor în unitatea de relief marcată, pe hartă, cu litera B.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "2. Se acordă 2p pentru un factor natural corect prezentat. Pentru răspuns parţial corect/incomplet se acordă 1p.",
                modelAnswer: "Prezența solurilor fertile din clasa molisoluri (cernoziomuri și soluri bălane), dezvoltate pe depozite de loess, împreună cu relieful domol de podiș și verile calde și însorite, favorizează cultivarea pe suprafețe extinse a cerealelor (grâu, porumb, orz) în Podișul Dobrogei."
              }
            ]
          }
        ]
      },
      III: {
        title: "SUBIECTUL al III-lea",
        maxPoints: 30,
        chartImage: "assets/images/2024-var-04/chart.png",
        chartCaption: "Reprezentarea grafică de mai jos se referă la subiectul III A-B și prezintă numărul de vizitatori ai muzeelor pentru câteva mari orașe europene, la nivelul anului 2019. Sursa: Eurostat",
        sections: [
          {
            letter: "A",
            instruction: "Precizați:",
            maxPoints: 4,
            items: [
              {
                id: "III.A.1",
                prompt: "1. orașul cu cel mai mare număr de vizitatori ai muzeelor și numărul acestora;",
                type: "multi_short_text",
                points: 2,
                fields: [
                  { label: "Orașul", points: 1, acceptedAnswers: ["Roma"] },
                  { label: "Nr. vizitatori", points: 1, numericRange: [29000000, 30000000] }
                ],
                baremText: "1. Roma – 1p; se acceptă orice valoare cuprinsă între 29.000.000 și 30.000.000 vizitatori – 1p"
              },
              {
                id: "III.A.2",
                prompt: "2. orașul italian cu cel mai mic număr de vizitatori ai muzeelor și numărul acestora, conform acestei reprezentări grafice.",
                type: "multi_short_text",
                points: 2,
                fields: [
                  { label: "Orașul", points: 1, acceptedAnswers: ["Florența", "Florenta"] },
                  { label: "Nr. vizitatori", points: 1, numericRange: [11000000, 12000000] }
                ],
                baremText: "2. Florența – 1p; se acceptă orice valoare cuprinsă între 11.000.000 și 12.000.000 vizitatori – 1p"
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
                prompt: "1. Calculați diferența dintre numărul de vizitatori ai muzeelor dintre orașul-capitală al Poloniei și orașul-capitală al Ungariei.",
                type: "short_text",
                points: 2,
                acceptedAnswers: [],
                numericRange: [6500000, 8500000],
                unit: "vizitatori",
                baremText: "1. se acceptă orice valoare cuprinsă între 6.500.000 și 8.500.000 vizitatori – 2p"
              },
              {
                id: "III.B.2",
                prompt: "2. Precizați numele unui renumit muzeu din orașul străbătut de fluviul Sena.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 2],
                baremText: "2. numele unui renumit muzeu din Paris – 2p",
                modelAnswer: "Muzeul Luvru (sau Muzeul d'Orsay, Centrul Pompidou)."
              },
              {
                id: "III.B.3",
                prompt: "3. Precizați perioada istorică a apariției orașului cu cel mai mare număr de vizitatori ai muzeelor.",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Antichitate", "antichitate", "Antichitatea", "antichitatea", "epoca antică", "epoca antica"],
                numericRange: null,
                unit: "",
                baremText: "3. antichitate – 2p"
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
                prompt: "1. numele a trei state vecine;",
                type: "open_text",
                points: 3,
                pointSteps: [0, 1, 2, 3],
                baremText: "1. 3 state vecine – 3p (câte 1p pentru fiecare)",
                modelAnswer: "Albania, Macedonia de Nord, Bulgaria (sau Turcia)."
              },
              {
                id: "III.C.2",
                prompt: "2. numele unei insule sau al unui arhipelag care îi aparțin;",
                type: "open_text",
                points: 1,
                pointSteps: [0, 1],
                baremText: "2. o insulă sau un arhipelag care îi aparțin – 1p",
                modelAnswer: "Insula Creta (sau Rodos, Corfu, Arhipelagul Cicladelor, Arhipelagul Dodecanez, Insulele Ionice)."
              },
              {
                id: "III.C.3",
                prompt: "3. numele unei unități de relief;",
                type: "open_text",
                points: 1,
                pointSteps: [0, 1],
                baremText: "3. o unitate de relief – 1p",
                modelAnswer: "Munții Pindului (sau Masivul Olimp, Câmpia Tesaliei, Munții Rodopi)."
              },
              {
                id: "III.C.4",
                prompt: "4. numele a trei orașe;",
                type: "open_text",
                points: 3,
                pointSteps: [0, 1, 2, 3],
                baremText: "4. 3 orașe – 3p (câte 1p pentru fiecare)",
                modelAnswer: "Atena, Salonic, Patras (sau Pireu, Heraklion, Larisa)."
              },
              {
                id: "III.C.5",
                prompt: "5. două culturi agricole specifice.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "5. 2 culturi agricole specifice – 2p (câte 1p pentru fiecare)",
                modelAnswer: "Măslinul, vița-de-vie (sau citricele, bumbacul, tutunul)."
              }
            ]
          },
          {
            letter: "D",
            instruction: "Tabelul de mai jos prezintă evoluția ponderii energiei regenerabile în totalul energiei consumate, în patru țări europene. Sursa: Eurostat",
            table: {
              headers: ["Statul", "anul 2018", "anul 2019", "anul 2020", "anul 2021", "anul 2022"],
              rows: [
                ["Danemarca", "35.15 %", "37.02%", "31.68%", "41.00%", "41.60%"],
                ["Norvegia", "71.56 %", "71.56%", "71.56%", "71.56%", "71.56%"],
                ["Polonia", "14.93%", "15.37%", "16.10%", "15.61%", "16.87%"],
                ["Suedia", "53.91 %", "55.75%", "60.12%", "62.68%", "66.00%"]
              ]
            },
            maxPoints: 6,
            items: [
              {
                id: "III.D.1",
                prompt: "1. Precizați statul care a avut o pondere constantă a energiei regenerabile în totalul energiei consumate, pe întrega perioadă.",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Norvegia"],
                numericRange: null,
                unit: "",
                baremText: "1. Norvegia – 2p"
              },
              {
                id: "III.D.2",
                prompt: "2. Precizați statul care a avut o creștere continuă a ponderii energiei regenerabile în totalul energiei consumate în perioada 2018 – 2022.",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Suedia"],
                numericRange: null,
                unit: "",
                baremText: "2. Suedia – 2p"
              },
              {
                id: "III.D.3",
                prompt: "3. Explicați procentul mic (comparativ cu celelalte state din tabel) al ponderii energiei regenerabile în totalul energiei consumate în Polonia.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "3. Se acordă 2p pentru o explicație corect prezentată. Pentru răspuns parţial corect/incomplet se acordă 1p.",
                modelAnswer: "Polonia dispune de rezerve foarte bogate de cărbuni (huilă în Bazinul Sileziei și lignit), astfel încât sistemul său energetic se bazează tradițional și în proporție majoritară pe termocentrale pe cărbune, iar potențialul hidroenergetic este redus din cauza reliefului predominant de câmpie."
              }
            ]
          },
          {
            letter: "E",
            instruction: "Prezentați:",
            maxPoints: 4,
            items: [
              {
                id: "III.E.1",
                prompt: "1. o cauză a despăduririlor din Europa Sudică (Mediteraneeană);",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "1. Se acordă 2p pentru o cauză corect prezentată. Pentru răspuns parţial corect/incomplet se acordă 1p.",
                modelAnswer: "Incendiile frecvente de vegetație din timpul verilor calde și secetoase sau defrișările masive efectuate încă din Antichitate pentru extinderea terenurilor agricole, a pășunilor și pentru construcția de nave și așezări."
              },
              {
                id: "III.E.2",
                prompt: "2. un argument care să arate importanța construirii canalelor navigabile de legătură dintre Marea Nordului și Marea Neagră.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "2. Se acordă 2p pentru un argument corect prezentat. Pentru răspuns parţial corect/incomplet se acordă 1p.",
                modelAnswer: "Realizarea axei navigabile transeuropene Rin–Main–Dunăre–Canalul Dunăre-Marea Neagră scurtează semnificativ distanța și reduce costurile de transport al mărfurilor între Europa Occidentală (portul Rotterdam) și Europa de Est/Asia (portul Constanța), stimulând comerțul european."
              }
            ]
          }
        ]
      }
    }
  },
  {
    id: "2024-simulare",
    year: 2024,
    session: "Simulare clasa a XII-a",
    variant: "Simulare",
    pdfSubject: "assets/pdfs/E_d_geografie_2024_var_simulare_LRO.pdf",
    pdfBarem: "assets/pdfs/E_d_geografie_2024_bar_simulare_LRO.pdf",
    subjects: {
      I: {
        title: "SUBIECTUL I",
        maxPoints: 30,
        mapImage: "assets/images/2024-simulare/map_eu.png",
        mapCaption: "Harta de mai sus se referă la subiectul I A – E. Pe hartă sunt marcate state cu litere şi oraşe-capitală cu numere.",
        sections: [
          {
            letter: "A",
            instruction: "Precizaţi:",
            maxPoints: 4,
            items: [
              {
                id: "I.A.1",
                prompt: "1. numele statului marcat, pe hartă, cu litera F;",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Polonia"],
                numericRange: null,
                unit: "",
                baremText: "1. F – Polonia (2p)"
              },
              {
                id: "I.A.2",
                prompt: "2. numele oraşului-capitală marcat, pe hartă, cu numărul 5.",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Chișinău", "Chisinau"],
                numericRange: null,
                unit: "",
                baremText: "2. 5 – Chișinău (2p)"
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
                prompt: "1. Orașul-capitală marcat, pe hartă, cu numărul 1 se numește ...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Dublin"],
                numericRange: null,
                unit: "",
                baremText: "1. 1 – Dublin (2p)"
              },
              {
                id: "I.B.2",
                prompt: "2. Statul marcat, pe hartă, cu litera I se numește ...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Elveția", "Elvetia"],
                numericRange: null,
                unit: "",
                baremText: "2. I – Elveția (2p)"
              },
              {
                id: "I.B.3",
                prompt: "3. Orașul Podgorica este capitala statului marcat, pe hartă, cu litera ...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["D"],
                numericRange: null,
                unit: "",
                baremText: "3. D (2p)"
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
                prompt: "1. Orașul-capitală marcat, pe hartă, cu numărul 7 se numește:",
                type: "mcq",
                points: 2,
                options: { a: "Sarajevo", b: "Skopje", c: "Tirana", d: "Zagreb" },
                correctOption: "b",
                baremText: "1. b (2p)"
              },
              {
                id: "I.C.2",
                prompt: "2. Orașul-capitală Amsterdam este marcat, pe hartă, cu numărul:",
                type: "mcq",
                points: 2,
                options: { a: "8", b: "10", c: "13", d: "14" },
                correctOption: "a",
                baremText: "2. a (2p)"
              },
              {
                id: "I.C.3",
                prompt: "3. Fluviul Nipru străbate orașul-capitală marcat, pe hartă, cu numărul:",
                type: "mcq",
                points: 2,
                options: { a: "2", b: "4", c: "5", d: "11" },
                correctOption: "b",
                baremText: "3. b (2p)"
              },
              {
                id: "I.C.4",
                prompt: "4. Statul marcat, pe hartă, cu litera B se numește:",
                type: "mcq",
                points: 2,
                options: { a: "Belarus", b: "Estonia", c: "Finlanda", d: "Lituania" },
                correctOption: "c",
                baremText: "4. c (2p)"
              },
              {
                id: "I.C.5",
                prompt: "5. În partea de nord-est a statului marcat, pe hartă, cu litera A se află Munții:",
                type: "mcq",
                points: 2,
                options: { a: "Apenini", b: "Carpați", c: "Dinarici", d: "Pirinei" },
                correctOption: "d",
                baremText: "5. d (2p)"
              }
            ]
          },
          {
            letter: "D",
            instruction: "Prezentați trei deosebiri între clima statului marcat, pe hartă, cu litera E şi clima statului marcat, pe hartă, cu litera H.",
            notes: [
              "Nota 1: Deosebirile se pot referi la oricare dintre următoarele elemente de climă: factori genetici, tip de climă, temperaturi medii anuale/vara/iarna, amplitudine termică, precipitaţii medii anuale/vara/iarna, vânturi cu frecvenţă ridicată, alte aspecte climatice.",
              "Nota 2: Punctajul complet va fi acordat numai dacă deosebirile vor fi prezentate comparativ şi nu separat.",
              "Nota 3: Nu este necesară precizarea numelor statelor, se poate face referire la statele respective cu literele cu care sunt marcate pe hartă."
            ],
            maxPoints: 6,
            items: [
              {
                id: "I.D",
                prompt: "Prezentați cele trei deosebiri comparative între clima statului E și clima statului H:",
                type: "open_text",
                points: 6,
                pointSteps: [0, 1, 2, 3, 4, 5, 6],
                baremText: "Se acordă câte 2p pentru fiecare deosebire corect prezentată între clima statului marcat, pe hartă, cu litera E (Regatul Unit al Marii Britanii și Irlandei de Nord) şi clima statului marcat, pe hartă, cu litera H (Grecia). Punctajul complet va fi acordat numai dacă deosebirile vor fi prezentate comparativ şi nu separat. Pentru prezentarea separată a celor două state se acordă jumătate de punctaj. Pentru fiecare răspuns parţial corect/incomplet se acordă câte 1p.",
                modelAnswer: "1. Tipul de climă: în statul E (Regatul Unit) predomină clima temperat-oceanică, în timp ce în statul H (Grecia) predomină clima mediteraneeană (subtropicală).\n2. Temperaturile medii anuale: în statul E temperaturile medii anuale sunt mai scăzute (8–11°C), pe când în statul H sunt mai ridicate (16–18°C).\n3. Precipitațiile medii anuale: în statul E precipitațiile sunt mai bogate (peste 1000–1500 mm/an în vest, repartizate tot anul), comparativ cu statul H, unde precipitațiile sunt mai reduse (400–800 mm/an) și cad preponderent iarna, verile fiind secetoase."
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
                prompt: "1. Explicați faptul că în statul marcat, pe hartă, cu litera G densitatea populației este mare.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "1. Se acordă 2p pentru o explicație corectă. Pentru răspuns parţial corect/incomplet se acordă 1p.",
                modelAnswer: "Belgia are un nivel foarte ridicat de dezvoltare economică (industrie, servicii, comerț și instituții europene la Bruxelles), o rețea densă de orașe și un relief predominant jos (de câmpie și podiș jos), favorabil locuirii, pe o suprafață teritorială mică."
              },
              {
                id: "I.E.2",
                prompt: "2. Precizați numele a două unități de relief din statul marcat, pe hartă, cu litera C.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "2. Se acordă câte 1p pentru numele fiecărei unități de relief din Ungaria.",
                modelAnswer: "Câmpia Panonică (Marea Câmpie Ungară / Alföld), Munții Bakony (sau Munții Matra, Munții Bükk, Câmpia Mică / Kisalföld)."
              }
            ]
          }
        ]
      },
      II: {
        title: "SUBIECTUL al II-lea",
        maxPoints: 30,
        mapImage: "assets/images/2024-simulare/map_ro.png",
        mapCaption: "Harta de mai sus se referă la subiectul II A – D. Pe hartă sunt marcate unităţi de relief cu litere, râuri cu numere de la 1 la 6 şi oraşe cu numere de la 7 la 12.",
        sections: [
          {
            letter: "A",
            instruction: "Precizaţi:",
            maxPoints: 4,
            items: [
              {
                id: "II.A.1",
                prompt: "1. numele oraşului marcat, pe hartă, cu numărul 11;",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Sibiu"],
                numericRange: null,
                unit: "",
                baremText: "1. 11 – Sibiu (2p)"
              },
              {
                id: "II.A.2",
                prompt: "2. numele râului marcat, pe hartă, cu numărul 4.",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Bârlad", "Barlad"],
                numericRange: null,
                unit: "",
                baremText: "2. 4 – Bârlad (2p)"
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
                prompt: "1. Orașul marcat, pe hartă, cu numărul 8 se numește ...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Tulcea"],
                numericRange: null,
                unit: "",
                baremText: "1. 8 – Tulcea (2p)"
              },
              {
                id: "II.B.2",
                prompt: "2. Influențe climatice submediteraneene pătrund în unitatea de relief marcată, pe hartă, cu litera ...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["H"],
                numericRange: null,
                unit: "",
                baremText: "2. H (2p)"
              },
              {
                id: "II.B.3",
                prompt: "3. Râul marcat, pe hartă, cu numărul 5 se numește ...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Prut"],
                numericRange: null,
                unit: "",
                baremText: "3. Prut (2p)"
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
                prompt: "1. Orașul marcat, pe hartă, cu numărul 7 este străbătut de râul:",
                type: "mcq",
                points: 2,
                options: { a: "Bistrița", b: "Moldova", c: "Siret", d: "Suceava" },
                correctOption: "d",
                baremText: "1. d (2p)"
              },
              {
                id: "II.C.2",
                prompt: "2. Soluri din clasa molisoluri (de tip cernoziom) se găsesc pe suprafețe mari în unitățile de relief marcate, pe hartă, cu literele:",
                type: "mcq",
                points: 2,
                options: { a: "A și F", b: "B și C", c: "D și E", d: "G și H" },
                correctOption: "a",
                baremText: "2. a (2p)"
              },
              {
                id: "II.C.3",
                prompt: "3. Relief vulcanic s-a format în unitatea de relief marcată, pe hartă, cu litera:",
                type: "mcq",
                points: 2,
                options: { a: "A", b: "D", c: "E", d: "G" },
                correctOption: "b",
                baremText: "3. b (2p)"
              },
              {
                id: "II.C.4",
                prompt: "4. Râul marcat, pe hartă, cu numărul 6 se numește:",
                type: "mcq",
                points: 2,
                options: { a: "Barcău", b: "Crișul Repede", c: "Mureș", d: "Someș" },
                correctOption: "d",
                baremText: "4. d (2p)"
              },
              {
                id: "II.C.5",
                prompt: "5. Orașul marcat, pe hartă, cu numărul 9 se numește:",
                type: "mcq",
                points: 2,
                options: { a: "Alexandria", b: "Craiova", c: "Râmnicu Vâlcea", d: "Slatina" },
                correctOption: "d",
                baremText: "5. d (2p)"
              }
            ]
          },
          {
            letter: "D",
            instruction: "Prezentați trei deosebiri între relieful unităţii marcate, pe hartă, cu litera C şi relieful unităţii marcate, pe hartă, cu litera E.",
            notes: [
              "Nota 1: Deosebirile se pot referi la oricare dintre următoarele aspecte ale reliefului: mod de formare, categorii/tipuri de roci pe care s-a format relieful, altitudini, gradul de fragmentare, trepte de relief, tipuri genetice de relief, orientarea culmilor şi a văilor principale, dispunerea depresiunilor, alte aspecte specifice ale reliefului.",
              "Nota 2: Punctajul complet va fi acordat numai dacă cele trei deosebiri vor fi prezentate comparativ şi nu separat.",
              "Nota 3: Nu este necesară precizarea numelor unităților de relief, se poate face referire la unităţile de relief respective cu literele cu care sunt marcate pe hartă."
            ],
            maxPoints: 6,
            items: [
              {
                id: "II.D",
                prompt: "Prezentați cele trei deosebiri comparative între relieful unității C și relieful unității E:",
                type: "open_text",
                points: 6,
                pointSteps: [0, 1, 2, 3, 4, 5, 6],
                baremText: "Se acordă câte 2p pentru fiecare deosebire corect prezentată între relieful unităţii marcate, pe hartă, cu litera C (Munții Apuseni) şi relieful unităţii marcate, pe hartă, cu litera E (Câmpia Moldovei/Jijiei). Punctajul complet va fi acordat numai dacă deosebirile vor fi prezentate comparativ şi nu separat. Pentru tratarea separată a celor două unităţi de relief se acordă jumătate din punctaj. Pentru fiecare răspuns parţial corect/incomplet se acordă câte 1p.",
                modelAnswer: "1. Modul de formare: unitatea C (Munții Apuseni) s-a format prin încrețirea scoarței terestre în orogeneza alpină și vulcanism, în timp ce unitatea E (Câmpia Moldovei/Jijiei) s-a format prin sedimentare în Marea Sarmatică și eroziune diferențială.\n2. Altitudinile: în unitatea C altitudinile sunt mult mai mari, ajungând la 1849 m (Vf. Bihor / Curcubăta Mare), pe când în unitatea E altitudinile sunt mici, în general sub 200–250 m.\n3. Alcătuirea petrografică: unitatea C are un mozaic petrografic (șisturi cristaline, calcare, roci vulcanice, sedimentare), în timp ce unitatea E este alcătuită din roci sedimentare (argile, marne, nisipuri)."
              }
            ]
          },
          {
            letter: "E",
            instruction: "Prezentați o cauză și o consecință ale bilanțului (sporului) natural negativ al populației României.",
            maxPoints: 4,
            items: [
              {
                id: "II.E",
                prompt: "Prezentați o cauză și o consecință ale bilanțului (sporului) natural negativ al populației României:",
                type: "open_text",
                points: 4,
                pointSteps: [0, 1, 2, 3, 4],
                baremText: "Se acordă 2p pentru o cauză și 2p pentru o consecință corect prezentate. Pentru fiecare răspuns parţial corect/incomplet se acordă 1p.",
                modelAnswer: "Cauză: scăderea natalității ca urmare a dificultăților economice, emigrării populației tinere, planificării familiale și creșterii vârstei la căsătorie, în timp ce mortalitatea a rămas ridicată pe fondul îmbătrânirii demografice.\nConsecință: scăderea numerică a populației totale și reducerea forței de muncă active, ceea ce pune presiune pe sistemul public de pensii și de asigurări sociale."
              }
            ]
          }
        ]
      },
      III: {
        title: "SUBIECTUL al III-lea",
        maxPoints: 30,
        chartImage: "assets/images/2024-simulare/chart.png",
        chartCaption: "Reprezentarea grafică de mai jos se referă la subiectul III A-B și prezintă temperatura și precipitațiile medii lunare de la stația meteorologică din orașul-capitală Roma. Sursa: en.climate-data.org",
        sections: [
          {
            letter: "A",
            instruction: "Precizați:",
            maxPoints: 4,
            items: [
              {
                id: "III.A.1",
                prompt: "1. valoarea minimă a temperaturii medii lunare, precum și luna în care se înregistrează;",
                type: "multi_short_text",
                points: 2,
                fields: [
                  { label: "Temperatura minimă (°C)", points: 1, numericRange: [7, 8] },
                  { label: "Luna", points: 1, acceptedAnswers: ["ianuarie", "Ianuarie", "I"] }
                ],
                baremText: "1. se acceptă orice valoare cuprinsă între 7°C și 8°C – 1p; ianuarie / I – 1p"
              },
              {
                id: "III.A.2",
                prompt: "2. valoarea maximă a cantității de precipitații medii lunare, precum și luna în care se înregistrează.",
                type: "multi_short_text",
                points: 2,
                fields: [
                  { label: "Precipitații maxime (mm)", points: 1, numericRange: [134, 136] },
                  { label: "Luna", points: 1, acceptedAnswers: ["noiembrie", "Noiembrie", "XI"] }
                ],
                baremText: "2. se acceptă orice valoare cuprinsă între 134 mm și 136 mm – 1p; noiembrie / XI – 1p"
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
                prompt: "1. Calculați amplitudinea termică medie anuală.",
                type: "short_text",
                points: 2,
                acceptedAnswers: [],
                numericRange: [17, 19],
                unit: "°C",
                baremText: "1. se acceptă orice valoare cuprinsă între 17°C și 19°C – 2p"
              },
              {
                id: "III.B.2",
                prompt: "2. Calculați diferența dintre cea mai ridicată și cea redusă cantitate de precipitații medii lunare.",
                type: "short_text",
                points: 2,
                acceptedAnswers: [],
                numericRange: [109, 113],
                unit: "mm",
                baremText: "2. se acceptă orice valoare cuprinsă între 109 mm și 113 mm – 2p"
              },
              {
                id: "III.B.3",
                prompt: "3. Precizați tipul de climă.",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["climă mediteraneeană", "clima mediteraneeana", "mediteraneeană", "mediteraneeana", "subtropicală", "subtropicala", "climă subtropicală", "clima subtropicala"],
                numericRange: null,
                unit: "",
                baremText: "3. climă mediteraneeană – 2p"
              }
            ]
          },
          {
            letter: "C",
            instruction: "Pentru Serbia, precizaţi:",
            maxPoints: 10,
            items: [
              {
                id: "III.C.1",
                prompt: "1. numele a patru state vecine;",
                type: "open_text",
                points: 4,
                pointSteps: [0, 1, 2, 3, 4],
                baremText: "1. 4 state vecine – 4p (câte 1p pentru fiecare)",
                modelAnswer: "România, Ungaria, Bulgaria, Croația (sau Bosnia și Herțegovina, Muntenegru, Macedonia de Nord, Albania)."
              },
              {
                id: "III.C.2",
                prompt: "2. numele a două unități de relief;",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "2. 2 unități de relief – 2p (câte 1p pentru fiecare)",
                modelAnswer: "Câmpia Panonică (Câmpia Voivodinei), Munții Alpii Dinarici (sau Munții Balcani, Munții Carpați)."
              },
              {
                id: "III.C.3",
                prompt: "3. numele a trei cursuri de apă;",
                type: "open_text",
                points: 3,
                pointSteps: [0, 1, 2, 3],
                baremText: "3. 3 cursuri de apă – 3p (câte 1p pentru fiecare)",
                modelAnswer: "Dunărea, Sava, Tisa (sau Morava, Drina, Timiș, Bega)."
              },
              {
                id: "III.C.4",
                prompt: "4. numele orașului-capitală.",
                type: "short_text",
                points: 1,
                acceptedAnswers: ["Belgrad"],
                numericRange: null,
                unit: "",
                baremText: "4. Belgrad – 1p"
              }
            ]
          },
          {
            letter: "D",
            instruction: "Tabelul de mai jos se referă la subiectul III D-E și precizează numele a trei fluvii europene, precum și țara în care acestea își au izvoarele. Precizați numele:",
            table: {
              headers: ["Fluviul", "Țara în care își are izvoarele"],
              rows: [
                ["Dunărea", "Germania"],
                ["Rin", "Elveția"],
                ["Sena", "Franța"]
              ]
            },
            maxPoints: 6,
            items: [
              {
                id: "III.D.1",
                prompt: "1. țării în care este situată gura de vărsare a fluviului Rin;",
                type: "short_text",
                points: 1,
                acceptedAnswers: ["Țările de Jos", "Tarile de Jos", "Olanda", "Nederland", "Netherlands"],
                numericRange: null,
                unit: "",
                baremText: "1. Țările de Jos (Olanda/Nederland/Netherlands) – 1p"
              },
              {
                id: "III.D.2",
                prompt: "2. unității acvatice în care se varsă fluviul Sena;",
                type: "short_text",
                points: 1,
                acceptedAnswers: ["Marea Mânecii", "Marea Manecii", "Oceanul Atlantic"],
                numericRange: null,
                unit: "",
                baremText: "2. Marea Mânecii (se acceptă și Oceanul Atlantic) – 1p"
              },
              {
                id: "III.D.3",
                prompt: "3. a patru orașe-port situate la fluviul Dunărea.",
                type: "open_text",
                points: 4,
                pointSteps: [0, 1, 2, 3, 4],
                baremText: "3. numele a 4 orașe-port situate la fluviul Dunărea – 4p (pot fi din Europa sau din România) (câte 1p pentru fiecare).",
                modelAnswer: "Viena, Budapesta, Belgrad, Galați (sau Bratislava, Linz, Drobeta-Turnu Severin, Giurgiu, Brăila, Tulcea, Sulina)."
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
                prompt: "1. a trei unități de relief pe care le străbate sau le delimitează fluviul Dunărea;",
                type: "open_text",
                points: 3,
                pointSteps: [0, 1, 2, 3],
                baremText: "1. 3 unități de relief pe care le străbate sau le delimitează fluviul Dunărea – 3p (câte 1p pentru fiecare)",
                modelAnswer: "Câmpia Panonică, Câmpia Română, Podișul Dobrogei (sau Munții Pădurea Neagră, Podișul Bavariei, Munții Carpați, Podișul Prebalcanic, Delta Dunării)."
              },
              {
                id: "III.E.2",
                prompt: "2. celui mai mare port fluvial, ca volum al traficului de mărfuri, situat pe fluviul Rin, în Germania.",
                type: "short_text",
                points: 1,
                acceptedAnswers: ["Duisburg"],
                numericRange: null,
                unit: "",
                baremText: "2. Duisburg – 1p"
              }
            ]
          }
        ]
      }
    }
  },
  {
    id: "2024-model",
    year: 2024,
    session: "Model oficial",
    variant: "Model",
    pdfSubject: "assets/pdfs/E_d_geografie_2024_var_model.pdf",
    pdfBarem: "assets/pdfs/E_d_geografie_2024_bar_model.pdf",
    subjects: {
      I: {
        title: "SUBIECTUL I",
        maxPoints: 30,
        mapImage: "assets/images/2024-model/map_eu.png",
        mapCaption: "Harta de mai sus se referă la subiectul I A – E. Pe hartă sunt marcate state cu litere şi oraşe-capitală cu numere.",
        sections: [
          {
            letter: "A",
            instruction: "Precizaţi:",
            maxPoints: 4,
            items: [
              {
                id: "I.A.1",
                prompt: "1. numele statului marcat, pe hartă, cu litera D;",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Portugalia"],
                numericRange: null,
                unit: "",
                baremText: "1. D – Portugalia (2p)"
              },
              {
                id: "I.A.2",
                prompt: "2. numele oraşului-capitală marcat, pe hartă, cu numărul 11.",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Sofia"],
                numericRange: null,
                unit: "",
                baremText: "2. 11 – Sofia (2p)"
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
                prompt: "1. Fluviul Nipru străbate orașul-capitală marcat, pe hartă, cu numărul ...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["12"],
                numericRange: [12, 12],
                unit: "",
                baremText: "1. 12 (2p)"
              },
              {
                id: "I.B.2",
                prompt: "2. Muntele Olimp se află în statul al cărui oraș-capitală este marcat, pe hartă, cu numărul ...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["3"],
                numericRange: [3, 3],
                unit: "",
                baremText: "2. 3 (2p)"
              },
              {
                id: "I.B.3",
                prompt: "3. Statul marcat, pe hartă, cu litera E se numește ...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Cehia", "Republica Cehă", "Republica Ceha"],
                numericRange: null,
                unit: "",
                baremText: "3. E – Cehia (Republica Cehă) (2p)"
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
                prompt: "1. Orașul-capitală marcat, pe hartă, cu numărul 1 se numește:",
                type: "mcq",
                points: 2,
                options: { a: "Amsterdam", b: "Bruxelles", c: "Luxembourg", d: "Haga" },
                correctOption: "c",
                baremText: "1. c (2p)"
              },
              {
                id: "I.C.2",
                prompt: "2. Orașele-capitală marcate, pe hartă, cu numerele 6 și 7 sunt străbătute de fluviul:",
                type: "mcq",
                points: 2,
                options: { a: "Dunăre", b: "Elba", c: "Rhin (Rin)", d: "Vistula" },
                correctOption: "a",
                baremText: "2. a (2p)"
              },
              {
                id: "I.C.3",
                prompt: "3. Orașul marcat, pe hartă, cu numărul 5 este capitala statului:",
                type: "mcq",
                points: 2,
                options: { a: "Bosnia și Herțegovina", b: "Croația", c: "Macedonia de Nord", d: "Muntenegru" },
                correctOption: "a",
                baremText: "3. a (2p)"
              },
              {
                id: "I.C.4",
                prompt: "4. Mistralul este un vânt care bate în sudul statului marcat, pe hartă, cu litera:",
                type: "mcq",
                points: 2,
                options: { a: "A", b: "F", c: "G", d: "H" },
                correctOption: "a",
                baremText: "4. a (2p)"
              },
              {
                id: "I.C.5",
                prompt: "5. Statul marcat, pe hartă, cu litera J se numește:",
                type: "mcq",
                points: 2,
                options: { a: "Belarus", b: "Estonia", c: "Letonia", d: "Lituania" },
                correctOption: "b",
                baremText: "5. b (2p)"
              }
            ]
          },
          {
            letter: "D",
            instruction: "Prezentați trei deosebiri între clima statului marcat, pe hartă, cu litera B şi clima statului marcat, pe hartă, cu litera G.",
            notes: [
              "Nota 1: Deosebirile se pot referi la oricare dintre următoarele elemente de climă: factori genetici, tip de climă, temperaturi medii anuale/vara/iarna, amplitudine termică, precipitaţii medii anuale/vara/iarna, vânturi cu frecvenţă ridicată, alte aspecte climatice.",
              "Nota 2: Punctajul complet va fi acordat numai dacă deosebirile vor fi prezentate comparativ şi nu separat.",
              "Nota 3: Nu este necesară precizarea numelor statelor, se poate face referire la statele respective cu literele cu care sunt marcate pe hartă."
            ],
            maxPoints: 6,
            items: [
              {
                id: "I.D",
                prompt: "Prezentați cele trei deosebiri comparative între clima statului B și clima statului G:",
                type: "open_text",
                points: 6,
                pointSteps: [0, 1, 2, 3, 4, 5, 6],
                baremText: "Se acordă câte 2p pentru fiecare deosebire corect formulată între clima statului marcat, pe hartă, cu litera B (Republica Moldova) şi clima statului marcat, pe hartă, cu litera G (Irlanda). Punctajul complet va fi acordat numai dacă deosebirile vor fi prezentate comparativ şi nu separat. Pentru prezentarea separată a celor două state se acordă jumătate de punctaj. Pentru fiecare răspuns parţial corect/incomplet se acordă câte 1p.",
                modelAnswer: "1. Tipul de climă: în statul B (Republica Moldova) predomină clima temperat-continentală, în timp ce în statul G (Irlanda) predomină clima temperat-oceanică.\n2. Precipitațiile medii anuale: în statul B cantitatea de precipitații medii anuale este mai redusă (450–600 mm/an), comparativ cu statul G, unde precipitațiile sunt mult mai bogate (1000–1500 mm/an, repartizate uniform pe tot parcursul anului).\n3. Amplitudinea termică anuală: în statul B amplitudinea termică este mai mare (peste 22–25°C, cu veri calde și ierni geroase), pe când în statul G este mai mică (10–12°C, cu veri răcoroase și ierni blânde sub influența Oceanului Atlantic)."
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
                prompt: "1. Explicați ponderea ridicată a energiei termice convenţionale în structura energetică a statului al cărui oraș-capitală este marcat, pe hartă, cu numărul 15.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "1. Se acordă 2p pentru o explicație corectă. Pentru răspuns parţial corect se poate acorda punctaj intermediar (1p).",
                modelAnswer: "Federația Rusă dispune de rezerve uriașe de combustibili fosili (gaze naturale, petrol și cărbuni), ceea ce face ca producția de energie electrică în termocentrale să fie cea mai accesibilă și mai răspândită în structura energetică a țării."
              },
              {
                id: "I.E.2",
                prompt: "2. Prezentați o cauză a existenței reliefului glaciar în munții din statul marcat, pe hartă, cu litera F.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "2. Se acordă 2p pentru o cauză prezentată corect. Pentru fiecare răspuns parţial corect se poate acorda punctaj intermediar (1p).",
                modelAnswer: "În Cuaternar, Norvegia (Munții Scandinaviei) a fost acoperită de o calotă glaciară extinsă (datorită latitudinii nordice și climei reci), iar ghețarii au modelat relieful prin eroziune, creând circuri, văi glaciare și fiorduri; în plus, la altitudini mari există și astăzi ghețari montani."
              }
            ]
          }
        ]
      },
      II: {
        title: "SUBIECTUL al II-lea",
        maxPoints: 30,
        mapImage: "assets/images/2024-model/map_ro.png",
        mapCaption: "Harta de mai sus se referă la subiectul II A – E. Pe hartă sunt marcate unităţi de relief cu litere, râuri cu numere de la 1 la 6 şi oraşe cu numere de la 7 la 12.",
        sections: [
          {
            letter: "A",
            instruction: "Precizaţi:",
            maxPoints: 4,
            items: [
              {
                id: "II.A.1",
                prompt: "1. numele râului marcat, pe hartă, cu numărul 4;",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Ialomița", "Ialomita"],
                numericRange: null,
                unit: "",
                baremText: "1. 4 – Ialomița (2p)"
              },
              {
                id: "II.A.2",
                prompt: "2. numele orașului marcat, pe hartă, cu numărul 10.",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Brăila", "Braila"],
                numericRange: null,
                unit: "",
                baremText: "2. 10 – Brăila (2p)"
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
                prompt: "1. Râul marcat, pe hartă, cu numărul 1 se numește ...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Suceava"],
                numericRange: null,
                unit: "",
                baremText: "1. 1 – Suceava (2p)"
              },
              {
                id: "II.B.2",
                prompt: "2. Orașul marcat, pe hartă, cu numărul 12 se numește...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["Alexandria"],
                numericRange: null,
                unit: "",
                baremText: "2. 12 – Alexandria (2p)"
              },
              {
                id: "II.B.3",
                prompt: "3. În subunitatea de relief marcată, pe hartă, cu litera B pătrund influențe climatice ...",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["submediteraneene"],
                numericRange: null,
                unit: "",
                baremText: "3. submediteraneene (2p)"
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
                prompt: "1. Soluri din clasa molisoluri (de tip cernoziom) se găsesc pe suprafețe întinse în unitatea de relief marcată, pe hartă, cu litera:",
                type: "mcq",
                points: 2,
                options: { a: "B", b: "C", c: "D", d: "F" },
                correctOption: "b",
                baremText: "1. b (2p)"
              },
              {
                id: "II.C.2",
                prompt: "2. Orașul marcat, pe hartă, cu numărul 8 se numește:",
                type: "mcq",
                points: 2,
                options: { a: "Brașov", b: "Covasna", c: "Miercurea Ciuc", d: "Sfântu Gheorghe" },
                correctOption: "d",
                baremText: "2. d (2p)"
              },
              {
                id: "II.C.3",
                prompt: "3. Râul marcat, pe hartă, cu numărul 5 se numește:",
                type: "mcq",
                points: 2,
                options: { a: "Mureș", b: "Someș", c: "Târnava Mare", d: "Târnava Mică" },
                correctOption: "c",
                baremText: "3. c (2p)"
              },
              {
                id: "II.C.4",
                prompt: "4. Petrol, gaze naturale și cărbuni se exploatează din unitatea de relief marcată, pe hartă, cu litera:",
                type: "mcq",
                points: 2,
                options: { a: "A", b: "B", c: "C", d: "D" },
                correctOption: "a",
                baremText: "4. a (2p)"
              },
              {
                id: "II.C.5",
                prompt: "5. Orașul marcat, pe hartă, cu numărul 9 este străbătut de râul:",
                type: "mcq",
                points: 2,
                options: { a: "Argeș", b: "Jiu", c: "Motru", d: "Olt" },
                correctOption: "b",
                baremText: "5. b (2p)"
              }
            ]
          },
          {
            letter: "D",
            instruction: "Prezentați trei deosebiri între relieful unităţii marcate, pe hartă, cu litera D şi relieful unităţii marcate, pe hartă, cu litera E.",
            notes: [
              "Nota 1: Deosebirile se pot referi la oricare dintre următoarele aspecte ale reliefului: mod de formare, categorii/tipuri de roci pe care s-a format relieful, altitudini, gradul de fragmentare, trepte de relief, tipuri genetice de relief, orientarea culmilor şi a văilor principale, dispunerea depresiunilor, alte aspecte specifice ale reliefului.",
              "Nota 2: Punctajul complet va fi acordat numai dacă cele trei deosebiri vor fi prezentate comparativ şi nu separat.",
              "Nota 3: Nu este necesară precizarea numelor unităților de relief, se poate face referire la unităţile de relief respective cu literele cu care sunt marcate pe hartă."
            ],
            maxPoints: 6,
            items: [
              {
                id: "II.D",
                prompt: "Prezentați cele trei deosebiri comparative între relieful unității D și relieful unității E:",
                type: "open_text",
                points: 6,
                pointSteps: [0, 1, 2, 3, 4, 5, 6],
                baremText: "Se acordă câte 2p pentru fiecare deosebire corect formulată între relieful unităţii marcate, pe hartă, cu litera D (Grupa Centrală a Carpaților Orientali/Carpații Moldo-Transilvani) şi relieful unităţii marcate, pe hartă, cu litera E (Podișul Bârladului). Punctajul complet va fi acordat numai dacă deosebirile vor fi prezentate comparativ şi nu separat. Pentru tratarea separată a celor două unităţi de relief se acordă jumătate din punctaj. Pentru fiecare răspuns parţial corect/incomplet se acordă câte 1p.",
                modelAnswer: "1. Modul de formare: unitatea D (Grupa Centrală a Carpaților Orientali) s-a format prin încrețirea scoarței terestre în orogeneza alpină și prin erupții vulcanice, în timp ce unitatea E (Podișul Bârladului) s-a format prin sedimentare și modelare fluviatilă.\n2. Altitudinile: în unitatea D altitudinile sunt mult mai mari, depășind 2000 m (Vf. Pietrosu Călimanilor – 2100 m), pe când în unitatea E altitudinile sunt reduse, atingând maximum 561 m.\n3. Alcătuirea petrografică: în unitatea D apar trei fâșii paralele de roci (vulcanice în vest, șisturi cristaline în centru și fliș sedimentar în est), în timp ce unitatea E este alcătuită exclusiv din roci sedimentare (argile, marne, nisipuri, gresii)."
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
                prompt: "1. Prezentați o cauză a alunecărilor de teren care se produc în unitatea de relief marcată, pe hartă, cu litera H.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "1. Se acordă 2p pentru o cauză prezentată corect. Pentru fiecare răspuns parţial corect se poate acorda punctaj intermediar (1p).",
                modelAnswer: "Prezența rocilor sedimentare friabile și impermeabile (argile, marne) pe versanți cu pante accentuate, combinată cu defrișările și precipitațiile bogate, favorizează saturarea cu apă a straturilor și declanșarea alunecărilor de teren în Subcarpații Curburii."
              },
              {
                id: "II.E.2",
                prompt: "2. Precizați două modalități de utilizare economică a arterei hidrografice marcate, pe hartă, cu numărul 2.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "2. Se acordă câte 1p pentru fiecare modalitate de utilizare economică a Canalului Dunăre-Marea Neagră.",
                modelAnswer: "Navigație (transport fluvial de mărfuri și pasageri, scurtând drumul spre Marea Neagră) și irigații (sau alimentare cu apă a localităților/industriei, piscicultură, producerea de energie electrică)."
              }
            ]
          }
        ]
      },
      III: {
        title: "SUBIECTUL al III-lea",
        maxPoints: 30,
        chartImage: "assets/images/2024-model/chart.png",
        chartCaption: "Reprezentarea grafică de mai jos se referă la subiectul III A - B şi prezintă rata natalităţii şi rata mortalităţii în câteva state europene, în anul 2008, exprimate la mia de locuitori (‰). Sursa: Institutul Naţional de Statistică, Anuarul Statistic 2009 – estimări la nivelul anului 2008",
        sections: [
          {
            letter: "A",
            instruction: "Precizați:",
            maxPoints: 4,
            items: [
              {
                id: "III.A.1",
                prompt: "1. valoarea cea mai mare a ratei natalităţii şi numele statului în care s-a înregistrat;",
                type: "multi_short_text",
                points: 2,
                fields: [
                  { label: "Valoarea (‰)", points: 1, numericRange: [12.9, 13.1] },
                  { label: "Statul", points: 1, acceptedAnswers: ["Franța", "Franta"] }
                ],
                baremText: "1. Franța – 1p; se acceptă orice valoare cuprinsă între 12,9 și 13,1‰ – 1p"
              },
              {
                id: "III.A.2",
                prompt: "2. valoarea cea mai mare a ratei mortalităţii şi numele statului în care s-a înregistrat.",
                type: "multi_short_text",
                points: 2,
                fields: [
                  { label: "Valoarea (‰)", points: 1, numericRange: [12.9, 13.1] },
                  { label: "Statul", points: 1, acceptedAnswers: ["Ungaria"] }
                ],
                baremText: "2. Ungaria – 1p; se acceptă orice valoare cuprinsă între 12,9 și 13,1‰ – 1p"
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
                prompt: "1. bilanțul (sporul) natural în România;",
                type: "short_text",
                points: 2,
                acceptedAnswers: [],
                numericRange: [-1.6, -1.2],
                unit: "‰",
                baremText: "1. se acceptă orice valoare cuprinsă între -1,2 și -1,6‰ – 2p"
              },
              {
                id: "III.B.2",
                prompt: "2. bilanțul (sporul) natural în Finlanda;",
                type: "short_text",
                points: 2,
                acceptedAnswers: [],
                numericRange: [1.8, 2.2],
                unit: "‰",
                baremText: "2. se acceptă orice valoare cuprinsă între 1,8 și 2,2‰ – 2p"
              },
              {
                id: "III.B.3",
                prompt: "3. bilanțul (sporul) natural în Portugalia.",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["0", "0‰", "0 ‰"],
                numericRange: [0, 0],
                unit: "‰",
                baremText: "3. 0‰ – 2p"
              }
            ]
          },
          {
            letter: "C",
            instruction: "Pentru Austria, precizaţi numele a:",
            maxPoints: 10,
            items: [
              {
                id: "III.C.1",
                prompt: "1. două state vecine, membre ale Uniunii Europene;",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "1. 2 state vecine, membre ale Uniunii Europene – 2p",
                modelAnswer: "Germania, Ungaria (sau Cehia, Slovacia, Slovenia, Italia)."
              },
              {
                id: "III.C.2",
                prompt: "2. două state vecine care nu sunt membre ale Uniunii Europene;",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "2. 2 state vecine care nu sunt membre ale Uniunii Europene – 2p",
                modelAnswer: "Elveția, Liechtenstein."
              },
              {
                id: "III.C.3",
                prompt: "3. două unități de relief;",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "3. 2 unități de relief – 2p (câte 1p pentru fiecare)",
                modelAnswer: "Munții Alpi (Alpii Orientali / Alpii Austrieci), Bazinul Vienei (sau Podișul Boemiei, Câmpia Dunării / Panonică)."
              },
              {
                id: "III.C.4",
                prompt: "4. două cursuri de apă;",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "4. 2 cursuri de apă – 2p (câte 1p pentru fiecare)",
                modelAnswer: "Dunărea, Inn (sau Drava, Mur, Enns, Salzach)."
              },
              {
                id: "III.C.5",
                prompt: "5. două orașe.",
                type: "open_text",
                points: 2,
                pointSteps: [0, 1, 2],
                baremText: "5. 2 orașe – 2p",
                modelAnswer: "Viena, Graz (sau Linz, Salzburg, Innsbruck)."
              }
            ]
          },
          {
            letter: "D",
            instruction: "Tabelul de mai jos prezintă lungimea rețelei feroviare din Germania și din Norvegia în anul 2011.",
            table: {
              headers: ["Statul", "Lungimea totală a rețelei feroviare", "Lungimea rețelei feroviare electrificate"],
              rows: [
                ["Germania", "33.800 km", "20.000 km"],
                ["Norvegia", "4.100 km", "2.800 km"]
              ]
            },
            maxPoints: 6,
            items: [
              {
                id: "III.D.1",
                prompt: "1. Calculaţi diferența dintre lungimile reţelei feroviare electrificate din cele două state.",
                type: "short_text",
                points: 2,
                acceptedAnswers: ["17.200", "17200", "17.200 km", "17200 km"],
                numericRange: [17200, 17200],
                unit: "km",
                baremText: "1. 17.200 km – 2p"
              },
              {
                id: "III.D.2",
                prompt: "2. Prezentați două cauze care explică lungimea mult mai redusă a reţelei feroviare totale din Norvegia față de cea din Germania, în condiţiile în care cele două state au suprafeţe comparabile.",
                type: "open_text",
                points: 4,
                pointSteps: [0, 1, 2, 3, 4],
                baremText: "2. Se acordă 4p pentru două cauze corect prezentate. Pentru răspunsuri parţial corecte/incomplete se acordă câte 1p.",
                modelAnswer: "1. Relieful: Norvegia are un relief predominant muntos, accidentat (Munții Scandinaviei) și un țărm cu fiorduri adânci, care îngreunează și scumpesc construirea căilor ferate, spre deosebire de Germania, unde predomină câmpiile și podișurile joase.\n2. Populația și așezările: Norvegia are un număr mult mai mic de locuitori și o densitate redusă a populației (concentrată în sud și pe litoral), generând o cerere mult mai mică de transport feroviar decât în Germania, țară foarte populată și cu poziție centrală de tranzit în Europa."
              }
            ]
          },
          {
            letter: "E",
            instruction: "Prezentați doi factori care favorizează dezvoltarea turismului în Carpații Românești.",
            maxPoints: 4,
            items: [
              {
                id: "III.E",
                prompt: "Prezentați cei doi factori care favorizează dezvoltarea turismului în Carpații Românești:",
                type: "open_text",
                points: 4,
                pointSteps: [0, 1, 2, 3, 4],
                baremText: "Se acordă 4p, câte 2p pentru fiecare factor care favorizează dezvoltarea turismului în Carpații Românești, corect prezentat. Pentru răspunsuri parţial corecte/incomplete se acordă câte 1p.",
                modelAnswer: "1. Relieful variat și spectaculos (forme glaciare, chei, peșteri, formațiuni pe conglomerate precum Babele și Sfinxul, pante favorabile amenajării pârtiilor de schi) atrage turiști pe tot parcursul anului.\n2. Prezența izvoarelor de ape minerale și termale (ex. Băile Tușnad, Borsec, Băile Herculane, Vatra Dornei) și a climatului montan curat favorizează dezvoltarea turismului balneoclimateric și de recreere."
              }
            ]
          }
        ]
      }
    }
  }
);
