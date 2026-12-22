window.DND35_TALENTI = [
  {
    id: "acrobatico",
    nome: "Acrobatico",
    tipo: "Generale",
    guerrieroBonus: false,
    reqText: "Nessuno",
    check: () => ({ ok: true }),
    beneficio: "Bonus di +2 a tutte le prove di Acrobazia e Saltare."
  },
  {
    id: "addestramento_marziale",
    nome: "Competenza nelle Armi da Guerra",
    tipo: "Generale",
    guerrieroBonus: false,
    reqText: "Nessuno",
    check: () => ({ ok: true }),
    beneficio: "Elimina la penalità di -4 agli attacchi con un'arma da guerra specifica."
  },
  {
    id: "affinità_animale",
    nome: "Affinità Animale",
    tipo: "Generale",
    guerrieroBonus: false,
    reqText: "Nessuno",
    check: () => ({ ok: true }),
    beneficio: "Bonus di +2 a tutte le prove di Addestrare Animali e Cavalcare."
  },
  {
    id: "allerta",
    nome: "Allerta",
    tipo: "Generale",
    guerrieroBonus: false,
    reqText: "Nessuno",
    check: () => ({ ok: true }),
    beneficio: "Bonus di +2 a tutte le prove di Ascoltare e Osservare."
  },
  {
    id: "arma_accurata",
    nome: "Arma Accurata",
    tipo: "Generale",
    guerrieroBonus: true,
    reqText: "BAB +1",
    check: (pg) => pg.bab >= 1 ? { ok: true } : { ok: false, motivo: `Richiede BAB +1 (hai +${pg.bab})` },
    beneficio: "Con armi leggere (e stocco, catena chiodata, frusta), usi il modificatore di Destrezza invece di Forza al tiro per colpire."
  },
  {
    id: "arma_focalizzata",
    nome: "Arma Focalizzata",
    tipo: "Generale",
    guerrieroBonus: true,
    reqText: "BAB +1, competenza nell'arma",
    check: (pg) => pg.bab >= 1 ? { ok: true } : { ok: false, motivo: `Richiede BAB +1 (hai +${pg.bab})` },
    beneficio: "Bonus di +1 a tutti i tiri per colpire effettuati con l'arma selezionata."
  },
  {
    id: "arma_specializzata",
    nome: "Arma Specializzata",
    tipo: "Generale",
    guerrieroBonus: true,
    reqText: "Guerriero 4°, Arma Focalizzata",
    check: (pg) => {
      const livGue = pg.classi.filter(c => c.id === "guerriero").reduce((a, b) => a + b.livello, 0);
      if (livGue < 4) return { ok: false, motivo: `Richiede Guerriero di 4° livello (hai ${livGue})` };
      if (!pg.talenti.includes("arma_focalizzata")) return { ok: false, motivo: "Richiede Arma Focalizzata" };
      return { ok: true };
    },
    beneficio: "Bonus di +2 a tutti i tiri per i danni con l'arma selezionata."
  },
  {
    id: "attacco_poderoso",
    nome: "Attacco Poderoso",
    tipo: "Generale",
    guerrieroBonus: true,
    reqText: "Forza 13",
    check: (pg) => pg.carTot.for >= 13 ? { ok: true } : { ok: false, motivo: `Richiede Forza 13 (hai ${pg.carTot.for})` },
    beneficio: "Prima di attaccare puoi sottrarre un numero fino al tuo BAB dal tiro per colpire e aggiungerlo ai danni (raddoppiato con armi a due mani)."
  },
  {
    id: "incalzare",
    nome: "Incalzare",
    tipo: "Generale",
    guerrieroBonus: true,
    reqText: "Forza 13, Attacco Poderoso",
    check: (pg) => {
      if (pg.carTot.for < 13) return { ok: false, motivo: `Richiede Forza 13 (hai ${pg.carTot.for})` };
      if (!pg.talenti.includes("attacco_poderoso")) return { ok: false, motivo: "Richiede Attacco Poderoso" };
      return { ok: true };
    },
    beneficio: "Se abbatti una creatura in mischia, ottieni subito un attacco gratuito extra contro un altro bersaglio a portata."
  },
  {
    id: "incalzare_potenziato",
    nome: "Incalzare Potenziato",
    tipo: "Generale",
    guerrieroBonus: true,
    reqText: "Forza 13, BAB +4, Attacco Poderoso, Incalzare",
    check: (pg) => {
      if (pg.carTot.for < 13) return { ok: false, motivo: `Richiede Forza 13 (hai ${pg.carTot.for})` };
      if (pg.bab < 4) return { ok: false, motivo: `Richiede BAB +4 (hai +${pg.bab})` };
      if (!pg.talenti.includes("incalzare")) return { ok: false, motivo: "Richiede Incalzare" };
      return { ok: true };
    },
    beneficio: "Nessun limite al numero di attacchi extra di Incalzare che puoi compiere in un singolo round."
  },
  {
    id: "spezzare_migliorato",
    nome: "Spezzare Migliorato",
    tipo: "Generale",
    guerrieroBonus: true,
    reqText: "Forza 13, Attacco Poderoso",
    check: (pg) => {
      if (pg.carTot.for < 13) return { ok: false, motivo: `Richiede Forza 13 (hai ${pg.carTot.for})` };
      if (!pg.talenti.includes("attacco_poderoso")) return { ok: false, motivo: "Richiede Attacco Poderoso" };
      return { ok: true };
    },
    beneficio: "Non provochi attacchi di opportunità quando tenti di spezzare un'arma o uno scudo e ottieni +4 alla prova contrapposta."
  },
  {
    id: "spingere_migliorato",
    nome: "Spingere Migliorato",
    tipo: "Generale",
    guerrieroBonus: true,
    reqText: "Forza 13, Attacco Poderoso",
    check: (pg) => {
      if (pg.carTot.for < 13) return { ok: false, motivo: `Richiede Forza 13 (hai ${pg.carTot.for})` };
      if (!pg.talenti.includes("attacco_poderoso")) return { ok: false, motivo: "Richiede Attacco Poderoso" };
      return { ok: true };
    },
    beneficio: "Non provochi attacchi di opportunità quando spingi un avversario e ottieni +4 alla prova contrapposta di Forza."
  },
  {
    id: "oltrepassare_migliorato",
    nome: "Oltrepassare Migliorato",
    tipo: "Generale",
    guerrieroBonus: true,
    reqText: "Forza 13, Attacco Poderoso",
    check: (pg) => {
      if (pg.carTot.for < 13) return { ok: false, motivo: `Richiede Forza 13 (hai ${pg.carTot.for})` };
      if (!pg.talenti.includes("attacco_poderoso")) return { ok: false, motivo: "Richiede Attacco Poderoso" };
      return { ok: true };
    },
    beneficio: "Il bersaglio non può evitarti quando tenti di oltrepassarlo e ottieni +4 alla prova di Forza."
  },
  {
    id: "maestria_combattimento",
    nome: "Maestria in Combattimento",
    tipo: "Generale",
    guerrieroBonus: true,
    reqText: "Intelligenza 13",
    check: (pg) => pg.carTot.int >= 13 ? { ok: true } : { ok: false, motivo: `Richiede Intelligenza 13 (hai ${pg.carTot.int})` },
    beneficio: "Quando attacchi in mischia, puoi sottrarre fino a 5 dal tiro per colpire e aggiungere lo stesso numero come bonus di schivare alla CA."
  },
  {
    id: "disarmare_migliorato",
    nome: "Disarmare Migliorato",
    tipo: "Generale",
    guerrieroBonus: true,
    reqText: "Intelligenza 13, Maestria in Combattimento",
    check: (pg) => {
      if (pg.carTot.int < 13) return { ok: false, motivo: `Richiede Intelligenza 13 (hai ${pg.carTot.int})` };
      if (!pg.talenti.includes("maestria_combattimento")) return { ok: false, motivo: "Richiede Maestria in Combattimento" };
      return { ok: true };
    },
    beneficio: "Non provochi attacchi di opportunità quando tenti di disarmare e ottieni +4 al tiro per colpire contrapposto."
  },
  {
    id: "fintare_migliorato",
    nome: "Fintare Migliorato",
    tipo: "Generale",
    guerrieroBonus: true,
    reqText: "Intelligenza 13, Maestria in Combattimento",
    check: (pg) => {
      if (pg.carTot.int < 13) return { ok: false, motivo: `Richiede Intelligenza 13 (hai ${pg.carTot.int})` };
      if (!pg.talenti.includes("maestria_combattimento")) return { ok: false, motivo: "Richiede Maestria in Combattimento" };
      return { ok: true };
    },
    beneficio: "Puoi effettuare una prova di Raggirare per fintare in combattimento come azione di movimento anziché azione standard."
  },
  {
    id: "sbilanciare_migliorato",
    nome: "Sbilanciare Migliorato",
    tipo: "Generale",
    guerrieroBonus: true,
    reqText: "Intelligenza 13, Maestria in Combattimento",
    check: (pg) => {
      if (pg.carTot.int < 13) return { ok: false, motivo: `Richiede Intelligenza 13 (hai ${pg.carTot.int})` };
      if (!pg.talenti.includes("maestria_combattimento")) return { ok: false, motivo: "Richiede Maestria in Combattimento" };
      return { ok: true };
    },
    beneficio: "Non provochi attacchi di opportunità sbilanciando, ottieni +4 alla prova di Forza e un attacco gratuito se butti a terra il nemico."
  },
  {
    id: "schivare",
    nome: "Schivare",
    tipo: "Generale",
    guerrieroBonus: true,
    reqText: "Destrezza 13",
    check: (pg) => pg.carTot.des >= 13 ? { ok: true } : { ok: false, motivo: `Richiede Destrezza 13 (hai ${pg.carTot.des})` },
    beneficio: "Designa un avversario nel tuo turno: ottieni +1 bonus di schivare alla CA contro i suoi attacchi."
  },
  {
    id: "mobilita",
    nome: "Mobilità",
    tipo: "Generale",
    guerrieroBonus: true,
    reqText: "Destrezza 13, Schivare",
    check: (pg) => {
      if (pg.carTot.des < 13) return { ok: false, motivo: `Richiede Destrezza 13 (hai ${pg.carTot.des})` };
      if (!pg.talenti.includes("schivare")) return { ok: false, motivo: "Richiede Schivare" };
      return { ok: true };
    },
    beneficio: "Ottieni +4 bonus di schivare alla CA contro gli attacchi di opportunità provocati muovendoti fuori da un'area minacciata."
  },
  {
    id: "attacco_rapido",
    nome: "Attacco Rapido",
    tipo: "Generale",
    guerrieroBonus: true,
    reqText: "Destrezza 13, BAB +4, Schivare, Mobilità",
    check: (pg) => {
      if (pg.carTot.des < 13) return { ok: false, motivo: `Richiede Destrezza 13 (hai ${pg.carTot.des})` };
      if (pg.bab < 4) return { ok: false, motivo: `Richiede BAB +4 (hai +${pg.bab})` };
      if (!pg.talenti.includes("mobilita")) return { ok: false, motivo: "Richiede Mobilità" };
      return { ok: true };
    },
    beneficio: "Quando compi un attacco in mischia puoi muoverti sia prima che dopo l'attacco (entro la tua velocità) senza provocare AdO dal bersaglio."
  },
  {
    id: "combattere_due_armi",
    nome: "Combattere con Due Armi",
    tipo: "Generale",
    guerrieroBonus: true,
    reqText: "Destrezza 15",
    check: (pg) => pg.carTot.des >= 15 ? { ok: true } : { ok: false, motivo: `Richiede Destrezza 15 (hai ${pg.carTot.des})` },
    beneficio: "Riduce le penalità per combattere con due armi di 2 per la mano primaria e di 6 per la mano secondaria."
  },
  {
    id: "combattere_due_armi_migliorato",
    nome: "Combattere con Due Armi Migliorato",
    tipo: "Generale",
    guerrieroBonus: true,
    reqText: "Destrezza 17, BAB +6, Combattere con Due Armi",
    check: (pg) => {
      if (pg.carTot.des < 17) return { ok: false, motivo: `Richiede Destrezza 17 (hai ${pg.carTot.des})` };
      if (pg.bab < 6) return { ok: false, motivo: `Richiede BAB +6 (hai +${pg.bab})` };
      if (!pg.talenti.includes("combattere_due_armi")) return { ok: false, motivo: "Richiede Combattere con Due Armi" };
      return { ok: true };
    },
    beneficio: "Ottieni un secondo attacco con l'arma nella mano secondaria con penalità -5."
  },
  {
    id: "tiro_ravvicinato",
    nome: "Tiro Ravvicinato",
    tipo: "Generale",
    guerrieroBonus: true,
    reqText: "Nessuno",
    check: () => ({ ok: true }),
    beneficio: "Bonus di +1 ai tiri per colpire e ai danni con armi a distanza entro 9 metri."
  },
  {
    id: "tiro_preciso",
    nome: "Tiro Preciso",
    tipo: "Generale",
    guerrieroBonus: true,
    reqText: "Tiro Ravvicinato",
    check: (pg) => pg.talenti.includes("tiro_ravvicinato") ? { ok: true } : { ok: false, motivo: "Richiede Tiro Ravvicinato" },
    beneficio: "Puoi tirare o lanciare armi a distanza contro avversari impegnati in mischia senza subire la penalità standard di -4."
  },
  {
    id: "tiro_rapido",
    nome: "Tiro Rapido",
    tipo: "Generale",
    guerrieroBonus: true,
    reqText: "Destrezza 13, Tiro Ravvicinato",
    check: (pg) => {
      if (pg.carTot.des < 13) return { ok: false, motivo: `Richiede Destrezza 13 (hai ${pg.carTot.des})` };
      if (!pg.talenti.includes("tiro_ravvicinato")) return { ok: false, motivo: "Richiede Tiro Ravvicinato" };
      return { ok: true };
    },
    beneficio: "Puoi effettuare un attacco extra a distanza per round al tuo bonus più alto, ma tutti gli attacchi nel round subiscono -2."
  },
  {
    id: "tiro_multiplo",
    nome: "Tiro Multiplo",
    tipo: "Generale",
    guerrieroBonus: true,
    reqText: "Des 17, Tiro Ravvicinato, Tiro Rapido, BAB +6",
    beneficio: "Come azione standard, scaglia 2 frecce insieme (-4 a entrambe, solo un tiro per il danno di precisione). Con BAB +11 salgono a 3 frecce (-6), con BAB +16 a 4 frecce (-8).",
    check: (ctx) => {
      if (ctx.carTot.des < 17) return { ok: false, motivo: "Richiede Des 17" };
      if (ctx.bab < 6) return { ok: false, motivo: "Richiede BAB +6" };
      if (!ctx.talenti.includes("tiro_ravvicinato")) return { ok: false, motivo: "Richiede Tiro Ravvicinato" };
      if (!ctx.talenti.includes("tiro_rapido")) return { ok: false, motivo: "Richiede Tiro Rapido" };
      return { ok: true };
    }
  },
  {
    id: "iniziativa_migliorata",
    nome: "Iniziativa Migliorata",
    tipo: "Generale",
    guerrieroBonus: true,
    reqText: "Nessuno",
    check: () => ({ ok: true }),
    beneficio: "Bonus di +4 alle prove di iniziativa."
  },
  {
    id: "riflessi_combattimento",
    nome: "Riflessi in Combattimento",
    tipo: "Generale",
    guerrieroBonus: true,
    reqText: "Nessuno",
    check: () => ({ ok: true }),
    beneficio: "Puoi compiere un numero di attacchi di opportunità extra per round pari al tuo modificatore di Destrezza (anche da sprovvisto)."
  },
  {
    id: "critico_migliorato",
    nome: "Critico Migliorato",
    tipo: "Generale",
    guerrieroBonus: true,
    reqText: "BAB +8, competenza nell'arma",
    check: (pg) => pg.bab >= 8 ? { ok: true } : { ok: false, motivo: `Richiede BAB +8 (hai +${pg.bab})` },
    beneficio: "Raddoppia l'intervallo di minaccia di critico dell'arma selezionata (es. 19-20 diventa 17-20)."
  },
  {
    id: "colpo_senzarmi_migliorato",
    nome: "Colpo Senz'Armi Migliorato",
    tipo: "Generale",
    guerrieroBonus: true,
    reqText: "Nessuno",
    check: () => ({ ok: true }),
    beneficio: "Sei considerato armato anche quando attacchi senz'armi (non provochi AdO) e puoi infliggere danni letali o non letali."
  },
  {
    id: "lottare_migliorato",
    nome: "Lottare Migliorato",
    tipo: "Generale",
    guerrieroBonus: true,
    reqText: "Destrezza 13, Colpo Senz'Armi Migliorato",
    check: (pg) => {
      if (pg.carTot.des < 13) return { ok: false, motivo: `Richiede Destrezza 13 (hai ${pg.carTot.des})` };
      if (!pg.talenti.includes("colpo_senzarmi_migliorato")) return { ok: false, motivo: "Richiede Colpo Senz'Armi Migliorato" };
      return { ok: true };
    },
    beneficio: "Non provochi attacchi di opportunità iniziando una lotta e ottieni +4 a tutte le prove di lotta."
  },
  {
    id: "pugno_stordente",
    nome: "Pugno Stordente",
    tipo: "Generale",
    guerrieroBonus: true,
    reqText: "Destrezza 13, Saggezza 13, BAB +8, Colpo Senz'Armi Migliorato",
    check: (pg) => {
      if (pg.carTot.des < 13 || pg.carTot.sag < 13) return { ok: false, motivo: "Richiede Des 13 e Sag 13" };
      if (pg.bab < 8) return { ok: false, motivo: `Richiede BAB +8 (hai +${pg.bab})` };
      return { ok: true };
    },
    beneficio: "Costringe il bersaglio colpito senz'armi a superare un TS Tempra (CD 10 + 1/2 liv + Sag) o restare stordito per 1 round."
  },
  {
    id: "robustezza",
    nome: "Robustezza",
    tipo: "Generale",
    guerrieroBonus: false,
    reqText: "Nessuno",
    check: () => ({ ok: true }),
    beneficio: "Ottieni +3 punti ferita immediati (può essere selezionato più volte)."
  },
  {
    id: "tempra_possente",
    nome: "Tempra Possente",
    tipo: "Generale",
    guerrieroBonus: false,
    reqText: "Nessuno",
    check: () => ({ ok: true }),
    beneficio: "Bonus di +2 a tutti i Tiri Salvezza sulla Tempra."
  },
  {
    id: "riflessi_fulminei",
    nome: "Riflessi Fulminei",
    tipo: "Generale",
    guerrieroBonus: false,
    reqText: "Nessuno",
    check: () => ({ ok: true }),
    beneficio: "Bonus di +2 a tutti i Tiri Salvezza sui Riflessi."
  },
  {
    id: "volonta_di_ferro",
    nome: "Volontà di Ferro",
    tipo: "Generale",
    guerrieroBonus: false,
    reqText: "Nessuno",
    check: () => ({ ok: true }),
    beneficio: "Bonus di +2 a tutti i Tiri Salvezza sulla Volontà."
  },
  {
    id: "incantare_combattimento",
    nome: "Incantare in Combattimento",
    tipo: "Generale",
    guerrieroBonus: false,
    reqText: "Nessuno",
    check: () => ({ ok: true }),
    beneficio: "Bonus di +4 alle prove di Concentrazione per lanciare incantesimi sulla difensiva o in lotta."
  },
  {
    id: "incantesimi_focalizzati",
    nome: "Incantesimi Focalizzati",
    tipo: "Generale",
    guerrieroBonus: false,
    reqText: "Nessuno",
    check: () => ({ ok: true }),
    beneficio: "Aumenta di +1 la CD dei Tiri Salvezza contro tutti gli incantesimi della scuola di magia scelta."
  },
  {
    id: "incantesimi_inarrestabili",
    nome: "Incantesimi Inarrestabili",
    tipo: "Generale",
    guerrieroBonus: false,
    reqText: "Nessuno",
    check: () => ({ ok: true }),
    beneficio: "Bonus di +2 alle prove di livello dell'incantatore per superare la Resistenza agli Incantesimi."
  },
  {
    id: "escludere_materiali",
    nome: "Escludere Materiali",
    tipo: "Generale",
    guerrieroBonus: false,
    reqText: "Nessuno",
    check: () => ({ ok: true }),
    beneficio: "Puoi lanciare qualsiasi incantesimo con componenti materiali dal costo fino a 1 mo senza averle con te."
  },
  {
    id: "incantesimi_estesi",
    nome: "Incantesimi Estesi",
    tipo: "Metamagia",
    guerrieroBonus: false,
    reqText: "Incantatore",
    check: (pg) => pg.isIncantatore ? { ok: true } : { ok: false, motivo: "Richiede capacità di lanciare incantesimi" },
    beneficio: "Raddoppia la durata dell'incantesimo. Occupa uno slot di 1 livello superiore."
  },
  {
    id: "incantesimi_silenziosi",
    nome: "Incantesimi Silenziosi",
    tipo: "Metamagia",
    guerrieroBonus: false,
    reqText: "Incantatore",
    check: (pg) => pg.isIncantatore ? { ok: true } : { ok: false, motivo: "Richiede capacità di lanciare incantesimi" },
    beneficio: "Lancia l'incantesimo senza componenti verbali (non applicabile a incantesimi da Bardo). Slot +1 livello."
  },
  {
    id: "incantesimi_immobili",
    nome: "Incantesimi Immobili",
    tipo: "Metamagia",
    guerrieroBonus: false,
    reqText: "Incantatore",
    check: (pg) => pg.isIncantatore ? { ok: true } : { ok: false, motivo: "Richiede capacità di lanciare incantesimi" },
    beneficio: "Lancia l'incantesimo senza componenti somatiche (ignora fallimento incantesimi arcani da armatura). Slot +1 livello."
  },
  {
    id: "incantesimi_potenziati",
    nome: "Incantesimi Potenziati",
    tipo: "Metamagia",
    guerrieroBonus: false,
    reqText: "Incantatore",
    check: (pg) => pg.isIncantatore ? { ok: true } : { ok: false, motivo: "Richiede capacità di lanciare incantesimi" },
    beneficio: "Tutti gli effetti numerici variabili dell'incantesimo (es. dadi di danno) aumentano della metà (+50%). Slot +2 livelli."
  },
  {
    id: "incantesimi_massimizzati",
    nome: "Incantesimi Massimizzati",
    tipo: "Metamagia",
    guerrieroBonus: false,
    reqText: "Incantatore",
    check: (pg) => pg.isIncantatore ? { ok: true } : { ok: false, motivo: "Richiede capacità di lanciare incantesimi" },
    beneficio: "Tutti gli effetti numerici variabili dell'incantesimo ottengono il risultato massimo possibile. Slot +3 livelli."
  },
  {
    id: "incantesimi_rapidi",
    nome: "Incantesimi Rapidi",
    tipo: "Metamagia",
    guerrieroBonus: false,
    reqText: "Incantatore (preparato)",
    check: (pg) => pg.isIncantatore ? { ok: true } : { ok: false, motivo: "Richiede capacità di lanciare incantesimi" },
    beneficio: "Lancia l'incantesimo come azione veloce (1 per round, senza provocare AdO). Slot +4 livelli."
  },
  {
    id: "mescere_pozioni",
    nome: "Mescere Pozioni",
    tipo: "Creazione Oggetto",
    guerrieroBonus: false,
    reqText: "Livello incantatore 3°",
    check: (pg) => pg.livIncantatore >= 3 ? { ok: true } : { ok: false, motivo: `Richiede Livello Incantatore 3° (hai ${pg.livIncantatore})` },
    beneficio: "Permette di creare pozioni di qualsiasi incantesimo conosciuto fino al 3° livello."
  },
  {
    id: "creare_bacchette",
    nome: "Creare Bacchette",
    tipo: "Creazione Oggetto",
    guerrieroBonus: false,
    reqText: "Livello incantatore 5°",
    check: (pg) => pg.livIncantatore >= 5 ? { ok: true } : { ok: false, motivo: `Richiede Livello Incantatore 5° (hai ${pg.livIncantatore})` },
    beneficio: "Permette di creare bacchette con 50 cariche di incantesimi fino al 4° livello."
  },
  {
    id: "creare_oggetti_meravigliosi",
    nome: "Creare Oggetti Meravigliosi",
    tipo: "Creazione Oggetto",
    guerrieroBonus: false,
    reqText: "Livello incantatore 3°",
    check: (pg) => pg.livIncantatore >= 3 ? { ok: true } : { ok: false, motivo: `Richiede Livello Incantatore 3° (hai ${pg.livIncantatore})` },
    beneficio: "Permette di creare amuleti, anelli non standard, mantelli, stivali e oggetti meravigliosi."
  },
  {
    id: "creare_armi_armature_magiche",
    nome: "Creare Armi e Armature Magiche",
    tipo: "Creazione Oggetto",
    guerrieroBonus: false,
    reqText: "Livello incantatore 5°",
    check: (pg) => pg.livIncantatore >= 5 ? { ok: true } : { ok: false, motivo: `Richiede Livello Incantatore 5° (hai ${pg.livIncantatore})` },
    beneficio: "Permette di potenziare armi, armature e scudi fino a bonus magici +5 e capacità speciali."
  },
  {
    id: "autorita",
    nome: "Autorità",
    tipo: "Generale",
    guerrieroBonus: false,
    reqText: "Livello personaggio 6°",
    check: (pg) => pg.livTot >= 6 ? { ok: true } : { ok: false, motivo: `Richiede 6° livello personaggio (hai ${pg.livTot})` },
    beneficio: "Attiri un gregario leale (fino a 2 livelli inferiore al tuo) e una schiera di seguaci."
  }
];