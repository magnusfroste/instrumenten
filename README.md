# Instrumenten – lyssna och hitta

Lyssna på ljudet och tryck på instrumentet som låter. Hög eller låg ton, snabbt eller långsamt, starkt eller svagt – 15 frågor i tre nivåer.

![Instrumenten – lyssna och hitta](public/kort.png)

**Spela:** https://instrumenten.skolappar.org · **På Skolappar:** [skolappar.org/app/instrumenten](https://www.skolappar.org/app/instrumenten) · öppen källkod (MIT)

## Om appen

Instrumenten tränar gehör: barnet hör ett ljud och väljer bland två eller tre bilder vilken som hör ihop.

Nivå 1 – vilket instrument låter? Trumma, piano, flöjt, gitarr, xylofon, violin, trumpet, harpa, saxofon och dragspel.
Nivå 2 – musikens byggstenar: hög och låg ton, snabbt och långsamt.
Nivå 3 – starkt och svagt, och de svårare instrumenten.

Varje fråga läses upp med inspelad röst, så barnet behöver inte kunna läsa. En stor hör-igen-knapp spelar ljudet om igen, och ett fel kostar ingenting: barnet får en ny chans, och efter två fel pulserar rätt bild. Stjärna får man när man svarar rätt på första försöket – 15 frågor ger 15 stjärnor.

Alla ljud skapas i webbläsaren (WebAudio), inga filer hämtas utifrån och inget sparas. Appen är gratis, kontofri och reklamfri.

Lgr22, musik åk 1–3: MU.1-3.3.2 olika musikinstrument – hur de låter, vad de heter och hur de ser ut; MU.1-3.2.4 musikaliska byggstenar: puls, rytm, tempo, klang, tonhöjd och dynamik; MU.1-3.2.2 slagverks-, sträng- och tangentinstrument.

## Läroplanen

Instrumenten följer Lgr22 och tränar det här centrala innehållet:

- **Musik, åk 1–3 – Musikens verktyg:** Slagverksinstrument, stränginstrument, tangentinstrument och digitala verktyg för musicerande och musikskapande. (MU.1-3.2.2)
- **Musik, åk 1–3 – Musikens verktyg:** Musikaliska byggstenar: puls, rytm, tempo, klang, tonhöjd och dynamik. (MU.1-3.2.4)
- **Musik, åk 1–3 – Musikens sammanhang och funktioner:** Olika musikinstrument. Hur de låter, vad de heter och hur de ser ut. (MU.1-3.3.2)

## Om Skolappar

Instrumenten är en av apparna på [Skolappar](https://www.skolappar.org) – enkla pedagogiska appar som föräldrar bygger för att göra lärande tillgängligt för alla barn. Apparna följer svensk läroplan (Lgr22), är gratis att använda och är öppen källkod. Instrumenten körs på [Shipholm](https://shipholm.com), som driftar appar på servrar i EU.

## Kör lokalt

Vanlig HTML, CSS och JavaScript utan byggsteg. Servera mappen med valfri webbserver:

```bash
cd public && python3 -m http.server 8080
```

## Bygg en egen app

Koppla din AI-agent (Claude, ChatGPT, Cursor med flera) till `https://www.skolappar.org/mcp`. Agenten får byggguiden, färdiga startmallar, maskoten Kotten och kontrollerna, och den skickar in den färdiga appen för granskning.

Appen kan publiceras var som helst med en publik https-adress. [Shipholm](https://shipholm.com) är gjort för det: agenten publicerar i ett steg, varje push till `main` blir en ny version och appen körs i Europa.

## Licens

Koden är öppen källkod under MIT-licensen – se [LICENSE](LICENSE).
