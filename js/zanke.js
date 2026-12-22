// ============================================================
//  SEKTOR 2: JAVA ZANKE — 42 vaj (for, while, do-while)
// ============================================================

const ZANKE_SECTIONS = [
  { id: "z1", name: "Zanke 1: Osnove in štetje", sector: "zanke" },
  { id: "z2", name: "Zanke 2: ASCII in naključna števila", sector: "zanke" },
  { id: "z3", name: "Zanke 3: Števke, obrati in pretvorbe", sector: "zanke" },
  { id: "z4", name: "Zanke 4: Nizi, vzorci in igre", sector: "zanke" }
];

function zstarter(num) {
  return "import java.util.Scanner;\n\nclass Zanka" + num + " {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // Tvoja koda tukaj\n\n    }\n}";
}

const ZANKE_TASKS = [
// ================= Z1: OSNOVE IN ŠTETJE =================
{
  id: 1001, num: "1", section: "z1", title: "Tri zanke v enem programu", fname: "Zanka1.java",
  desc: "Izpiši vsa cela števila iz intervala [1, 25]. Uporabi VSE TRI zanke v istem programu:\n\na. S pomočjo stavka for\nb. S pomočjo stavka while\nc. S pomočjo stavka do...while",
  theory: "Tri zanke delajo isto stvar, a drugače:\n• for (int i = 1; i <= 25; i++) — število ponovitev vemo vnaprej\n• while (i <= 25) { ... i++; } — pogoj pred ponovitvijo\n• do { ... } while (pogoj) — telo se IZVEDE vsaj enkrat, pogoj na koncu\nV treh ločenih delih programa (lahko v istem main) izpiši 1..25 z vsako zanko.",
  starter: zstarter("1"),
  solution: `import java.util.Scanner;

class Zanka1 {
    public static void main(String[] args) {
        // a) for
        for (int i = 1; i <= 25; i++) System.out.println(i);
        // b) while
        int i = 1;
        while (i <= 25) { System.out.println(i); i++; }
        // c) do-while
        int j = 1;
        do { System.out.println(j); j++; } while (j <= 25);
    }
}`,
  checks: [
    { l: "Uporabi zanko for", re: "\\bfor\\s*\\(" },
    { l: "Uporabi zanko while", re: "\\bwhile\\s*\\(" },
    { l: "Uporabi zanko do-while", re: "\\bdo\\b[\\s\\S]*\\bwhile\\s*\\(" },
    { l: "Števi do 25", re: "25" }
  ],
  hints: ["V do-while pogoju PINGRAJ na spremenljivki, ki jo povečuješ v telu zanke.", "Ne pozabi povečevalca (i++) v while zanki — sicer je zanka neskončna!"]
},
{
  id: 1002, num: "2", section: "z1", title: "Številke 1–12 in rojstni mesec", fname: "Zanka2.java",
  desc: "Izpiši številke od 1 do 12 in ob tisti številki, ki predstavlja tvoj rojstni mesec, dodaj sporočilo. Številko rojstnega meseca preberi. (for zanka)",
  theory: "Zanka forštevil 1..12; notri preveri, ali je trenutno število enako rojstnemu mesecu (if) in izpiši dodatno besedilo, sicer izpiše samo število.",
  starter: zstarter("2"),
  solution: `import java.util.Scanner;

class Zanka2 {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Vpiši rojstni mesec (1-12): ");
        int mesec = sc.nextInt();
        for (int i = 1; i <= 12; i++) {
            if (i == mesec) System.out.println(i + " <- rojstni mesec!");
            else System.out.println(i);
        }
    }
}`,
  checks: [
    { l: "Uporabi zanko for", re: "\\bfor\\s*\\(" },
    { l: "Prebere rojstni mesec", re: "nextInt" },
    { l: "Primerja mesec (if)", re: "\\bif\\s*\\(" },
    { l: "Številke 1 do 12", re: "12" }
  ],
  hints: ["if (i == mesec) { ... } else { ... } — ena if-verica znotraj zanke."]
},
{
  id: 1003, num: "3", section: "z1", title: "Številke 1–12 razen 2, 5 in 9", fname: "Zanka3.java",
  desc: "Izpiši vse številke od 1 do 12 RAZEN številk 2, 5 in 9. (while zanka)",
  theory: "while zanka števil 1..12; notri preskoči izpis, če je število 2, 5 ali 9. Lahko uporabiš continue (preskoči trenutno ponovitev) ali if z operatorjem &&.",
  starter: zstarter("3"),
  solution: `import java.util.Scanner;

class Zanka3 {
    public static void main(String[] args) {
        int i = 1;
        while (i <= 12) {
            if (i != 2 && i != 5 && i != 9) System.out.println(i);
            i++;
        }
    }
}`,
  checks: [
    { l: "Uporabi zanko while", re: "\\bwhile\\s*\\(" },
    { l: "Izloči števila 2, 5, 9", re: "!=\\s*2[\\s\\S]*!=\\s*5[\\s\\S]*!=\\s*9|continue" },
    { l: "Povečaj števec (i++)", re: "i\\s*(\\+\\+|\\+=\\s*1|i\\s*=\\s*i\\s*\\+\\s*1)" }
  ],
  hints: ["Če uporabiš continue, daj i++ PRED continue — sicer zanka obstane v neskončnost!"]
},
{
  id: 1004, num: "4", section: "z1", title: "Soda števila (do-while, modulo)", fname: "Zanka4.java",
  desc: "Izpiši vsa soda števila med številom 4 in vnosenim številom. Uporabi modulo operator. (do-while zanka)",
  theory: "do { ... } while (i <= n); — zanka se izvede vsaj enkrat. Znotraj preveri soda števila z i % 2 == 0. Do-while je smiselna, ko hočeš telo izvesti vsaj enkrat.",
  starter: zstarter("4"),
  solution: `import java.util.Scanner;

class Zanka4 {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Vpiši zgornjo mejo: ");
        int n = sc.nextInt();
        int i = 4;
        do {
            if (i % 2 == 0) System.out.println(i);
            i++;
        } while (i <= n);
    }
}`,
  checks: [
    { l: "Uporabi do-while", re: "\\bdo\\b[\\s\\S]*\\bwhile\\s*\\(" },
    { l: "Uporabi modulo za sodost", re: "%\\s*2" },
    { l: "Začne pri 4", re: "=\\s*4|i\\s*=\\s*4" }
  ],
  hints: ["i % 2 == 0 pomeni sodo; i % 2 != 0 ali i % 2 == 1 pomeni liho (pozitivna števila!)."]
},
{
  id: 1005, num: "5", section: "z1", title: "Od 50 navzdol do 10 + vsota", fname: "Zanka5.java",
  desc: "Izpiši vsa števila od 50 navzdol do 10. Izračunaj in izpiši tudi vsoto teh izpisanih števil.",
  theory: "for (int i = 50; i >= 10; i--) — counting-down zanka. Vsoto nabiraš z vsota += i v vsaki ponovitvi.",
  starter: zstarter("5"),
  solution: `import java.util.Scanner;

class Zanka5 {
    public static void main(String[] args) {
        int vsota = 0;
        for (int i = 50; i >= 10; i--) {
            System.out.println(i);
            vsota += i;
        }
        System.out.println("Vsota: " + vsota);
    }
}`,
  checks: [
    { l: "Zanka šteje navzdol", re: "i--|i\\s*-=" },
    { l: "Od 50 do 10", re: "50[\\s\\S]*10|10[\\s\\S]*50" },
    { l: "Nabira vsoto", re: "\\+=|vsota\\s*=\\s*vsota" }
  ],
  hints: ["vsota += i je krajši zapis za vsota = vsota + i."]
},
{
  id: 1006, num: "6", section: "z1", title: "Beseda N-krat", fname: "Zanka6.java",
  desc: "Preberi besedo in poljubno število ter izpiši besedo tolikokrat, kot je vneseno število. Če vpišemo besedo KONJ in število 5, se na zaslon izpiše 5-krat beseda KONJ.",
  theory: "Preberi besedo (sc.next()) in število (sc.nextInt()), nato for zanka od 0 do n-1 (ali 1 do n), ki v vsaki ponovitvi izpiše besedo.",
  starter: zstarter("6"),
  solution: `import java.util.Scanner;

class Zanka6 {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Vpiši besedo: ");
        String beseda = sc.next();
        System.out.print("Vpiši število: ");
        int n = sc.nextInt();
        for (int i = 1; i <= n; i++) {
            System.out.println(beseda);
        }
    }
}`,
  checks: [
    { l: "Prebere besedo", re: "next\\s*\\(" },
    { l: "Prebere število", re: "nextInt" },
    { l: "Uporabi zanko", re: "\\b(for|while)\\s*\\(" },
    { l: "Izpiše besedo v zanki", re: "beseda" }
  ],
  hints: ["for (int i = 0; i < n; i++) in for (int i = 1; i <= n; i++) — obe delujeta."]
},
{
  id: 1007, num: "7", section: "z1", title: "Števila MED (naraščajoče)", fname: "Zanka7.java",
  desc: "Izpiši vsa cela števila MED prebranima vrednostima v NARAŠČAJČEM vrstnem redu. Prvo število je lahko manjše ali večje od drugega. Če vpišemo 5 in 12 (ali 12 in 5), se izpiše 6, 7, 8, 9, 10, 11 (brez robov!).",
  theory: "Ker vrstni red vnosov ni znan, najprej ugotovi manjšo in večjo vrednost (Math.min/Math.max ali if-menjava). Zanka nato šteje od min+1 do max-1 (MED pomeni brez robov).",
  starter: zstarter("7"),
  solution: `import java.util.Scanner;

class Zanka7 {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Vpiši dve števili: ");
        int a = sc.nextInt(), b = sc.nextInt();
        int min = Math.min(a, b), max = Math.max(a, b);
        for (int i = min + 1; i < max; i++) {
            System.out.println(i);
        }
    }
}`,
  checks: [
    { l: "Določi min/max (ali zamenja)", re: "Math\\.min|Math\\.max|min\\s*=|max\\s*=" },
    { l: "Uporabi zanko", re: "\\b(for|while)\\s*\\(" },
    { l: "Izloči robove (MED)", re: "\\+\\s*1|<\\s*max|i\\s*<\\s*\\w+" }
  ],
  hints: ["Math.min(a,b) in Math.max(a,b) rešita vrstni red vnosov v dveh vrsticah."]
},
{
  id: 1008, num: "8", section: "z1", title: "Števila MED (padajoče)", fname: "Zanka8.java",
  desc: "Izpiši vsa cela števila MED prebranima vrednostima v PADAJČEM vrstnem redu. Če vpišemo 5 in 12 (ali 12 in 5), se izpiše 11, 10, 9, 8, 7, 6.",
  theory: "Enako kot pri naraščajoči različici, samo da zanka šteje NAVZDOL: od max-1 navzdol do min+1 (for ... i--).",
  starter: zstarter("8"),
  solution: `import java.util.Scanner;

class Zanka8 {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Vpiši dve števili: ");
        int a = sc.nextInt(), b = sc.nextInt();
        int min = Math.min(a, b), max = Math.max(a, b);
        for (int i = max - 1; i > min; i--) {
            System.out.println(i);
        }
    }
}`,
  checks: [
    { l: "Določi min/max", re: "Math\\.min|Math\\.max|min\\s*=|max\\s*=" },
    { l: "Zanka šteje navzdol", re: "i--|i\\s*-=" },
    { l: "Uporabi zanko", re: "\\b(for|while)\\s*\\(" }
  ],
  hints: ["for (int i = max - 1; i > min; i--) — opazuj meje, da ne vključiš robov."]
},
{
  id: 1009, num: "9", section: "z1", title: "Štetje do ničle", fname: "Zanka9.java",
  desc: "Vnašaj števila, dokler ne vpišemo 0. Izpiši, koliko števil brez ničle smo vnesli. Primer: 12, -1, 2, 3, 33, 4, 0 → Vstavili smo 6 števil.",
  theory: "Klasičen vzorec 'štej do signalne vrednosti': do-while ali while z pogojem x != 0. Števec povečaj, ko je vneseno število različno od 0. Signalno število 0 preneša zanko.",
  starter: zstarter("9"),
  solution: `import java.util.Scanner;

class Zanka9 {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int st = 0, x;
        do {
            System.out.print("Vpiši število (0 = konec): ");
            x = sc.nextInt();
            if (x != 0) st++;
        } while (x != 0);
        System.out.println("Vstavili smo " + st + " števil brez ničle.");
    }
}`,
  checks: [
    { l: "Uporabi do-while ali while", re: "\\b(do|while)\\b[\\s\\S]*\\bwhile\\s*\\(|\\bwhile\\s*\\(" },
    { l: "Pogoj za konec (0)", re: "!=\\s*0|==\\s*0" },
    { l: "Števec", re: "st\\s*(\\+\\+|\\+=\\s*1)|\\w+\\s*\\+\\+|\\w+\\s*\\+=" }
  ],
  hints: ["do { ... } while (x != 0); — telo se izvede vsaj enkrat, kar je tu prav."]
},
{
  id: 1010, num: "10", section: "z1", title: "Štej večja od 33", fname: "Zanka10.java",
  desc: "Štej vnosa številk, dokler ne vnesemo 0. Izpiši, koliko od vnesenih števil je bilo večjih od 33. Primer: 122, 45, 13, 33, 102, 0 → Od 5 prebranih števil je bilo večjih od 33: 3.",
  theory: "Podobno kot pri štetju do ničle, a štej samo, ko je x > 33. Opcionalno štej skupaj število vnosov (za izpis 'od 5 prebranih').",
  starter: zstarter("10"),
  solution: `import java.util.Scanner;

class Zanka10 {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int vecjih = 0, skupaj = 0, x;
        do {
            System.out.print("Vpiši število (0 = konec): ");
            x = sc.nextInt();
            if (x != 0) {
                skupaj++;
                if (x > 33) vecjih++;
            }
        } while (x != 0);
        System.out.println("Od " + skupaj + " prebranih števil je bilo večjih od 33: " + vecjih + ".");
    }
}`,
  checks: [
    { l: "Zanka do 0", re: "!=\\s*0|==\\s*0" },
    { l: "Pogoj > 33", re: ">\\s*33|33\\s*<" },
    { l: "Štetje obeh števil", re: "\\+\\+|\\+=" }
  ],
  hints: ["dva števca: skupaj (vsi vnosi razen 0) in vecjih (x > 33)."]
},
{
  id: 1011, num: "11", section: "z1", title: "Vsota, največje in jego mesto", fname: "Zanka11.java",
  desc: "Štej vnosa števil, dokler ne vnesemo 0. Izpiši: vsoto vnesenih števil, največje število in številko vnosa (po vrsti), ki je bilo največje.",
  theory: "Tri števce v zanki: vsota (+=), največja vrednost (if x > max → max = x) in mesto največjega (shrani i, ko posnameš nov max). Mesto lahko šteješ z lastnim števcem ali z i zanke.",
  starter: zstarter("11"),
  solution: `import java.util.Scanner;

class Zanka11 {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int vsota = 0, max = Integer.MIN_VALUE, maxMesto = 0, st = 0, x;
        do {
            System.out.print("Vpiši število (0 = konec): ");
            x = sc.nextInt();
            if (x != 0) {
                st++;
                vsota += x;
                if (x > max) { max = x; maxMesto = st; }
            }
        } while (x != 0);
        System.out.println("Vsota: " + vsota + ", največje: " + max + ", bilo je " + maxMesto + ". po vrsti.");
    }
}`,
  checks: [
    { l: "Zanka do 0", re: "!=\\s*0|==\\s*0" },
    { l: "Vsota", re: "\\+=|vsota\\s*=" },
    { l: "Največja vrednost", re: "max|Max" },
    { l: "Mesto največjega", re: "mesto|po vrsti|Mesto" }
  ],
  hints: ["max začni z Integer.MIN_VALUE (ali prvim vnosenim številom), da prvi vnos vedno posname 'največjega'."]
},
{
  id: 1012, num: "12", section: "z1", title: "Deset števil: pozitivna, liha, vsoti", fname: "Zanka12.java",
  desc: "Preberi 10 celih števil (lahko negativna). Izpiši: KOLIKO jih je pozitivnih, KOLIKO lihih, vsoto vseh števil in vsoto sodih števil.",
  theory: "for zanka 10-krat; štiri števce: pozitivna (x > 0), liha (x % 2 != 0 — pri negativnih lihih je ostanek -1, zato primerjaj != 0, ne == 1!), vsota vseh, vsota sodih (x % 2 == 0).",
  starter: zstarter("12"),
  solution: `import java.util.Scanner;

class Zanka12 {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int pozitivna = 0, liha = 0, vsota = 0, vsotaSodih = 0;
        for (int i = 1; i <= 10; i++) {
            System.out.print("Vpiši število " + i + ": ");
            int x = sc.nextInt();
            if (x > 0) pozitivna++;
            if (x % 2 != 0) liha++;
            vsota += x;
            if (x % 2 == 0) vsotaSodih += x;
        }
        System.out.println("Pozitivnih: " + pozitivna + ", lihih: " + liha);
        System.out.println("Vsota vseh: " + vsota + ", vsota sodih: " + vsotaSodih);
    }
}`,
  checks: [
    { l: "Zanka 10-krat", re: "for\\s*\\(|while\\s*\\(" },
    { l: "Šteje pozitivna", re: ">\\s*0" },
    { l: "Prepozna liho", re: "%\\s*2" },
    { l: "Štiri rezultati", re: "pozitivn|liha|vsota|sod" }
  ],
  hints: ["Pri negativnih številih je x % 2 = -1 (ne 1!), zato za lihost uporabljaj x % 2 != 0."]
},
{
  id: 1013, num: "13", section: "z1", title: "Deljiva s 2 IN 7 (&&)", fname: "Zanka13.java",
  desc: "Izpiši vsa števila med 10 in 100, ki so deljiva s 2 IN s 7. Uporabi operator && (ali ||).",
  theory: "for zanka 10..100; pogoj: if (i % 2 == 0 && i % 7 == 0). Deljiva simultano s 2 in 7 pomeni deljivo s 14 — a naloga vaji operator &&, zato uporabi oba pogoja.",
  starter: zstarter("13"),
  solution: `import java.util.Scanner;

class Zanka13 {
    public static void main(String[] args) {
        for (int i = 10; i <= 100; i++) {
            if (i % 2 == 0 && i % 7 == 0) {
                System.out.println(i);
            }
        }
    }
}`,
  checks: [
    { l: "Uporabi &&", re: "&&" },
    { l: "Modula s 2 in 7", re: "%\\s*2[\\s\\S]*%\\s*7|%\\s*7[\\s\\S]*%\\s*2" },
    { l: "Območje 10–100", re: "10[\\s\\S]*100|100[\\s\\S]*10" }
  ],
  hints: ["i % 2 == 0 && i % 7 == 0 — oba pogoja morata držati hkrati."]
},
{
  id: 1014, num: "14", section: "z1", title: "Deljiva s 3 ALI 7 (brez && in ||)", fname: "Zanka14.java",
  desc: "Izpiši vsa števila med 1 in 50, ki so deljiva s 3 ALI s 7 — BREZ uporabe operatorjev && ali ||. (Reši z gnezdenimi if-stavki ali ločenima if-oma.)",
  theory: "Brez logičnih operatorjev: usej dva ločena if (ali gnezden if/else if). Pozor: število 21 je deljivo s 3 IN s 7 — pri dveh ločenih ifih se izpiše dvakrat, pri if/else if enkrat. Preveri, kaj zahteva naloga (ena vrstica na število → if/else if).",
  starter: zstarter("14"),
  solution: `import java.util.Scanner;

class Zanka14 {
    public static void main(String[] args) {
        for (int i = 1; i <= 50; i++) {
            if (i % 3 == 0) {
                System.out.println(i);
            } else if (i % 7 == 0) {
                System.out.println(i);
            }
        }
    }
}`,
  checks: [
    { l: "Brez && in ||", re: "^(?![\\s\\S]*&&)(?![\\s\\S]*\\|\\|)[\\s\\S]*$" },
    { l: "Modula s 3 in 7", re: "%\\s*3[\\s\\S]*%\\s*7|%\\s*7[\\s\\S]*%\\s*3" },
    { l: "Območje 1–50", re: "50|1\\s*;" }
  ],
  hints: ["if (i % 3 == 0) { ... } else if (i % 7 == 0) { ... } — sicer bi 21 izpisal dvakrat."]
},

// ================= Z2: ASCII IN NAKLUČNA ŠTEVILA =================
{
  id: 1015, num: "15", section: "z2", title: "ASCII tabela", fname: "Zanka15.java",
  desc: "Izpiši vse znake in njihove zaporedne številke v ASCII tabeli. Izpis naj bo v obliki: zaporedna številka presledek znak. Prvih 31 znakov je neizpisljivih — katere to so?",
  theory: "for (int i = 32; i < 127; i++) System.out.println(i + \" \" + (char) i); — cast (char) i pretvori koodno število v znak. Neizpisljivi znaki so 0–31 (kontrolni znaki: new line, tab, return ...). Za celotno tabelo uporabi 0..127, a bo konzola nekatere 'pojedla'.",
  starter: zstarter("15"),
  solution: `import java.util.Scanner;

class Zanka15 {
    public static void main(String[] args) {
        for (int i = 32; i < 127; i++) {
            System.out.println(i + " " + (char) i);
        }
    }
}`,
  checks: [
    { l: "Zanka for", re: "\\bfor\\s*\\(" },
    { l: "Cast (char)", re: "\\(char\\)" },
    { l: "ASCII območje", re: "32|65|90|97|122|127" }
  ],
  hints: ["(char) i — cast iz int v char razkrije znak; obratno (int) znak da koodno število."]
},
{
  id: 1016, num: "16", section: "z2", title: "Velike in male črke", fname: "Zanka16.java",
  desc: "Izpiši vse velike črke [65, 90] in vse male črke [97, 122] na zaslon.",
  theory: "Dve for zanki: ena za 65..90 (A–Z), druga za 97..122 (a–z). Vsak i pretvori v znak z (char) i. Med skupinama izpiši ločilo (npr. tri črtice).",
  starter: zstarter("16"),
  solution: `import java.util.Scanner;

class Zanka16 {
    public static void main(String[] args) {
        for (int i = 65; i <= 90; i++) System.out.println(i + " " + (char) i);
        System.out.println("---");
        for (int i = 97; i <= 122; i++) System.out.println(i + " " + (char) i);
    }
}`,
  checks: [
    { l: "Dva obsega (65-90, 97-122)", re: "65[\\s\\S]*90[\\s\\S]*97[\\s\\S]*122|97[\\s\\S]*122[\\s\\S]*65" },
    { l: "Cast (char)", re: "\\(char\\)" },
    { l: "Uporabi zanki", re: "\\bfor\\s*\\(" }
  ],
  hints: ["Med veliko in malo črko je v ASCII 6 'presledkov' (91–96: [ \ ] ^ _ `)."]
},
{
  id: 1017, num: "17", section: "z2", title: "20 naključnih [0,200] + sod/liho", fname: "Zanka17.java",
  desc: "Z generatorjem naključnih števil generiraj 20 vrednosti iz [0, 200] in jih izpiši. Zraven vsake izpiši, ali je število sodo ali liho. Uporabi zanko FOR.",
  theory: "for (int i = 0; i < 20; i++) { int x = (int)(Math.random() * 201); ... } — Math.random() da [0,1); * 201 da [0,201); (int) odreže → 0..200. Sodost: x % 2 == 0 (ali ternarni operator).",
  starter: zstarter("17"),
  solution: `import java.util.Scanner;

class Zanka17 {
    public static void main(String[] args) {
        for (int i = 1; i <= 20; i++) {
            int x = (int)(Math.random() * 201);
            if (x % 2 == 0) System.out.println(x + " sodo");
            else System.out.println(x + " liho");
        }
    }
}`,
  checks: [
    { l: "Math.random()", re: "Math\\.random" },
    { l: "20 ponovitev", re: "for\\s*\\(|while\\s*\\(" },
    { l: "Sod/liho", re: "%\\s*2" }
  ],
  hints: ["(int)(Math.random() * 201) — pomnoži z (max+1), da vključiš zgornjo mejo."]
},
{
  id: 1018, num: "18", section: "z2", title: "30 naključnih [13,65]: vsota, povprečje, max, min", fname: "Zanka18.java",
  desc: "Generiraj 30 naključnih števil iz [13, 65] in jih izpiši v ISTI VRSTICI. Seštej jih, izračunaj povprečje in ugotovi največjo ter najmanjšo vrednost.",
  theory: "for zanka 30-krat; (int)(Math.random() * 53) + 13 da [13, 65]. Izpisuj z print() (ista vrstica). Vsota, max (if x > max), min (if x < min), povprečje = vsota / 30.0 (double!).",
  starter: zstarter("18"),
  solution: `import java.util.Scanner;

class Zanka18 {
    public static void main(String[] args) {
        int vsota = 0, max = Integer.MIN_VALUE, min = Integer.MAX_VALUE;
        for (int i = 1; i <= 30; i++) {
            int x = (int)(Math.random() * 53) + 13;
            System.out.print(x + " ");
            vsota += x;
            if (x > max) max = x;
            if (x < min) min = x;
        }
        System.out.println();
        System.out.println("Vsota: " + vsota + ", povprečje: " + (vsota / 30.0) + ", max: " + max + ", min: " + min);
    }
}`,
  checks: [
    { l: "Math.random()", re: "Math\\.random" },
    { l: "30 ponovitev", re: "30" },
    { l: "Vsota/povprečje/max/min", re: "vsota|max|min|povpre" }
  ],
  hints: ["Povprečje = vsota / 30.0 — sicer dobiš celoštevilsko deljenje!"]
},
{
  id: 1019, num: "19", section: "z2", title: "30 naključnih ASCII znakov: štej črke", fname: "Zanka19.java",
  desc: "Z generatorjem naključnih števil generiraj 30 znakov iz ASCII tabele. Na koncu izpiši, koliko je bilo velikih in koliko malih črk. Uporabi zanko FOR.",
  theory: "Nakjučen znak: izberi naključno med 65..90 (velike) ali 97..122 (male): npr. int kod = (Math.random() < 0.5) ? 65 + (int)(Math.random() * 26) : 97 + (int)(Math.random() * 26); Števec za velike/male z if.",
  starter: zstarter("19"),
  solution: `import java.util.Scanner;

class Zanka19 {
    public static void main(String[] args) {
        int velike = 0, male = 0;
        for (int i = 1; i <= 30; i++) {
            int kod = (Math.random() < 0.5) ? 65 + (int)(Math.random() * 26) : 97 + (int)(Math.random() * 26);
            System.out.print((char) kod + " ");
            if (kod >= 65 && kod <= 90) velike++;
            if (kod >= 97 && kod <= 122) male++;
        }
        System.out.println();
        System.out.println("Velikih črk: " + velike + ", malih črk: " + male);
    }
}`,
  checks: [
    { l: "Math.random()", re: "Math\\.random" },
    { l: "30 znakov", re: "30" },
    { l: "Štetje črk", re: "velike|male|Velike|Male" }
  ],
  hints: ["(char) kod pretvori kodo v znak; 65 + (int)(Math.random()*26) da [65,90]."]
},
{
  id: 1020, num: "20", section: "z2", title: "10 naključnih VELIKIH črk (do-while)", fname: "Zanka20.java",
  desc: "Generiraj 10 naključnih VELIKIH črk iz območja ASCII tabele [65, 90]. Uporabi zanko DO..WHILE.",
  theory: "do { ... } while (...); — štej, dokler ni 10 črk. Vsaka črka: (char)(65 + (int)(Math.random() * 26)). Lahko also z zunanjim števcem.",
  starter: zstarter("20"),
  solution: `import java.util.Scanner;

class Zanka20 {
    public static void main(String[] args) {
        int i = 0;
        do {
            System.out.print((char)(65 + (int)(Math.random() * 26)) + " ");
            i++;
        } while (i < 10);
    }
}`,
  checks: [
    { l: "do-while", re: "\\bdo\\b[\\s\\S]*\\bwhile\\s*\\(" },
    { l: "Math.random()", re: "Math\\.random" },
    { l: "65/26 ali 90 meja", re: "65|26|90" }
  ],
  hints: ["65 + (int)(Math.random() * 26) — 26 možnih velikih črk (A..Z)."]
},
{
  id: 1021, num: "21", section: "z2", title: "15 naključnih črk (obe vrsti)", fname: "Zanka21.java",
  desc: "Generiraj 15 naključnih črk — program naj deluje tako za male črke [97,122] kot za velike [65,90].",
  theory: "Za vsako črko naključno izberi vrsto (Math.random() < 0.5) in nato ustrezen obseg. Ali pa enotno: 65 + (int)(Math.random()*26) za velike, 97 + ... za male.",
  starter: zstarter("21"),
  solution: `import java.util.Scanner;

class Zanka21 {
    public static void main(String[] args) {
        for (int i = 1; i <= 15; i++) {
            int kod = (Math.random() < 0.5) ? 65 + (int)(Math.random() * 26) : 97 + (int)(Math.random() * 26);
            System.out.print((char) kod + " ");
        }
    }
}`,
  checks: [
    { l: "Math.random()", re: "Math\\.random" },
    { l: "15 črk", re: "15" },
    { l: "Oba obsega (65/97)", re: "65[\\s\\S]*97|97[\\s\\S]*65" }
  ],
  hints: ["Ternarni operator (pogoj) ? : je kratka oblika if/else v eni vrstici."]
},
{
  id: 1022, num: "22", section: "z2", title: "10 števil: deljiva z 2, 5, 7 ali 4", fname: "Zanka22.java",
  desc: "Preberi 10 celih števil. Med izvajanjem izpiši tista, ki so deljiva z 2, 5 in 7, ali pa s 4.",
  theory: "Za vsako vnoseno število preveri deljivost: if (x % 2 == 0 || x % 5 == 0 || x % 7 == 0 || x % 4 == 0). Opaz: število, deljivo s 4, je vedno tudi deljivo z 2 — a naloga vaji vejanje pogojev.",
  starter: zstarter("22"),
  solution: `import java.util.Scanner;

class Zanka22 {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        for (int i = 1; i <= 10; i++) {
            System.out.print("Vpiši število " + i + ": ");
            int x = sc.nextInt();
            if (x % 2 == 0 || x % 5 == 0 || x % 7 == 0 || x % 4 == 0) {
                System.out.println(x + " je deljivo z 2, 5, 7 ali 4");
            }
        }
    }
}`,
  checks: [
    { l: "10 vnosov", re: "for\\s*\\(|while\\s*\\(" },
    { l: "Moduli 2, 5, 7", re: "%\\s*2[\\s\\S]*%\\s*5[\\s\\S]*%\\s*7|%\\s*7[\\s\\S]*%\\s*5[\\s\\S]*%\\s*2" },
    { l: "Operator || ali vejanje", re: "\\|\\||&&" }
  ],
  hints: ["x % 4 == 0 je podmnožica x % 2 == 0 — a vseeno preveri vse štiri pogoje, kot zahteva naloga."]
},
{
  id: 1023, num: "23", section: "z2", title: "10 realnih števil: vsota in povprečje", fname: "Zanka23.java",
  desc: "Preberi 10 REALNIH števil in izpiši vsoto ter povprečje.",
  theory: "for 10-krat; sc.nextDouble(); vsota += x; povprečje = vsota / 10 (ali 10.0 — pri double je deljenje že decimalno).",
  starter: zstarter("23"),
  solution: `import java.util.Scanner;

class Zanka23 {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        double vsota = 0;
        for (int i = 1; i <= 10; i++) {
            System.out.print("Vpiši realno število " + i + ": ");
            vsota += sc.nextDouble();
        }
        System.out.println("Vsota: " + vsota + ", povprečje: " + (vsota / 10));
    }
}`,
  checks: [
    { l: "10 vnosov", re: "for\\s*\\(|while\\s*\\(" },
    { l: "nextDouble", re: "nextDouble" },
    { l: "Vsota in povprečje", re: "vsota|povpre" }
  ],
  hints: ["Če je vsota double, je vsota / 10 že decimalno deljenje."]
},
{
  id: 1029, num: "29", section: "z2", title: "Generator gesel (3 različici)", fname: "Zanka29.java",
  desc: "Generiraj gesla z lepljenjem naključnih znakov:\n\na. geslo (dolžine 6) iz malih črk in številk (npr. sd1w45)\nb. geslo (dolžine 10) iz malih, velikih črk in številk (npr. As1Q15b32f)\nc. geslo (dolžine 12) iz malih, velikih črk, številk in znakov [33, 47]",
  theory: "Napiši 'niz znakov' (npr. String znaki = \"abcdefghijklmnopqrstuvwxyz0123456789\"), nato v zanki lepi: geslo += znaki.charAt((int)(Math.random() * znaki.length())). Za različico c dodaj znake [33,47]: (char)(33 + (int)(Math.random() * 15)).",
  starter: zstarter("29"),
  solution: `import java.util.Scanner;

class Zanka29 {
    public static void main(String[] args) {
        String mala = "abcdefghijklmnopqrstuvwxyz0123456789";
        String combined = mala + mala.toUpperCase();
        String znaki33 = "";
        for (int i = 33; i <= 47; i++) znaki33 += (char) i;
        String vse = combined + znaki33;

        String gesloA = "", gesloB = "", gesloC = "";
        for (int i = 0; i < 6; i++) gesloA += mala.charAt((int)(Math.random() * mala.length()));
        for (int i = 0; i < 10; i++) gesloB += combined.charAt((int)(Math.random() * combined.length()));
        for (int i = 0; i < 12; i++) gesloC += vse.charAt((int)(Math.random() * vse.length()));

        System.out.println("a) " + gesloA);
        System.out.println("b) " + gesloB);
        System.out.println("c) " + gesloC);
    }
}`,
  checks: [
    { l: "String geslo z lepljenjem", re: "geslo\\w*\\s*(\\+\\=|\\=)|String\\s+geslo" },
    { l: "charAt + Math.random()", re: "charAt[\\s\\S]*Math\\.random|Math\\.random[\\s\\S]*charAt" },
    { l: "Tri dolžine (6, 10, 12)", re: "6[\\s\\S]*10[\\s\\S]*12|12[\\s\\S]*10[\\s\\S]*6" }
  ],
  hints: ["geslo += niz.charAt((int)(Math.random() * niz.length())); — lepljenje z += v zanki."]
},

// ================= Z3: ŠTEVKE, OBATI IN PRETVORBE =================
{
  id: 1024, num: "24", section: "z3", title: "Največja, najmanjša in vsota števk", fname: "Zanka24.java",
  desc: "Napiši EN program, ki prebere število in:\n\na. izpiše največjo števko (npr. 182736 → 8)\nb. izpiše najmanjšo števko (→ 1)\nc. izpiše vsoto vseh števk (→ 27)",
  theory: "Števke loči z ciklom: while (n > 0) { int d = n % 10; ... n /= 10; } — vsaka števka je ostanek pri deljenju z 10. Največjo/manjšo števko dobiš z if (ali Math.max/min), vsoto z vsota += d. Za negativna števila uporabi Math.abs.",
  starter: zstarter("24"),
  solution: `import java.util.Scanner;

class Zanka24 {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Vpiši število: ");
        int n = Math.abs(sc.nextInt());
        int max = 0, min = 9, vsota = 0;
        if (n == 0) { System.out.println("Števka: 0"); return; }
        while (n > 0) {
            int d = n % 10;
            if (d > max) max = d;
            if (d < min) min = d;
            vsota += d;
            n /= 10;
        }
        System.out.println("Največja števka: " + max);
        System.out.println("Najmanjša števka: " + min);
        System.out.println("Vsota števk: " + vsota);
    }
}`,
  checks: [
    { l: "Lomi števke (% 10 in / 10)", re: "%\\s*10[\\s\\S]*[/=]{1,2}\\s*10|[/=]{1,2}\\s*10[\\s\\S]*%\\s*10" },
    { l: "while zanka", re: "\\bwhile\\s*\\(" },
    { l: "Tri rezultati", re: "max|min|vsota|največja|najmanjša|Vsota" }
  ],
  hints: ["n /= 10 odstrani zadnjo števko; n % 10 jo prebere. max začni z 0, min z 9."]
},
{
  id: 1025, num: "25", section: "z3", title: "Obrat števila (mod, div, String)", fname: "Zanka25.java",
  desc: "Pretvori prebrano naravno število v število z zamenjanim vrstnim redom števk in ga izpiši (npr. 12345 → 54321). Uporabi mod in div, posamezne števke shrani v spremenljivko tipa String (lepljenje obrata z DESNE).",
  theory: " while (n > 0) { obrat += n % 10; n /= 10; } — z DESNIM lepljenjem (obrat += števka) nastane obrat, ker zadnjo števko zalepiš prvo. Pozor: če ima izvorno število notanj 0 (npr. 1000), obrat 0001 = 1 — Java ga kot int shrani kot 1.",
  starter: zstarter("25"),
  solution: `import java.util.Scanner;

class Zanka25 {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Vpiši število: ");
        int n = sc.nextInt();
        String obrat = "";
        int izvirnik = n;
        while (n > 0) {
            obrat += n % 10;
            n /= 10;
        }
        System.out.println("Obrat števila " + izvirnik + " je " + Integer.parseInt(obrat) + ".");
    }
}`,
  checks: [
    { l: "Uporabi % in /", re: "%\\s*10|[/=]{1,2}\\s*10" },
    { l: "String lepljenje", re: "obrat\\s*(\\+\\=|\\=)|String\\s+obrat" },
    { l: "while zanka", re: "\\bwhile\\s*\\(" }
  ],
  hints: ["obrat += n % 10 — desno lepljenje; obrat = (n%10) + obrat bi bilo levo lepljenje (obrat bi bil pravilen brez Integer.parseInt!)."]
},
{
  id: 1026, num: "26", section: "z3", title: "Desetiško → binarno (while)", fname: "Zanka26.java",
  desc: "Preberi desetiško vrednost in jo izpiši v obliki binarnega števila (uporabi while). Namig: ostanke pri deljenju z 2 shranjuj v spremenljivko tipa String (lepljenje z LEVE).",
  theory: "while (n > 0) { bin = (n % 2) + bin; n /= 2; } — LEVO lepljenje (nova števka PRED obstoječo) obrne vrstni red ostankov — zadnja vnesena števka postane najmanj pomembna. Robno: n = 0 → posebej izpiši '0'.",
  starter: zstarter("26"),
  solution: `import java.util.Scanner;

class Zanka26 {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Vpiši desetiško število: ");
        int n = sc.nextInt();
        String bin = "";
        int izvirnik = n;
        if (n == 0) bin = "0";
        while (n > 0) {
            bin = (n % 2) + bin;
            n /= 2;
        }
        System.out.println(izvirnik + " = " + bin + " (binarno)");
    }
}`,
  checks: [
    { l: "while zanka", re: "\\bwhile\\s*\\(" },
    { l: "Modulo z 2", re: "%\\s*2" },
    { l: "Levo lepljenje", re: "=\\s*\\(\\s*n\\s*%\\s*2\\s*\\)\\s*\\+\\s*bin|bin\\s*=\\s*.*\\+\\s*bin" }
  ],
  hints: ["bin = (n % 2) + bin — nova števka PRED obstoječo. Integer.toBinaryString(n) je vgrajena bližnjica, a naloga vaji while."]
},
{
  id: 1042, num: "26a", section: "z3", title: "Desetiško → heksadecimalno", fname: "Zanka26a.java",
  desc: "Preberi desetiško vrednost in jo izpiše v obliki šestnajstiškega števila (uporabi while). Namig: ostanke pri deljenju s 16 shranjuj v String (lepljenje z LEVE); če je ostanek 10, prilepi A, 11 → B, ...",
  theory: "Podobno kot binarno, a z 16: while (n > 0) { int r = n % 16; String hex = (r < 10) ? \"\" + r : \"\" + (char)('A' + r - 10); hex = hex + hex; n /= 16; } — črko dobiš z (char)('A' + r - 10).",
  starter: zstarter("26a"),
  solution: `import java.util.Scanner;

class Zanka26a {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Vpiši desetiško število: ");
        int n = sc.nextInt();
        String hex = "";
        int izvirnik = n;
        if (n == 0) hex = "0";
        while (n > 0) {
            int r = n % 16;
            String rStr = (r < 10) ? String.valueOf(r) : String.valueOf((char)('A' + r - 10));
            hex = rStr + hex;
            n /= 16;
        }
        System.out.println(izvirnik + " = " + hex + " (šestnajstiško)");
    }
}`,
  checks: [
    { l: "while zanka", re: "\\bwhile\\s*\\(" },
    { l: "Modulo s 16", re: "%\\s*16" },
    { l: "Črke A–F", re: "'A'|\"A\"|65|A'" }
  ],
  hints: ["(char)('A' + r - 10) — 'A' je 65; r=10 → 65 → 'A'. Integer.toHexString(n) je vgrajena bližnjica."]
},
{
  id: 1027, num: "27", section: "z3", title: "Binarno → desetiško", fname: "Zanka27.java",
  desc: "Preberi binarno predstavljeno število (tip integer) in ga pretvori v desetiško ter izpiši. Npr. vpis 1011 → 11.",
  theory: "Preberi kot String (ali int — a potem izgubiš vodilne ničle!). Štej od levi: vrednost = vrednost * 2 + (bin.charAt(i) - '0'). ali enostavno: Integer.parseInt(bin, 2).",
  starter: zstarter("27"),
  solution: `import java.util.Scanner;

class Zanka27 {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Vpiši binarno število: ");
        String bin = sc.next();
        int vrednost = 0;
        for (int i = 0; i < bin.length(); i++) {
            vrednost = vrednost * 2 + (bin.charAt(i) - '0');
        }
        System.out.println(bin + " (binarno) = " + vrednost + " (desetiško)");
    }
}`,
  checks: [
    { l: "Uporabi niz/binarno verigo", re: "bin|Binarno|binarno" },
    { l: "Pretvorba (* 2 + števka ali parseInt)", re: "\\*\\s*2\\s*\\+|parseInt|valueOf" },
    { l: "Zanka ali vgrajena metoda", re: "\\b(for|while)\\s*\\(|parseInt" }
  ],
  hints: ["bin.charAt(i) - '0' pretvori znak '0'/'1' v število 0/1 (ASCII razlika)."]
},
{
  id: 1028, num: "28", section: "z3", title: "20 števil, zamik v desno (zanka v zanki)", fname: "Zanka28.java",
  desc: "Izpiši prvih 20 naravnih števil. Vsako število naj bo v svoji vrstici in glede na prejšnje zamaknjeno za eno mesto v desno. (zanka v zanki: for)",
  theory: "Zunanja zanka: števci 1..20. Notranja zanka: izpiše presledke (zamik) — npr. (i-1) presledkov pred številko. Izsled: stopničast zamik.",
  starter: zstarter("28"),
  solution: `import java.util.Scanner;

class Zanka28 {
    public static void main(String[] args) {
        for (int i = 1; i <= 20; i++) {
            for (int j = 1; j < i; j++) {
                System.out.print(" ");
            }
            System.out.println(i);
        }
    }
}`,
  checks: [
    { l: "Zanka v zanki (dva for)", re: "for\\s*\\([\\s\\S]*for\\s*\\(" },
    { l: "20 števil", re: "20" },
    { l: "Zamak (presledki)", re: "print\\(\\s*\"\\s+\"\\s*\\)|print\\(\\s*'\\s+'\\s*\\)" }
  ],
  hints: ["Notranja zanka tiska presledke: for (int j = 0; j < i - 1; j++) System.out.print(\" \");"]
},
{
  id: 1033, num: "33", section: "z3", title: "5-mestno število: obrat, vsota, binarno, +12 %", fname: "Zanka33.java",
  desc: "Preberi 5-mestno število. Če ni 5-mestno (> 9999 in < 100000), javi napako. Sicer: obrni število, izračunaj vsoto prvotnega in obrnjenega, obrnjeno število pretvori v binarno, prvotno pa povečaj za 12 %. Uporabi Integer.parseInt().",
  theory: "Preberi kot String → Integer.parseInt(s) (naloga zahteva). Preverjanje: n > 9999 && n < 100000 (tj. 10000..99999). Obrat s while zanko (% 10, / 10). Binarno: Integer.toBinaryString(obrat) ali lastna zanka. +12 %: n * 1.12 (double).",
  starter: zstarter("33"),
  solution: `import java.util.Scanner;

class Zanka33 {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Vpiši 5-mestno število: ");
        int n = Integer.parseInt(sc.next());
        if (n <= 9999 || n >= 100000) {
            System.out.println("Napaka: število ni 5-mestno!");
            return;
        }
        int obrat = 0, m = n;
        while (m > 0) { obrat = obrat * 10 + m % 10; m /= 10; }
        System.out.println("Obrat: " + obrat + ", vsota: " + (n + obrat));
        System.out.println("Binarno (obrat): " + Integer.toBinaryString(obrat));
        System.out.println("Prvotno + 12 %: " + (n * 1.12));
    }
}`,
  checks: [
    { l: "Integer.parseInt", re: "Integer\\.parseInt" },
    { l: "Preverjanje 5-mestnosti", re: "9999|100000|10000|99999" },
    { l: "Obrat (while zanka)", re: "\\bwhile\\s*\\(" },
    { l: "Binarna pretvorba", re: "toBinaryString|%\\s*2|binarno" },
    { l: "+12 %", re: "1\\.12|\\*\\s*12|12\\s*%|0\\.12" }
  ],
  hints: ["if (n <= 9999 || n >= 100000) → napaka. Sicer 10000..99999."]
},

// ================= Z4: NIZI, VZORCI IN IGRE =================
{
  id: 1030, num: "30", section: "z4", title: "Trikotnik z zvezdicami (do-while)", fname: "Zanka30.java",
  desc: "Izpiši trikotnik z N vrsticami (zanka v zanki: do-while):\n\n*\n* *\n* * *\n* * * *\n* * * * *",
  theory: "Zunanja do-while: vrstice 1..N. Notranja do-while (ali for): i zvezdic v i-ti vrstici. Vsaka vrstica konča z println(), sicer se vse nabere v isto vrstico.",
  starter: zstarter("30"),
  solution: `import java.util.Scanner;

class Zanka30 {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Vpiši N: ");
        int n = sc.nextInt();
        int i = 1;
        do {
            int j = 1;
            do {
                System.out.print("* ");
                j++;
            } while (j <= i);
            System.out.println();
            i++;
        } while (i <= n);
    }
}`,
  checks: [
    { l: "do-while", re: "\\bdo\\b[\\s\\S]*\\bwhile\\s*\\(" },
    { l: "zanka v zanki", re: "do\\s*\\{[\\s\\S]*do\\s*\\{|for\\s*\\([\\s\\S]*for\\s*\\(" },
    { l: "N vrstic", re: "n|N" }
  ],
  hints: ["V notranji do-while morata biti oba števca (i in j) — pazita, da j++ v notranji zanki ne 'poje' i-jeveovega pogoja."]
},
{
  id: 1031, num: "31", section: "z4", title: "Piramida z zvezdicami (while)", fname: "Zanka31.java",
  desc: "Izpiši N zvezdic kot v primeru (zanka v zanki: while) — piramida, kjer ima i-ta vrstica (2i-1) zvezdic in (n-i) zamikov.",
  theory: "for/while zanki: vrstica i = 1..n: najprej (n - i) presledkov (dva na zamik za vizijo), nato (2*i - 1) zvezdic. Dva while zanku notri ali ena zanka z iki pogojema.",
  starter: zstarter("31"),
  solution: `import java.util.Scanner;

class Zanka31 {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Vpiši N: ");
        int n = sc.nextInt();
        int i = 1;
        while (i <= n) {
            int s = 1;
            while (s <= n - i) { System.out.print("  "); s++; }
            int j = 1;
            while (j <= 2 * i - 1) { System.out.print("*"); j++; }
            System.out.println();
            i++;
        }
    }
}`,
  checks: [
    { l: "while zanka", re: "\\bwhile\\s*\\(" },
    { l: "zanka v zanki", re: "while\\s*\\([\\s\\S]*while\\s*\\(" },
    { l: "2*i-1 zvezdic", re: "2\\s*\\*\\s*i\\s*-\\s*1|i\\s*\\*\\s*2" }
  ],
  hints: ["Zamiki: (n - i) presledkov (dvojno, da piramida stoji pokončno, ker je znak ozek)."]
},
{
  id: 1032, num: "32", section: "z4", title: "Črka Z iz zvezdic (for)", fname: "Zanka32.java",
  desc: "Izriši črko Z z zvezdicami na podlagi vnosa števila (for zanka).",
  theory: "Črka Z = zgornja vodoravna črta, diagonalа od desno zgoraj navzdol levo, spodnja vodoravna črta. Za višino n: vrstica 0 in n-1 polne zvezdic; vrstice vmes: presledki + zvezdica na poziciji (n-1-i).",
  starter: zstarter("32"),
  solution: `import java.util.Scanner;

class Zanka32 {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Vpiši višino črke Z: ");
        int n = sc.nextInt();
        for (int i = 0; i < n; i++) {
            if (i == 0 || i == n - 1) {
                for (int j = 0; j < n; j++) System.out.print("*");
            } else {
                for (int j = 0; j < n; j++) {
                    if (j == n - 1 - i) System.out.print("*");
                    else System.out.print(" ");
                }
            }
            System.out.println();
        }
    }
}`,
  checks: [
    { l: "for zanka", re: "\\bfor\\s*\\(" },
    { l: "zanka v zanki", re: "for\\s*\\([\\s\\S]*for\\s*\\(" },
    { l: "diagonala (n-1-i ali podobno)", re: "n\\s*-\\s*1\\s*-\\s*i|i\\s*-\\s*1|n\\s*-" }
  ],
  hints: ["Zgornja in spodnja vrstica: polne zvezdic. Vmesna: zvezdica na poziciji, ki se pomika vlevo z vsako vrstico."]
},
{
  id: 1034, num: "34", section: "z4", title: "Palindrom (lepljenje + equals)", fname: "Zanka34.java",
  desc: "Preberi besedo in ugotovi, ali je palindrom. Uporabi lepljenje in ukaz equals.",
  theory: "Obrni besedo z zanko (od zadnjega do prvega znaka: obrat += beseda.charAt(i)) in primerjaj z obrat.equals(beseda). Palindrom = bere se enako naprej in nazaj (npr. ALJA, level).",
  starter: zstarter("34"),
  solution: `import java.util.Scanner;

class Zanka34 {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Vpiši besedo: ");
        String beseda = sc.next();
        String obrat = "";
        for (int i = beseda.length() - 1; i >= 0; i--) {
            obrat += beseda.charAt(i);
        }
        if (obrat.equals(beseda)) {
            System.out.println("Beseda " + beseda + " je PALINDROM.");
        } else {
            System.out.println("Beseda " + beseda + " NI palindrom.");
        }
    }
}`,
  checks: [
    { l: "Obrni besedo (lepljenje)", re: "obrat\\s*(\\+\\=|\\=)|charAt" },
    { l: "equals", re: "\\.equals\\s*\\(" },
    { l: "length()/zanka", re: "length\\s*\\(|for\\s*\\(|while\\s*\\(" }
  ],
  hints: ["for (int i = beseda.length() - 1; i >= 0; i--) — od zadnjega znaka naprej."]
},
{
  id: 1035, num: "35", section: "z4", title: "args[0]: lihi/sodi indeksi, compareTo, dolžina", fname: "Zanka35.java",
  desc: "Preberi besedo preko argumenta iz ukazne vrstice (args[0]). Znake na LIHIH indeksih shrani v niz1, preostale v niz2. Preveri: ali sta enaka? Kateri je abecedno pred drugim (compareTo)? Kateri je daljši (če enaka dolžina — izpiši skupno)? Kateri ima več b-jev?",
  theory: "args[0] — program zaženi kot: java Zanka35 Beseda. for po indeksih: if (i % 2 == 1) niz1 += charAt(i) else niz2 += ...; primerjaji: niz1.equals(niz2), niz1.compareTo(niz2) (< 0 → niz1 pred), niz1.length(), štetje 'b' z charAt + if.",
  starter: "public class Zanka35 {\n    public static void main(String[] args) {\n        if (args.length == 0) {\n            System.out.println(\"Zaženi: java Zanka35 Beseda\");\n            return;\n        }\n        String beseda = args[0];\n        // Tvoja koda tukaj\n\n    }\n}",
  solution: `public class Zanka35 {
    public static void main(String[] args) {
        if (args.length == 0) { System.out.println("Zaženi: java Zanka35 Beseda"); return; }
        String beseda = args[0];
        String niz1 = "", niz2 = "";
        for (int i = 0; i < beseda.length(); i++) {
            if (i % 2 == 1) niz1 += beseda.charAt(i);
            else niz2 += beseda.charAt(i);
        }
        System.out.println("niz1 (lihi indeksi): " + niz1);
        System.out.println("niz2 (sodi indeksi): " + niz2);
        System.out.println("Enaki? " + niz1.equals(niz2));
        int cmp = niz1.compareTo(niz2);
        System.out.println(cmp < 0 ? "niz1 je abecedno pred niz2" : (cmp > 0 ? "niz2 je abecedno pred niz1" : "niza je enaka"));
        if (niz1.length() != niz2.length()) {
            System.out.println(niz1.length() > niz2.length() ? "niz1 je daljši" : "niz2 je daljši");
        } else {
            System.out.println("Enako dolga — skupna dolžina: " + niz1.length());
        }
        int b1 = 0, b2 = 0;
        for (int i = 0; i < niz1.length(); i++) if (niz1.charAt(i) == 'b' || niz1.charAt(i) == 'B') b1++;
        for (int i = 0; i < niz2.length(); i++) if (niz2.charAt(i) == 'b' || niz2.charAt(i) == 'B') b2++;
        System.out.println("b-jev: niz1=" + b1 + ", niz2=" + b2);
    }
}`,
  checks: [
    { l: "args[0]", re: "args\\s*\\[\\s*0\\s*\\]" },
    { l: "lihi/sodi indeksi (i % 2)", re: "i\\s*%\\s*2" },
    { l: "compareTo ali equals", re: "compareTo|equals" },
    { l: "length()", re: "length\\s*\\(" }
  ],
  hints: ["Zaženi iz terminala: java Zanka35 Silvo — argument je beseda brez presledkov."]
},
{
  id: 1036, num: "36", section: "z4", title: "Sodo obrni, liho zvezdice, 0 = KONEC", fname: "Zanka36.java",
  desc: "Beri števila, dokler ne vnesemo 0. Če je število SODO, ga obrni in izpiši (14 → 41). Če je LIHO, izpiši prav toliko zvezdic (5 → *****). 0 → KONEC.",
  theory: "do-while zanka do x == 0. Sodo: obrni število (while zanka % 10, *10 +) ali kot String; izpiši. Liho: notranja zanka za x zvezdic. 0 → prenešaj in izpiši KONEC.",
  starter: zstarter("36"),
  solution: `import java.util.Scanner;

class Zanka36 {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int x;
        do {
            System.out.print("Vpiši število (0 = KONEC): ");
            x = sc.nextInt();
            if (x == 0) {
                System.out.println("KONEC");
            } else if (x % 2 == 0) {
                int obrat = 0, m = x;
                while (m > 0) { obrat = obrat * 10 + m % 10; m /= 10; }
                System.out.println(x + " → obrat: " + obrat);
            } else {
                for (int i = 0; i < x; i++) System.out.print("*");
                System.out.println(" (" + x + " zvezdic)");
            }
        } while (x != 0);
    }
}`,
  checks: [
    { l: "Zanka do 0", re: "!=\\s*0|==\\s*0" },
    { l: "sodo/liho ločitev", re: "%\\s*2" },
    { l: "KONEC", re: "KONEC" },
    { l: "Obrat ali zvezdice", re: "obrat|\\*|zvezdic" }
  ],
  hints: ["do { ... } while (x != 0); — signal 0 konča zanko šele po izpisu KONEC."]
},
{
  id: 1037, num: "37", section: "z4", title: "Delitelji in praštevilo", fname: "Zanka37.java",
  desc: "Izpiši vse delitelje vnosenega števila. Na koncu izpiši, ali je število PRAŠTEVILO (natanko dva delitelja: 1 in samo sebe).",
  theory: "for (int i = 1; i <= n; i++) if (n % i == 0) { izpiši; st++; } — praštevilo, če je st == 2. Za hitrejše: i * i <= n. Praštevila: 2, 3, 5, 7, 11, ...",
  starter: zstarter("37"),
  solution: `import java.util.Scanner;

class Zanka37 {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Vpiši število: ");
        int n = sc.nextInt();
        int delitelji = 0;
        for (int i = 1; i <= n; i++) {
            if (n % i == 0) {
                System.out.println(i);
                delitelji++;
            }
        }
        if (delitelji == 2) System.out.println(n + " je PRAŠTEVILO.");
        else System.out.println(n + " NI praštevilo (deliteljev: " + delitelji + ").");
    }
}`,
  checks: [
    { l: "for zanka", re: "\\bfor\\s*\\(" },
    { l: "Modulo za deljivost", re: "%\\s*\\w+|n\\s*%\\s*i" },
    { l: "PRAŠTEVILO", re: "PRAŠTEVILO|praštevilo| Praštevilo" }
  ],
  hints: ["1 in n sama sta vedno delitelja — praštevilo ima natanko ti dva."]
},
{
  id: 1038, num: "38", section: "z4", title: "Poštevanka 7: BUM 1–100", fname: "Zanka38.java",
  desc: "Poštevanka števila 7: igralci v krogu govorijo števila 1, 2, 3, ...; namesto vseh števil, deljivih s 7 ali vsebujočih števko 7, rečejo BUM. Izpiši zaporedje do 100: 1,2,3,4,5,6,BUM,8,...",
  theory: "for (int i = 1; i <= 100; i++): if (i % 7 == 0 || String.valueOf(i).contains(\"7\")) → BUM, else → število. separatorji: vejice. String.valueOf(i).contains(\"7\") preveri, ali število vsebuje števko 7.",
  starter: zstarter("38"),
  solution: `import java.util.Scanner;

class Zanka38 {
    public static void main(String[] args) {
        StringBuilder sb = new StringBuilder();
        for (int i = 1; i <= 100; i++) {
            if (i > 1) sb.append(",");
            if (i % 7 == 0 || String.valueOf(i).contains("7")) {
                sb.append("BUM");
            } else {
                sb.append(i);
            }
        }
        System.out.println(sb.toString());
    }
}`,
  checks: [
    { l: "for zanka do 100", re: "for\\s*\\([\\s\\S]*100" },
    { l: " BUM pogoj (% 7 ali contains 7)", re: "%\\s*7[\\s\\S]*contains\\s*\\(\"7\"\\)|contains\\s*\\(\"7\"\\)[\\s\\S]*%\\s*7" },
    { l: "BUM", re: "BUM" }
  ],
  hints: ["String.valueOf(i).contains(\"7\") — presteje, ali število (kot niz) vsebuje števko 7 (7, 17, 70 ...)."]
},
{
  id: 1039, num: "39", section: "z4", title: "Dva niza: indexOf, contains, palindrom, substring", fname: "Zanka39.java",
  desc: "Preberi dve besedi (niz1, niz2) in znak ch. Z indexOf preveri, ali je ch v prvem nizu; z contains, ali je v drugem. Preveri, ali je prvi niz palindrom. Drugi niz razpolovi na n1 in n2 z substring (npr. Jabolko → Jab + olko). Preveri, ali se n1 začne z J (startsWith) in ali se n2 konča z o (endsWith).",
  theory: "niz1.indexOf(ch) != -1 → najdeno; niz2.contains(String.valueOf(ch)); palindrom: obrni in equals; substring(0, length/2) in substring(length/2); startsWith(\"J\"), endsWith(\"o\").",
  starter: zstarter("39"),
  solution: `import java.util.Scanner;

class Zanka39 {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Vpiši niz1: ");
        String niz1 = sc.next();
        System.out.print("Vpiši niz2: ");
        String niz2 = sc.next();
        System.out.print("Vpiši znak: ");
        char ch = sc.next().charAt(0);

        System.out.println("indexOf: znak v niz1? " + (niz1.indexOf(ch) != -1));
        System.out.println("contains: znak v niz2? " + niz2.contains(String.valueOf(ch)));

        String obrat = "";
        for (int i = niz1.length() - 1; i >= 0; i--) obrat += niz1.charAt(i);
        System.out.println("niz1 je palindrom? " + obrat.equals(niz1));

        String n1 = niz2.substring(0, niz2.length() / 2);
        String n2 = niz2.substring(niz2.length() / 2);
        System.out.println("niz2 razpolovljen: " + n1 + " + " + n2);
        System.out.println("n1 se začne z J? " + n1.startsWith("J"));
        System.out.println("n2 se konča z o? " + n2.endsWith("o"));
    }
}`,
  checks: [
    { l: "indexOf", re: "indexOf" },
    { l: "contains", re: "contains" },
    { l: "substring", re: "substring" },
    { l: "startsWith/endsWith", re: "startsWith|endsWith" }
  ],
  hints: ["contains pričakuje NIZ (String), ne znaka — zato String.valueOf(ch). indexOf(vrne -1, če znaka ni)."]
},
{
  id: 1040, num: "40", section: "z4", title: "Stavk: b-ji, male črke, besede, znaki", fname: "Zanka40.java",
  desc: "V prebranem stavku (sc.nextLine()) preveri: koliko je b-jev, koliko malih črk, koliko besed (štej presledke) in koliko je vseh znakov.",
  theory: "String stavek = sc.nextLine(); for po znakih: if (c == 'b' || c == 'B') bji++; if (Character.isLowerCase(c)) male++; besede = število presledkov + 1 (ali stavek.split(\" \").length); vsi znaki = stavek.length().",
  starter: zstarter("40"),
  solution: `import java.util.Scanner;

class Zanka40 {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Vpiši stavek: ");
        String stavek = sc.nextLine();
        int bji = 0, male = 0, presledki = 0;
        for (int i = 0; i < stavek.length(); i++) {
            char c = stavek.charAt(i);
            if (c == 'b' || c == 'B') bji++;
            if (Character.isLowerCase(c)) male++;
            if (c == ' ') presledki++;
        }
        System.out.println("b-jev: " + bji);
        System.out.println("malih črk: " + male);
        System.out.println("besed: " + (presledki + 1));
        System.out.println("vseh znakov: " + stavek.length());
    }
}`,
  checks: [
    { l: "nextLine", re: "nextLine" },
    { l: "štetje črk", re: "charAt|length" },
    { l: "štiri rezultati", re: "b-jev|malih|besed|znakov" }
  ],
  hints: ["besede = presledki + 1; alternative: stavek.split(\" +\").length ali stavek.trim().split(\"\\\\s+\").length."]
},
{
  id: 1041, num: "41", section: "z4", title: "Vzorec 5 4 3 2 1 (dve zanki)", fname: "Zanka41.java",
  desc: "S pomočjo dveh zank in N=5 izriši vzorec:\n\n5 4 3 2 1\n5 4 3 2\n5 4 3\n5 4\n5",
  theory: "Zunanja zanka: vrstice i = 1..5. Notranja: od 5 navzdol do (6 - i): for (int j = 5; j >= 6 - i; j--) System.out.print(j + \" \"); — vsaka vrstica je krajša za eno število.",
  starter: zstarter("41"),
  solution: `import java.util.Scanner;

class Zanka41 {
    public static void main(String[] args) {
        int n = 5;
        for (int i = 1; i <= n; i++) {
            for (int j = n; j >= n - i + 1; j--) {
                System.out.print(j + " ");
            }
            System.out.println();
        }
    }
}`,
  checks: [
    { l: "dve zanki (for v for)", re: "for\\s*\\([\\s\\S]*for\\s*\\(" },
    { l: "N=5", re: "5" },
    { l: "padajoča števila (j-- ali >=)", re: "j--|j\\s*-=" }
  ],
  hints: ["Notranja meja: j >= n - i + 1 — i-ta vrstica ima n-i+1 števil, a vedno začne pri 5."]
},

// ============================================================
//  ZANKE: dodaj v TASKS in SECTIONS (skupaj z UVOD sektorji)
// ============================================================
];

ZANKE_TASKS.forEach(t => TASKS.push(t));
ZANKE_SECTIONS.forEach(s => SECTIONS.push(s));