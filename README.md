# Java Pot — učenje Jave v slogu VS Code

Spletna učilnica za slovenske dijake: **34 nalog** iz letnega programa Jave, **11 učnih ur** (teorija ukazov) in **41 vaj posameznih ukazov** (drill), vse v VS Code slogu.

## Kako odpreti

Preprosto dvoklikni **`index.html`** — odpre se v brskalniku, brez namestitve česar koli.

> Napredek (XP, statusi, drafti kode) se shranjuje lokalno v brskalniku (localStorage) in ostane med ponovnimi obiski.

## Trije načini dela (levi meni / activity bar)

### 📚 1. Učne ure
Tu se **naučiš ukaze in snov**: 11 ur, razdeljenih v 8 tem (izpis in struktura programa, spremenljivke in tipi, Scanner, aritmetika, pogojni stavki, switch-case, zanke, razred Math). Vsaka ura vsebuje razlago + primere kode z barvanjem sintakse. Ko uro razumeš, jo označiš kot naučeno (+10 XP).

### ⌨️ 2. Vaja posameznih ukazov (drill)
Tu **vadiš posamezne ukaze**: dobivš nalogo v slovenščini (npr. "Deklariraj celoštevilsko spremenljivko x = 15"), svojo obliko kode tipkaš v okno in preveriš s `Ctrl+Enter`. Program takoj pove, ali je pravilno, in prikaže referenčno oblico ali namig. 7 kategorij, 41 vaj (vključno s kategorijo "Struktura programa" za main header); vsak uobljen ukaz = ✓ in +5 XP. Na voljo je tudi klasični kviz z večkratnimi izbirami (18 vprašanj).

### 📝 3. Celotne vaje iz Jave (34 nalog)
Tu rešuješ **celotne naloge** iz letnega programa — potek za vsako nalogo:
1. **Navodila + teorija** (razdelek "Teorija — najprej se nauči")
2. **Pisanje kode** v urejevalniku (osnutek se samodejno shranjuje)
3. **Preveri kodo** (`Ctrl+Enter`) — lokalna preverjanja strukture in vsebine; ko je vse ✓, naloga šteje kot opravljena (+25 XP)
4. **AI pregled kode** — pošlje kodo AI asistentu (tvoj API ključ: Anthropic ali OpenAI), ki da oceno 1–10, analizo, nasvete in izboljšanjo različico kode
5. **Rešitev** — šele ko poskusiš sam!

## Nastavitev AI pregleda (neobvezno)

Lokalna preverjanja in vaje delujejo brez česar koli. Za AI pregled klikni ⚙ in vpiši **svoj lastni API ključ**:

- **Anthropic (Claude):** [console.anthropic.com](https://console.anthropic.com) — privzeti model: `claude-3-5-haiku-latest`
- **OpenAI:** [platform.openai.com/api-keys](https://platform.openai.com/api-keys) — privzeti model: `gpt-4o-mini`

Ključ se shrani **samo lokalno v brskalniku** in se pošilja neposredno izbranemu ponudniku (brez vmesnega strežnika).

## Struktura

```
java-ucbenik/
├── index.html      — vstopna stran
├── css/styles.css  — VS Code temna tema
└── js/
    ├── tasks.js    — 34 celotnih nalog (opis, teorija, osnutek, rešitev, preverjanja, namigi) + 18 kviz vprašanj
    ├── lessons.js  — 11 učnih ur + 41 vaj posameznih ukazov (prompt, regex, odgovor, namig)
    └── app.js      — logika: načini, raziskovalec, urejevalnik, preverjanja, AI, kvizi, XP
```

## Bližnjice

| Bližnjica | Dejanje |
|---|---|
| `Ctrl+Enter` | preveri kodo (naloga ali vaja ukaza) |
| `Ctrl+S` | shrani draft naloge |
| `Tab` | 4 presledke v urejevalniku |

## Dodajanje vsebin

- Nove celotne naloge: `js/tasks.js`, polje `TASKS` (in po potrebi `SECTIONS`).
- Nove učne ure: `js/lessons.js`, polji `LESSON_SECTIONS` in `LESSONS`.
- Nove vaje ukazov: `js/lessons.js`, polji `DRILL_SECTIONS` in `DRILLS` (vsaka vaja: `prompt`, `re` regex, `answer`, `hint`).