window.DND35_REGOLE = {
  razze: {
    umano: {
      nome: "Umano",
      taglia: "Media",
      modTaglia: 0,
      velocita: 9,
      modCar: {},
      talentiExtra: 1,
      paExtraPrimoLiv: 4,
      paExtraPerLiv: 1,
      tratti: [
        "1 talento bonus al 1° livello.",
        "4 punti abilità extra al 1° livello e +1 punto abilità ad ogni livello successivo.",
        "Classe preferita: Qualsiasi."
      ]
    },
    nano: {
      nome: "Nano",
      taglia: "Media",
      modTaglia: 0,
      velocita: 6,
      modCar: { cos: 2, car: -2 },
      tratti: [
        "Scurovisione 18 metri.",
        "Velocità base 6 m (non ridotta da armature medie/pesanti o carico).",
        "Esperto minatore: +2 a Cercare su lavori in pietra.",
        "Stabilità: +4 alle prove per resistere a spingere o sbilanciare.",
        "+2 ai TS contro veleni, incantesimi ed effetti magici.",
        "+1 al tiro per colpire contro orchi e goblinoidi.",
        "+4 schivare alla CA contro giganti.",
        "Classe preferita: Guerriero."
      ]
    },
    elfo: {
      nome: "Elfo",
      taglia: "Media",
      modTaglia: 0,
      velocita: 9,
      modCar: { des: 2, cos: -2 },
      bonusAbilita: { ascoltare: 2, cercare: 2, osservare: 2 },
      tratti: [
        "Visione crepuscolare.",
        "Immunità agli effetti magici di sonno e +2 ai TS contro ammaliamento.",
        "Competenza nelle armi: spada lunga, stocco, arco lungo, arco corto.",
        "+2 a Ascoltare, Cercare e Osservare. Passando entro 1,5 m da una porta segreta ha diritto a una prova automatica di Cercare.",
        "Classe preferita: Mago."
      ]
    },
    gnomo: {
      nome: "Gnomo",
      taglia: "Piccola",
      modTaglia: 1,
      velocita: 6,
      modCar: { cos: 2, for: -2 },
      bonusAbilita: { ascoltare: 2, artigianato: 2 },
      tratti: [
        "Taglia Piccola: +1 CA, +1 TxC, +4 Nascondersi, -4 Lotta.",
        "Visione crepuscolare.",
        "+2 ai TS contro illusioni; +1 alla CD degli incantesimi di illusione lanciati.",
        "+1 al TxC contro coboldi e goblinoidi; +4 schivare alla CA contro giganti.",
        "Capacità magiche (1/giorno): luci danzanti, prestidigitazione, suono fantasma, parlare con animali (scavatori).",
        "Classe preferita: Bardo."
      ]
    },
    mezzelfo: {
      nome: "Mezzelfo",
      taglia: "Media",
      modTaglia: 0,
      velocita: 9,
      modCar: {},
      bonusAbilita: { ascoltare: 1, cercare: 1, osservare: 1, diplomazia: 2, raccogliere_informazioni: 2 },
      tratti: [
        "Visione crepuscolare.",
        "Immunità agli effetti magici di sonno e +2 ai TS contro ammaliamento.",
        "+1 a Ascoltare, Cercare, Osservare; +2 a Diplomazia e Raccogliere Informazioni.",
        "Sangue elfico: considerato sia elfo che umano per effetti e oggetti.",
        "Classe preferita: Qualsiasi."
      ]
    },
    mezzorco: {
      nome: "Mezzorco",
      taglia: "Media",
      modTaglia: 0,
      velocita: 9,
      modCar: { for: 2, int: -2, car: -2 },
      tratti: [
        "Scurovisione 18 metri.",
        "Sangue orchesco: considerato sia orco che umano per effetti e oggetti.",
        "Classe preferita: Barbaro."
      ]
    },
    halfling: {
      nome: "Halfling",
      taglia: "Piccola",
      modTaglia: 1,
      velocita: 6,
      modCar: { des: 2, for: -2 },
      bonusAbilita: { ascoltare: 2, muoversi_silenziosamente: 2, saltare: 2, scalare: 2 },
      bonusTS: { tempra: 1, riflessi: 1, volonta: 1 },
      tratti: [
        "Taglia Piccola: +1 CA, +1 TxC, +4 Nascondersi, -4 Lotta.",
        "+1 morale a tutti i Tiri Salvezza (+2 aggiuntivo contro paura).",
        "+1 al TxC con armi da lancio e fionde.",
        "+2 a Ascoltare, Muoversi Silenziosamente, Saltare e Scalare.",
        "Classe preferita: Ladro."
      ]
    }
  },

  classi: {
    barbaro: {
      nome: "Barbaro",
      dv: 12,
      pa: 4,
      bab: "alto",
      ts: { tempra: "alto", riflessi: "basso", volonta: "basso" },
      incantatore: null,
      abilitaClasse: ["addestrare_animali", "artigianato", "ascoltare", "cavalcare", "intimidire", "nuotare", "saltare", "scalare", "sopravvivenza"],
      privilegi: {
        1: "Movimento veloce (+3 m), Analfabetismo, Ira 1/giorno",
        2: "Schivare prodigioso",
        3: "Percepire trappole +1",
        4: "Ira 2/giorno",
        5: "Schivare prodigioso migliorato",
        6: "Percepire trappole +2",
        7: "Riduzione del danno 1/-",
        8: "Ira 3/giorno",
        10: "Riduzione del danno 2/-",
        11: "Ira superiore",
        12: "Ira 4/giorno",
        14: "Volontà indomita",
        17: "Ira senza stanchezza",
        20: "Ira poderosa"
      }
    },
    bardo: {
      nome: "Bardo",
      dv: 6,
      pa: 6,
      bab: "medio",
      ts: { tempra: "basso", riflessi: "alto", volonta: "alto" },
      incantatore: "spontaneo",
      carIncantesimi: "car",
      slot: {
        1: [2], 2: [3,0], 3: [3,1], 4: [3,2,0], 5: [3,3,1], 6: [3,3,2], 7: [3,3,2,0], 8: [3,3,3,1],
        9: [3,3,3,2], 10: [3,3,3,2,0], 11: [3,3,3,3,1], 12: [3,3,3,3,2], 13: [3,3,3,3,2,0],
        14: [4,3,3,3,3,1], 15: [4,4,3,3,3,2], 16: [4,4,4,3,3,2,0], 17: [4,4,4,4,3,3,1],
        18: [4,4,4,4,4,3,2], 19: [4,4,4,4,4,4,3], 20: [4,4,4,4,4,4,4]
      },
      abilitaClasse: ["acrobazia", "artigianato", "ascoltare", "camuffare", "cercare", "concentrazione", "conoscenze_arcane", "conoscenze_dungeon", "conoscenze_geografia", "conoscenze_locali", "conoscenze_natura", "conoscenze_nobilta", "conoscenze_piani", "conoscenze_religioni", "conoscenze_storia", "decifrare_scritture", "diplomazia", "equilibrio", "intrattenere", "muoversi_silenziosamente", "nascondersi", "nuotare", "percepire_intenzioni", "professione", "raccogliere_informazioni", "raggirare", "rapidita_di_mano", "saltare", "sapienza_magica", "scalare", "utilizzo_oggetti_magici", "valutare"],
      privilegi: {
        1: "Musica bardica (affascinare, ispirare coraggio +1, controcanto), Conoscenze bardiche",
        3: "Ispirare competenza",
        6: "Suggestione",
        8: "Ispirare coraggio +2",
        9: "Ispirare grandezza",
        12: "Canto di libertà",
        15: "Ispirare eroismo",
        18: "Suggestione di massa"
      }
    },
    chierico: {
      nome: "Chierico",
      dv: 8,
      pa: 2,
      bab: "medio",
      ts: { tempra: "alto", riflessi: "basso", volonta: "alto" },
      incantatore: "preparato",
      carIncantesimi: "sag",
      slot: {
        1: [3,1], 2: [4,2], 3: [4,2,1], 4: [5,3,2], 5: [5,3,2,1], 6: [5,3,3,2], 7: [6,4,3,2,1], 8: [6,4,3,3,2],
        9: [6,4,4,3,2,1], 10: [6,4,4,3,3,2], 11: [6,5,4,4,3,2,1], 12: [6,5,4,4,3,3,2], 13: [6,5,5,4,4,3,2,1],
        14: [6,5,5,4,4,3,3,2], 15: [6,5,5,5,4,4,3,2,1], 16: [6,5,5,5,4,4,3,3,2], 17: [6,5,5,5,5,4,4,3,2,1],
        18: [6,5,5,5,5,4,4,3,3,2], 19: [6,5,5,5,5,5,4,4,3,3], 20: [6,5,5,5,5,5,4,4,4,4]
      },
      abilitaClasse: ["artigianato", "concentrazione", "conoscenze_arcane", "conoscenze_piani", "conoscenze_religioni", "conoscenze_storia", "diplomazia", "guarire", "professione", "sapienza_magica"],
      privilegi: {
        1: "Scacciare o Intimorire Non Morti, Aura, Domini (2) e incantesimi bonus di dominio, Lancio spontaneo (Cura/Infliggi)"
      }
    },
    druido: {
      nome: "Druido",
      dv: 8,
      pa: 4,
      bab: "medio",
      ts: { tempra: "alto", riflessi: "basso", volonta: "alto" },
      incantatore: "preparato",
      carIncantesimi: "sag",
      slot: {
        1: [3,1], 2: [4,2], 3: [4,2,1], 4: [5,3,2], 5: [5,3,2,1], 6: [5,3,3,2], 7: [6,4,3,2,1], 8: [6,4,3,3,2],
        9: [6,4,4,3,2,1], 10: [6,4,4,3,3,2], 11: [6,5,4,4,3,2,1], 12: [6,5,4,4,3,3,2], 13: [6,5,5,4,4,3,2,1],
        14: [6,5,5,4,4,3,3,2], 15: [6,5,5,5,4,4,3,2,1], 16: [6,5,5,5,4,4,3,3,2], 17: [6,5,5,5,5,4,4,3,2,1],
        18: [6,5,5,5,5,4,4,3,3,2], 19: [6,5,5,5,5,5,4,4,3,3], 20: [6,5,5,5,5,5,4,4,4,4]
      },
      abilitaClasse: ["addestrare_animali", "artigianato", "ascoltare", "cavalcare", "concentrazione", "conoscenze_natura", "diplomazia", "guarire", "nuotare", "osservare", "professione", "sapienza_magica", "sopravvivenza"],
      privilegi: {
        1: "Compagno animale, Empatia selvatica, Senso della natura",
        2: "Andatura nel bosco",
        3: "Passo senza tracce",
        4: "Resistere al richiamo della natura",
        5: "Forma selvatica (1/giorno)",
        8: "Forma selvatica (Grande)",
        9: "Immunità ai veleni",
        11: "Forma selvatica (Minuscola)",
        12: "Forma selvatica (Vegetale)",
        13: "Mille volti",
        15: "Corpo senza tempo",
        16: "Forma selvatica (Elementale 1/giorno)"
      }
    },
    guerriero: {
      nome: "Guerriero",
      dv: 10,
      pa: 2,
      bab: "alto",
      ts: { tempra: "alto", riflessi: "basso", volonta: "basso" },
      incantatore: null,
      abilitaClasse: ["addestrare_animali", "artigianato", "cavalcare", "intimidire", "nuotare", "saltare", "scalare"],
      privilegi: {
        1: "Talento bonus da Guerriero",
        2: "Talento bonus da Guerriero",
        4: "Talento bonus da Guerriero",
        6: "Talento bonus da Guerriero",
        8: "Talento bonus da Guerriero",
        10: "Talento bonus da Guerriero",
        12: "Talento bonus da Guerriero",
        14: "Talento bonus da Guerriero",
        16: "Talento bonus da Guerriero",
        18: "Talento bonus da Guerriero",
        20: "Talento bonus da Guerriero"
      }
    },
    ladro: {
      nome: "Ladro",
      dv: 6,
      pa: 8,
      bab: "medio",
      ts: { tempra: "basso", riflessi: "alto", volonta: "basso" },
      incantatore: null,
      abilitaClasse: ["acrobazia", "artigianato", "artidifuga", "ascoltare", "camuffare", "cercare", "decifrare_scritture", "diplomazia", "disattivare_congegni", "equilibrio", "falsificare", "intrattenere", "intimidire", "muoversi_silenziosamente", "nascondersi", "nuotare", "osservare", "percepire_intenzioni", "professione", "raccogliere_informazioni", "raggirare", "rapidita_di_mano", "saltare", "scalare", "scassinare_serrature", "utilizzo_oggetti_magici", "valutare"],
      privilegi: {
        1: "Attacco furtivo +1d6, Scoprire trappole",
        2: "Eludere",
        3: "Attacco furtivo +2d6, Percepire trappole +1",
        4: "Schivare prodigioso",
        5: "Attacco furtivo +3d6",
        7: "Attacco furtivo +4d6",
        8: "Schivare prodigioso migliorato",
        9: "Attacco furtivo +5d6",
        10: "Capacità speciale del ladro",
        11: "Attacco furtivo +6d6",
        13: "Attacco furtivo +7d6, Capacità speciale",
        15: "Attacco furtivo +8d6",
        16: "Capacità speciale",
        17: "Attacco furtivo +9d6",
        19: "Attacco furtivo +10d6, Capacità speciale"
      }
    },
    mago: {
      nome: "Mago",
      dv: 4,
      pa: 2,
      bab: "basso",
      ts: { tempra: "basso", riflessi: "basso", volonta: "alto" },
      incantatore: "preparato",
      carIncantesimi: "int",
      slot: {
        1: [3,1], 2: [4,2], 3: [4,2,1], 4: [4,3,2], 5: [4,3,2,1], 6: [4,3,3,2], 7: [4,4,3,2,1], 8: [4,4,3,3,2],
        9: [4,4,4,3,2,1], 10: [4,4,4,3,3,2], 11: [4,4,4,4,3,2,1], 12: [4,4,4,4,3,3,2], 13: [4,4,4,4,4,3,2,1],
        14: [4,4,4,4,4,3,3,2], 15: [4,4,4,4,4,4,3,2,1], 16: [4,4,4,4,4,4,3,3,2], 17: [4,4,4,4,4,4,4,3,2,1],
        18: [4,4,4,4,4,4,4,3,3,2], 19: [4,4,4,4,4,4,4,4,3,3], 20: [4,4,4,4,4,4,4,4,4,4]
      },
      abilitaClasse: ["artigianato", "concentrazione", "conoscenze_arcane", "conoscenze_dungeon", "conoscenze_geografia", "conoscenze_locali", "conoscenze_natura", "conoscenze_nobilta", "conoscenze_piani", "conoscenze_religioni", "conoscenze_storia", "decifrare_scritture", "professione", "sapienza_magica"],
      privilegi: {
        1: "Evoca famiglio, Scrivere Pergamene (bonus)",
        5: "Talento bonus (Metamagia o Creazione Oggetto)",
        10: "Talento bonus (Metamagia o Creazione Oggetto)",
        15: "Talento bonus (Metamagia o Creazione Oggetto)",
        20: "Talento bonus (Metamagia o Creazione Oggetto)"
      }
    },
    monaco: {
      nome: "Monaco",
      dv: 8,
      pa: 4,
      bab: "medio",
      ts: { tempra: "alto", riflessi: "alto", volonta: "alto" },
      incantatore: null,
      abilitaClasse: ["acrobazia", "artigianato", "artidifuga", "ascoltare", "concentrazione", "conoscenze_arcane", "conoscenze_religioni", "diplomazia", "equilibrio", "intrattenere", "muoversi_silenziosamente", "nascondersi", "nuotare", "osservare", "percepire_intenzioni", "professione", "saltare", "scalare"],
      privilegi: {
        1: "Colpo senz'armi (1d6), Raffica di colpi, Bonus alla CA (Saggezza), Talento bonus (Pugno Stordente o Lottare Migliorato)",
        2: "Eludere, Talento bonus (Riflessi in Combattimento o Deviare Frecce)",
        3: "Mente lucide (+2 vs ammaliamento), Movimento veloce (+3 m)",
        4: "Colpo ki (magico), Caduta lenta 6 m, Colpo senz'armi (1d8)",
        5: "Purezza del corpo (immunità malattie)",
        6: "Talento bonus (Sbilanciare Migliorato o Disarmare Migliorato)",
        7: "Integrità del corpo (cura 2x liv PF/giorno)",
        8: "Colpo senz'armi (1d10)",
        9: "Eludere migliorato",
        10: "Colpo ki (legale)",
        11: "Corpo adamantino (immunità veleni), Raffica superiore",
        12: "Passo abbondante (Porta Dimensionale 1/giorno), Colpo senz'armi (2d6)",
        13: "Anima adamantina (RI = liv + 10)",
        15: "Palmo tremante (1/settimana)",
        16: "Colpo ki (adamantino), Colpo senz'armi (2d8)",
        17: "Corpo senza tempo, Lingua del sole e della luna",
        19: "Corpo vuoto (forma eterea)",
        20: "Perfezione interiore (RD 10/magia), Colpo senz'armi (2d10)"
      }
    },
    paladino: {
      nome: "Paladino",
      dv: 10,
      pa: 2,
      bab: "alto",
      ts: { tempra: "alto", riflessi: "basso", volonta: "basso" },
      incantatore: "preparato",
      carIncantesimi: "sag",
      slot: {
        4: [null,0], 5: [null,0], 6: [null,1], 7: [null,1], 8: [null,1,0], 9: [null,1,0],
        10: [null,1,1], 11: [null,1,1,0], 12: [null,1,1,1], 13: [null,1,1,1], 14: [null,2,1,1,0],
        15: [null,2,1,1,1], 16: [null,2,2,1,1], 17: [null,2,2,2,1], 18: [null,3,2,2,1],
        19: [null,3,3,3,2], 20: [null,3,3,3,3]
      },
      abilitaClasse: ["addestrare_animali", "artigianato", "cavalcare", "concentrazione", "conoscenze_nobilta", "conoscenze_religioni", "diplomazia", "guarire", "percepire_intenzioni", "professione"],
      privilegi: {
        1: "Aura di bene, Individuazione del male, Punire il male 1/giorno",
        2: "Grazia divina (+Car a tutti i TS), Imposizione delle mani (liv x mod Car)",
        3: "Aura di coraggio (immunità paura), Salute divina (immunità malattie)",
        4: "Scacciare non morti (come chierico di 3 livelli inferiore)",
        5: "Cavalcatura speciale, Punire il male 2/giorno",
        6: "Rimuovi malattia 1/settimana",
        10: "Punire il male 3/giorno"
      }
    },
    ranger: {
      nome: "Ranger",
      dv: 8,
      pa: 6,
      bab: "alto",
      ts: { tempra: "alto", riflessi: "alto", volonta: "basso" },
      incantatore: "preparato",
      carIncantesimi: "sag",
      slot: {
        4: [null,0], 5: [null,0], 6: [null,1], 7: [null,1], 8: [null,1,0], 9: [null,1,0],
        10: [null,1,1], 11: [null,1,1,0], 12: [null,1,1,1], 13: [null,1,1,1], 14: [null,2,1,1,0],
        15: [null,2,1,1,1], 16: [null,2,2,1,1], 17: [null,2,2,2,1], 18: [null,3,2,2,1],
        19: [null,3,3,3,2], 20: [null,3,3,3,3]
      },
      abilitaClasse: ["addestrare_animali", "artigianato", "ascoltare", "cavalcare", "cercare", "concentrazione", "conoscenze_dungeon", "conoscenze_geografia", "conoscenze_natura", "guarire", "muoversi_silenziosamente", "nascondersi", "nuotare", "osservare", "professione", "saltare", "scalare", "sopravvivenza", "utilizzo_corde"],
      privilegi: {
        1: "1° Nemico prescelto (+2), Seguire Tracce (bonus), Empatia selvatica",
        2: "Stile di combattimento (Arco o Due Armi)",
        3: "Resistenza Fisica (bonus)",
        4: "Compagno animale (livello effettivo 1/2)",
        5: "2° Nemico prescelto",
        6: "Stile di combattimento migliorato",
        7: "Andatura nel bosco",
        8: "Rapido segugio",
        9: "Eludere",
        11: "Padronanza dello stile di combattimento",
        13: "Mimetismo",
        17: "Nascondersi in piena vista"
      }
    },
    stregone: {
      nome: "Stregone",
      dv: 4,
      pa: 2,
      bab: "basso",
      ts: { tempra: "basso", riflessi: "basso", volonta: "alto" },
      incantatore: "spontaneo",
      carIncantesimi: "car",
      slot: {
        1: [5,3], 2: [6,4], 3: [6,5], 4: [6,6,3], 5: [6,6,4], 6: [6,6,5,3], 7: [6,6,6,4], 8: [6,6,6,5,3],
        9: [6,6,6,6,4], 10: [6,6,6,6,5,3], 11: [6,6,6,6,6,4], 12: [6,6,6,6,6,5,3], 13: [6,6,6,6,6,6,4],
        14: [6,6,6,6,6,6,5,3], 15: [6,6,6,6,6,6,6,4], 16: [6,6,6,6,6,6,6,5,3], 17: [6,6,6,6,6,6,6,6,4],
        18: [6,6,6,6,6,6,6,6,5,3], 19: [6,6,6,6,6,6,6,6,6,4], 20: [6,6,6,6,6,6,6,6,6,6]
      },
      abilitaClasse: ["artigianato", "concentrazione", "conoscenze_arcane", "professione", "raggirare", "sapienza_magica"],
      privilegi: {
        1: "Evoca famiglio, Lancio spontaneo arcano"
      }
    }
  },

  abilita: [
    { id: "acrobazia", nome: "Acrobazia", car: "des", addestrata: true, penArmatura: true, desc: "Capriole per evitare attacchi di opportunità (CD 15/25), attutire cadute di 3 m (CD 15), rialzarsi come azione veloce (CD 35)." },
    { id: "addestrare_animali", nome: "Addestrare Animali", car: "car", addestrata: true, penArmatura: false, desc: "Insegnare comandi, allevare e spingere animali a compiere compiti (CD 10-25)." },
    { id: "artigianato", nome: "Artigianato", car: "int", addestrata: false, penArmatura: false, desc: "Creare oggetti mondani (armi, armature, alchimia, trappole) calcolando i progressi settimanali in monete d'argento." },
    { id: "artidifuga", nome: "Artista della Fuga", car: "des", addestrata: false, penArmatura: true, desc: "Liberarsi da corde (CD 20+), manette (CD 30), reti o sfuggire a una prova di lotta." },
    { id: "ascoltare", nome: "Ascoltare", car: "sag", addestrata: false, penArmatura: false, desc: "Udire rumori deboli, passi furtivi o conversazioni dietro porte (-1 ogni 3 m di distanza)." },
    { id: "camuffare", nome: "Camuffare", car: "car", addestrata: false, penArmatura: false, desc: "Cambiare aspetto con trucchi e travestimenti (prova contrapposta a Osservare)." },
    { id: "cavalcare", nome: "Cavalcare", car: "des", addestrata: false, penArmatura: false, desc: "Restare in sella, combattere in sella (CD 10), usare la cavalcatura come copertura (CD 15)." },
    { id: "cercare", nome: "Cercare", car: "int", addestrata: false, penArmatura: false, desc: "Trovare trappole (CD 20+ solo per Ladri se magiche/difficili), porte segrete (CD 20) e indizi nascosti." },
    { id: "concentrazione", nome: "Concentrazione", car: "cos", addestrata: false, penArmatura: false, desc: "Mantenere o lanciare incantesimi sulla difensiva (CD 15 + liv. incantesimo) o mentre si subiscono danni (CD 10 + danni + liv)." },
    { id: "conoscenze_arcane", nome: "Conoscenze (arcane)", car: "int", addestrata: true, penArmatura: false, desc: "Draghi, costrutti, bestie magiche, tradizioni arcane e identificare auree." },
    { id: "conoscenze_dungeon", nome: "Conoscenze (dungeon)", car: "int", addestrata: true, penArmatura: false, desc: "Aberrazioni, melme, speleologia e pericoli sotterranei." },
    { id: "conoscenze_geografia", nome: "Conoscenze (geografia)", car: "int", addestrata: true, penArmatura: false, desc: "Terre, climi, popolazioni e orientamento." },
    { id: "conoscenze_locali", nome: "Conoscenze (locali)", car: "int", addestrata: true, penArmatura: false, desc: "Umanoidi, leggende locali, leggi e usanze cittadine." },
    { id: "conoscenze_natura", nome: "Conoscenze (natura)", car: "int", addestrata: true, penArmatura: false, desc: "Animali, folletti, giganti, parassiti, vegetali e fenomeni naturali." },
    { id: "conoscenze_nobilta", nome: "Conoscenze (nobiltà e regalità)", car: "int", addestrata: true, penArmatura: false, desc: "Araldica, genealogie e protocollo di corte." },
    { id: "conoscenze_piani", nome: "Conoscenze (piani)", car: "int", addestrata: true, penArmatura: false, desc: "Esterni, elementali e piani di esistenza." },
    { id: "conoscenze_religioni", nome: "Conoscenze (religioni)", car: "int", addestrata: true, penArmatura: false, desc: "Non morti, divinità, simboli sacri e dottrine ecclesiastiche." },
    { id: "conoscenze_storia", nome: "Conoscenze (storia)", car: "int", addestrata: true, penArmatura: false, desc: "Guerre antiche, regni caduti ed eventi storici." },
    { id: "decifrare_scritture", nome: "Decifrare Scritture", car: "int", addestrata: true, penArmatura: false, desc: "Comprendere testi in lingue sconosciute o messaggi cifrati (CD 20-30)." },
    { id: "diplomazia", nome: "Diplomazia", car: "car", addestrata: false, penArmatura: false, desc: "Migliorare l'atteggiamento dei PNG (Ostile -> Maldisposto -> Indifferente -> Amichevole -> Premuroso)." },
    { id: "disattivare_congegni", nome: "Disattivare Congegni", car: "int", addestrata: true, penArmatura: false, desc: "Disinnescare trappole o sabotare serrature e meccanismi (CD 10-30+)." },
    { id: "equilibrio", nome: "Equilibrio", car: "des", addestrata: false, penArmatura: true, desc: "Camminare su superfici strette o scivolose senza perdere il bonus di Destrezza alla CA." },
    { id: "falsificare", nome: "Falsificare", car: "int", addestrata: false, penArmatura: false, desc: "Creare documenti falsi o riconoscere contraffazioni." },
    { id: "guarire", nome: "Guarire", car: "sag", addestrata: false, penArmatura: false, desc: "Primo soccorso per stabilizzare morenti (CD 15), cure a lungo termine, trattare veleni e malattie." },
    { id: "intimidire", nome: "Intimidire", car: "car", addestrata: false, penArmatura: false, desc: "Demoralizzare un avversario in combattimento (scosso per 1 round) o estorcere collaborazione." },
    { id: "intrattenere", nome: "Intrattenere", car: "car", addestrata: false, penArmatura: false, desc: "Canto, musica, recitazione e oratoria (requisito per gli usi di Musica Bardica)." },
    { id: "muoversi_silenziosamente", nome: "Muoversi Silenziosamente", car: "des", addestrata: false, penArmatura: true, desc: "Avanzare senza far rumore a metà velocità (contrapposta ad Ascoltare)." },
    { id: "nascondersi", nome: "Nascondersi", car: "des", addestrata: false, penArmatura: true, desc: "Occultarsi grazie a copertura o occultamento (contrapposta a Osservare)." },
    { id: "nuotare", nome: "Nuotare", car: "for", addestrata: false, penArmatura: "doppio", desc: "Nuotare a metà velocità (CD 10 acque calme, CD 15 agitate, CD 20 tempesta). Penalità armatura raddoppiata." },
    { id: "osservare", nome: "Osservare", car: "sag", addestrata: false, penArmatura: false, desc: "Notare creature nascoste, dettagli o imboscate (-1 ogni 3 m di distanza)." },
    { id: "percepire_intenzioni", nome: "Percepire Intenzioni", car: "sag", addestrata: false, penArmatura: false, desc: "Capire se qualcuno mente (contrapposta a Raggirare) o intuire motivi nascosti (CD 20)." },
    { id: "professione", nome: "Professione", car: "sag", addestrata: true, penArmatura: false, desc: "Esercitare un mestiere e guadagnare monete d'oro a settimana." },
    { id: "raccogliere_informazioni", nome: "Raccogliere Informazioni", car: "car", addestrata: false, penArmatura: false, desc: "Raccogliere voci e contatti in città in 1d4+1 ore (CD 10-25)." },
    { id: "raggirare", nome: "Raggirare", car: "car", addestrata: false, penArmatura: false, desc: "Mentire in modo convincente o Fintare in combattimento per negare la Destrezza alla CA del nemico." },
    { id: "rapidita_di_mano", nome: "Rapidità di Mano", car: "des", addestrata: true, penArmatura: true, desc: "Borseggiare, nascondere piccoli oggetti o eseguire giochi di prestigio (CD 10-20)." },
    { id: "saltare", nome: "Saltare", car: "for", addestrata: false, penArmatura: true, desc: "Salti in lungo (CD = distanza in piedi) o in alto (CD = 4x altezza in piedi)." },
    { id: "sapienza_magica", nome: "Sapienza Magica", car: "int", addestrata: true, penArmatura: false, desc: "Identificare un incantesimo mentre viene lanciato (CD 15 + liv. incantesimo) o decifrare pergamene (CD 20 + liv)." },
    { id: "scalare", nome: "Scalare", car: "for", addestrata: false, penArmatura: true, desc: "Arrampicarsi su pareti, corde o alberi a un quarto della velocità (si perde il bonus Des alla CA)." },
    { id: "scassinare_serrature", nome: "Scassinare Serrature", car: "des", addestrata: true, penArmatura: false, desc: "Aprire lucchetti e serrature con arnesi da scasso (CD 20 semplice, 25 media, 30 buona, 40 eccellente)." },
    { id: "sopravvivenza", nome: "Sopravvivenza", car: "sag", addestrata: false, penArmatura: false, desc: "Trovare cibo e riparo, orientarsi, prevedere il meteo e seguire tracce (con talento Seguire Tracce)." },
    { id: "utilizzo_corde", nome: "Utilizzo Corde", car: "des", addestrata: false, penArmatura: false, desc: "Fare nodi saldi, legare prigionieri (CD = prova + 10) o lanciare rampini." },
    { id: "utilizzo_oggetti_magici", nome: "Utilizzo Oggetti Magici", car: "car", addestrata: true, penArmatura: false, desc: "Attivare bacchette (CD 20), pergamene (CD 20 + liv. incantatore) o emulare classi/allineamenti." },
    { id: "valutare", nome: "Valutare", car: "int", addestrata: false, penArmatura: false, desc: "Stimare il valore commerciale di gemme, opere d'arte e oggetti rari (CD 12-20)." }
  ],

  sinergie: [
    { da: "raggirare", a: "diplomazia", bonus: 2 },
    { da: "raggirare", a: "intimidire", bonus: 2 },
    { da: "raggirare", a: "rapidita_di_mano", bonus: 2 },
    { da: "raggirare", a: "camuffare", bonus: 2 },
    { da: "acrobazia", a: "equilibrio", bonus: 2 },
    { da: "acrobazia", a: "saltare", bonus: 2 },
    { da: "saltare", a: "acrobazia", bonus: 2 },
    { da: "percepire_intenzioni", a: "diplomazia", bonus: 2 },
    { da: "conoscenze_arcane", a: "sapienza_magica", bonus: 2 },
    { da: "sapienza_magica", a: "utilizzo_oggetti_magici", bonus: 2 },
    { da: "cercare", a: "sopravvivenza", bonus: 2 },
    { da: "sopravvivenza", a: "conoscenze_natura", bonus: 2 },
    { da: "addestrare_animali", a: "cavalcare", bonus: 2 },
    { da: "artidifuga", a: "utilizzo_corde", bonus: 2 },
    { da: "utilizzo_corde", a: "scalare", bonus: 2 }
  ]
};