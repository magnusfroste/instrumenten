# Instrumenten – lyssna och hitta

**Mål:** barnet känner igen instrument på klangen och hör skillnad på hög/låg ton,
snabbt/långsamt och starkt/svagt.

**Målgrupp:** musik åk 1–3 (ca 7–9 år), iPad först.

**Kärnmekanik:** appen spelar ett ljud (syntetiserat i WebAudio) och barnet trycker på
bilden som hör ihop. 2–3 kort per fråga, alltid ett rätt.

**Nivåer:** 1) vilket instrument låter? (trumma, piano, flöjt, gitarr, xylofon, violin,
trumpet, harpa, saxofon, dragspel) 2) hög/låg ton och snabbt/långsamt 3) starkt/svagt och
de svårare instrumenten.

**Session:** 15 frågor, ca 4 minuter. Stjärna vid rätt på första försöket.

**Belöning:** "Du samlade 15 av 15 stjärnor" + Kotten som firar.

**Lgr22:** MU.1-3.3.2 (olika musikinstrument – hur de låter, vad de heter och hur de ser ut),
MU.1-3.2.4 (musikaliska byggstenar: puls, rytm, tempo, klang, tonhöjd och dynamik),
MU.1-3.2.2 (slagverks-, sträng- och tangentinstrument).

**Varför iPad:** hela ytan är en enda fråga, tre stora kort, ett enda ljud i taget och en
hör-igen-knapp. Inget att läsa för att spela; varje fråga läses upp med inspelad röst.

## Testplan
- Spelbar med bara fingrar (touch-events, inte klick).
- 0 px scroll i 1024×768, 768×1024, 390×844, 1440×900.
- Alla 15 frågor har exakt ett rätt kort; fel svar = ny chans, andra felet pulsar rätt kort.
- Alla repliker har mp3; 0 förekomster av speechSynthesis.
- Kottens 80×80-hörn tomt på alla skärmar.
- Kortbild: 1200×900 spelmoment.
