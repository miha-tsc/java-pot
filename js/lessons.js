// ============================================================
//  UČNE URE (teorija ukazov in snovi) + VAJA POSAMEZNIH UKAZOV
// ============================================================

const BS = String.fromCharCode(92); // pomočnik za urejanje regexov z piko za nazaj

const LESSON_SECTIONS = [
  { id: "l_izpis",  name: "Izpis in struktura programa" },
  { id: "l_sprem",  name: "Spremenljivke in tipi" },
  { id: "l_scan",   name: "Branje z tipkovnice (Scanner)" },
  { id: "l_arit",   name: "Aritmetika in operatorji" },
  { id: "l_pogoj",  name: "Pogojni stavki" },
  { id: "l_switch", name: "switch-case" },
  { id: "l_zanka",  name: "Zanke (for, while)" },
  { id: "l_math",   name: "Razred Math" }
];

const LESSONS = [
{
  id: "L1", section: "l_izpis", title: "Struktura programa v Javi",
  content:
"Vsak program v Javi je razred (class). Znotraj razreda je metoda main — to je točka, kjer program začne teči:\n\n" +
"class Naloga1 {\n" +
"    public static void main(String[] args) {\n" +
"        // tu je telo programa\n" +
"    }\n" +
"}\n\n" +
"PRAVILA:\n" +
"• Ime razreda mora SKEJATI z imenom datoteke: razred Naloga1 → datoteka Naloga1.java\n" +
"• Vsaka koda mora biti znotraj razreda { ... }\n" +
"• Vsak ukaz se zaključi s podpičjem ;\n" +
"• Java je OBSERVLJIVA do velikosti črk (case-sensitive): main ≠ Main\n" +
"• Komentarji: // za eno vrstico, /* ... */ za več vrstic\n\n" +
"MAIN HEADER — public static void main(String[] args) — BESEDA PO BESEDI:\n" +
"• public         → dostopno VSAKEMU (JVM mora videti to metodo, da jo lahko pokliče)\n" +
"• static         → pripada RAZREDU, ne objektu — JVM jo lahko pokliče brez ustvarjanja objekta\n" +
"• void           → metoda NE vrača ničesar (brez povratne vrednosti)\n" +
"• main           → IME metode; JVM išče natanko to ime — PREIMENOVATI je NI MOGOČE!\n" +
"• (String[] args) → polje besedil (nizov) iz argumentov ukazne vrstice (terminala)\n\n" +
"ZAPOMNI PO VRSTI: public → static → void → main → (String[] args).\n" +
"Vaje za ta header najdeš v načinu ⌨️ Vaja ukazov → kategorija 'Struktura programa'.",
  examples: [
    { code: "class Naloga1 {\n    public static void main(String[] args) {\n        System.out.println(\"To je moj prvi program v Javi.\");\n    }\n}", note: "Najmanjši možen program: razred + main metoda + en izpis." }
  ]
},
{
  id: "L2", section: "l_izpis", title: "Izpis: println, print in ubežni sekvenci",
  content:
"System.out.println(\"besedilo\")  — izpiše besedilo in PREEDE v novo vrstico\n" +
"System.out.print(\"besedilo\")   — izpiše besedilo, OSTANE v isti vrstici\n\n" +
"Besedila (nizi) pišemo v DVOJNE narekovaje: \"...\"\n" +
"Znake (posamezen znak) v ENOJNE narekovaje: 'x'\n\n" +
"UBEŽNE SEKVENCE (obvezna snov za naloge 4 in 5!):\n" +
"\\n  → nova vrstica\n" +
"\\t  → tabulator (zamik)\n" +
"\\\"  → dvojni narekovaj znotraj niza\n" +
"\\\\  → pika za nazaj (nakaznik poti C:\\Uporabnik)\n\n" +
"Združevanje (concatenation) z +: besedilo lahko združuješ s številki ali spremenljivkami:\n" +
"System.out.println(\"Vrednost x je \" + x);",
  examples: [
    { code: "System.out.println(\"Ahoj\");      // Ahoj + nova vrstica\nSystem.out.print(\"Isti \");       // Isti (brez nove vrstice)\nSystem.out.println(\"vrstici\");   // vrstici\n\nSystem.out.println(\"Rekel je: \\\"ajo\\\"\");  // izpiše: Rekel je: \"ajo\"\nSystem.out.println(\"Pot: C:\\\\Miha\");        // izpiše: Pot: C:\\Miha", note: "Ubežni sekvenci \" in \\ — pazljiva na število pik za nazaj!" },
    { code: "int x = 5;\nSystem.out.println(\"Vrednost x je \" + x + \".\");", note: "Število se med združevanjem samodejno pretvori v besedilo." }
  ]
},
{
  id: "L3", section: "l_sprem", title: "Spremenljivke in osnovni tipi",
  content:
"Spremenljivka = poimenovan 'predal' za vrednost. Deklaracija: TIP ime = vrednost;\n\n" +
"OSNOVNI TIPÍ (snov letnika):\n" +
"• int     → celo število (15, -3, 1000)\n" +
"• double  → realno/decimalno število (13.44, -0.5) — decimalna PIKA, ne vejica!\n" +
"• String  → besedilo/niz (\"Sonce\") — v DVOJNih narekovajih\n" +
"• boolean → true ali false (resnično/lažno)\n" +
"• char    → en znak ('x') — v ENOJnih narekovajih\n\n" +
"PRAVILA IMENOVANJA:\n" +
"• začne z črko, _ ali $ (ne z številko!)\n" +
"• Java loči velike/male črke: x in X sta RazLIČITI spremenljivki\n" +
"• dogovori: spremenljivke z malimi začetnicami (x, ime, novaCena)\n\n" +
"Dodelitev vrednosti: x = 15;  ·  Prebereš jo z Scannerjem (ura L5).",
  examples: [
    { code: "int x = 15;\ndouble y = 13.44;\nString z = \"Sonce\";\nboolean czyta = true;\nchar pismo = 'A';", note: "Pet osnovnih tipov iz naloge 6." }
  ]
},
{
  id: "L4", section: "l_sprem", title: "Pretvarjanje tipov (casting)",
  content:
"V Javi so tipi strogi: int + double → double (širitev), ampak int = double → IZGUBA podatkov!\n\n" +
"1) SAMODEJNO (implicitno): int → double\n   double d = 5;   // x = 5.0 — Java sama razširi\n\n" +
"2) ROČNO (explicit casting): double → int\n   int c = (int) 3.99;   // c = 3 — decimalni del SE ODREŽE (ni zaokroževanja!)\n\n" +
"PAZLJIVO — CELOŠTEVILSKO DELJENJE:\n   10 / 3 = 3     (obe sta int → rezultat int!)\n   10 / 3.0 = 3.333...  (en operand double → rezultat double)\n   10.0 / 3 = 3.333...\n\n" +
"To je najpogostejša napaka pri povprečjih (naloga 9)!",
  examples: [
    { code: "int a = 10, b = 3;\nSystem.out.println(a / b);        // 3  ← celoštevilsko!\nSystem.out.println(a / 3.0);      // 3.333...\nSystem.out.println((int) 13.99);  // 13  ← odreže, ne zaokroži", note: "Za povprečje vedno deli z 3.0 ali pretvori v double." }
  ]
},
{
  id: "L5", section: "l_scan", title: "Scanner — branje z tipkovnice",
  content:
"Za branje vnosov uporabnika potrebujeta Scanner:\n\n" +
"1) UVOZ (na vrh datoteke, pred razred):\n   import java.util.Scanner;\n\n" +
"2) USTVARITEV OBJEKTA (v main)\n   Scanner sc = new Scanner(System.in);\n\n" +
"3) BRANJE — metoda mora USTREZATI tipu:\n   sc.next()         → besedo do presledka (String)\n   sc.nextLine()     → CELO vrstico (String)\n   sc.nextInt()      → celo število (int)\n   sc.nextDouble()   → decimalno število (double)\n\n" +
"PRAVILA:\n" +
"• Scanner bere PO ZAPOREDJU — vrstni red vnosov mora ustrezati vrstnemu redu klicev!\n" +
"• Pred branjem se izpiše vprašanje: System.out.print(\"Vpiši ime: \");\n" +
"• Če decimalno število ne uspe prebrati (vejica/pika), dodaj:\n  sc.useLocale(java.util.Locale.ENGLISH);\n" +
"• nextLine() po nextInt() pogosto 'poje' prazno vrstico — rešitev: dodaten sc.nextLine() po branju števila.",
  examples: [
    { code: "import java.util.Scanner;\n\nclass Naloga7 {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        System.out.print(\"Vpiši besedo: \");\n        String beseda = sc.next();\n        System.out.print(\"Vpiši število: \");\n        int s = sc.nextInt();\n        System.out.println(\"Vpisal si: \" + beseda + \", \" + s);\n    }\n}", note: "Klasičen vzorec iz nalog 7–11: vprašaj → preberi → izpiši." }
  ]
},
{
  id: "L6", section: "l_arit", title: "Aritmetika in operatorji",
  content:
"OPERATORJI:\n" +
"+  seštevanje (in združevanje besedil!)\n" +
"-  odštevanje\n" +
"*  množenje\n" +
"/  deljenje (celoštevilsko, če sta oba operanda int!)\n" +
"%  ostanek pri deljenju (modulo) — npr. n % 10 = zadnja števka\n\n" +
"PRIORITETA: * / % pred + - ; oklepaji prepišejo prioriteto:\n" +
"2 + 3 * 4 = 14 (ne 20!)\n" +
"(2 + 3) * 4 = 20\n\n" +
"OKRAJŠAVI DODELJEVANJE:\n" +
"x += 5;  ⇔  x = x + 5;\n" +
"x -= 2;  ·  x *= 3;  ·  x /= 2;\n\n" +
"NAJPOGOSTEJŠA NAPAKA (naloga 6):\n" +
"System.out.println(\"Vsota: \" + x + y);  →  \"Vsota: 510\" če x=5, y=10 (združevanje LEVO→DESNO!)\n" +
"Rešitev: \"Vsota: \" + (x + y)  — oklepaji vsilijo seštevanje pred združevanje!",
  examples: [
    { code: "int x = 5, y = 10;\nSystem.out.println(x + y);          // 15\nSystem.out.println(\"Vsota: \" + (x + y));  // \"Vsota: 15\" ← OKlepaji!\nSystem.out.println(10 % 3);         // 1  (ostanek)\nSystem.out.println(7 / 2);          // 3  (celoštevilsko!)", note: "Operator % loči števke (naloge 15, 16): enice = n % 10, desetice = (n / 10) % 10 ..." }
  ]
},
{
  id: "L7", section: "l_pogoj", title: "Primerjalni in logični operatorji",
  content:
"PRIMERJALNI (vrnejo boolean):\n" +
">  večje    ·  <  manjše\n" +
">=  veje ali enako  ·  <=  manj ali enako\n" +
"==  enako (POZOR: ni enak += !)\n" +
"!=  ni enako\n\n" +
"LOGIČNI (združujejo pogoje):\n" +
"&&  IN  — oba pogoja morata biti resnična:  (a < b && b < c)\n" +
"||  ALI — vsaj en pogoj mora biti resničen:  (leto % 4 == 0) || ...\n" +
"!   NOT — obrne vrednost: !(x > 0)\n\n" +
"PRIORITETA: primerjave → && → || (a za varnost uporabi OKLEPAJE).\n\n" +
"Uporaba v nalogah: 30 (&&), 31 (&&), 28 (prestopno leto: && in ||).",
  examples: [
    { code: "int leto = 2024;\nboolean prestopno = (leto % 4 == 0 && leto % 100 != 0) || (leto % 400 == 0);\n// 2024 → true (deljivo s 4, ni deljivo s 100)\n// 1900 → false (deljivo s 100, NI deljivo s 400)\n// 2000 → true (deljivo s 400)", note: "Logika prestopnega leta iz naloge 28 — && se izvede pred ||, zato oklepaji." }
  ]
},
{
  id: "L8", section: "l_pogoj", title: "if, else if, else",
  content:
"if (pogoj) {\n    // koda, če je pogoj resničen\n} else if (drug_pogoj) {\n    // koda, če prvi pogoj ni držal, ta pa je\n} else {\n    // koda, če NOBIEN pogoj ne drži\n}\n\n" +
"PRAVILA:\n" +
"• Pogoj mora biti v OKLEPAJIH ( )\n" +
"• Telo stavka v OKLEPAJIH { } — sicer se izvede SAMO naslednja vrstica!\n" +
"• else if lahko uporabiš večkrat; else pa le ENKRAT in le na koncu\n" +
"• Vrstni red pogojev je pomemben: najprej bolj specifične, na koncu splošnejše\n" +
"• Vlagerjanje (nested if) je dovoljeno, a preveč globoko = težko za branje\n\n" +
"TIPI NALOG: 24 (pozitivno/negativno/0), 26 (poštevanka), 27 (vstopnica), 31 (naraščanje), 33 (temperature).",
  examples: [
    { code: "if (t < -9) {\n    System.out.println(\"Zelo zelo je hladno.\");\n} else if (t <= 1) {\n    System.out.println(\"Zelo je hladno.\");\n} else if (t <= 11) {\n    System.out.println(\"Hladno je.\");\n} else {\n    System.out.println(\"Topleje.\");\n}", note: "Veriga if/else if iz naloge 33 — pogoji se izvajajo vrstno, prvi izpolnjeni zmagá." }
  ]
},
{
  id: "L9", section: "l_switch", title: "switch-case",
  content:
"switch izbere med VEJICI DISKRETNIH vrednosti (ocena, spol, dan ...):\n\n" +
"switch (ocena) {\n" +
"    case 1: System.out.println(\"nezadosten\"); break;\n" +
"    case 2:  System.out.println(\"zadosten\"); break;\n" +
"    case 5:  System.out.println(\"odličen\"); break;\n" +
"    default: System.out.println(\"napaka pri vnosu\");\n" +
"}\n\n" +
"PRAVILA:\n" +
"• vsak case brez break \"padje\" (fallthrough) naprej v naslednji case!\n" +
"• default je podobno else — izvede se, če noben case ne ustreže (ni obvezen)\n" +
"• switch deluje z int, char, String (in enum)\n" +
"• char spol se primerja z 'm' (ENOI narekovaji = znak), ne z \"m\" (dvoi = niz!)\n\n" +
"Naloga 34 zahteva: switch-case za oceno + if za spol.",
  examples: [
    { code: "switch (ocena) {\n    case 1: oblika = \"nezadosten\"; break;\n    case 2: oblika = \"zadosten\"; break;\n    case 3: oblika = \"dober\"; break;\n    default: oblika = \"napaka pri vnosu\"; break;\n}", note: "Brez break se vrstni caseji izvedejo naprej (fallthrough) — v praksi skoraj vedno hočeš break." }
  ]
},
{
  id: "L10", section: "l_zanka", title: "Zanke: for in while",
  content:
"FOR — ko VEAŠ število ponovitev:\n" +
"for (int i = 1; i <= 5; i++) {\n    // ponovi 5-krat\n}\n" +
" tri dele: (zacetek; pogoj; korak)\n\n" +
"WHILE — ko ponavljaš, DAJE pogoj drži:\n" +
"while (pogoj) {\n    // telo zanke\n}\n\n" +
"Uporabi v nalogi 18 (5 cen): zanka za branje cen prihrani 5 ponovljenih vrstic.\n" +
"vsota += cena;  je krajši zapis za  vsota = vsota + cena;\n\n" +
"POZOR: while(true) brez pogoja ustavitve = neskončna zanka — program se vrti večno (v terminalu ga ustaviš z Ctrl+C).",
  examples: [
    { code: "double vsota = 0;\nfor (int i = 1; i <= 5; i++) {\n    System.out.print(\"Cena \" + i + \". izdelka: \");\n    vsota += sc.nextDouble();\n}\nSystem.out.println(\"Vsota: \" + vsota);", note: "for zanka iz naloge 18 — bere 5 cen brez ponavljanja kode." }
  ]
},
{
  id: "L11", section: "l_math", title: "Razred Math in naključna števila",
  content:
"Razred Math je VSE STATIČNO — ne potrebuješ objekta, pišeš kar Math.metoda():\n\n" +
"Math.abs(x)        → |x| absolutna vrednost (naloga 25)\n" +
"Math.max(a, b)     → večje število (naloga 29)\n" +
"Math.min(a, b)     → manjše število (v nalogi 30 NI dovoljena!)\n" +
"Math.pow(a, b)     → a na b (naloga 21: Math.pow(r, 2) = r²)\n" +
"Math.sqrt(x)       → kvadratni koren (naloga 22, 23)\n" +
"Math.round(x)       → zaokroži na najbližje CELO število\n" +
"Math.PI             → 3.141592653589793 (naloga 21)\n" +
"Math.random()       → naključni double [0.0, 1.0)\n\n" +
"TRIK ZA OKROŽEVANJE NA 2 DECIMALKI (naloge 17, 21):\n" +
"Math.round(x * 100) / 100.0\n\n" +
"NAKLUČNO CELO ŠTEVILO IZ [0, 9] (naloga 26, 32):\n" +
"(int)(Math.random() * 10)   → 0–9\n(int)(Math.random() * 6) + 1 → 1–6 (kocka!)",
  examples: [
    { code: "System.out.println(Math.abs(-13));          // 13\nSystem.out.println(Math.max(3, 15));       // 15\nSystem.out.println(Math.pow(2, 10));       // 1024.0\nSystem.out.println(Math.sqrt(2));           // 1.414...\nSystem.out.println(Math.round(3.14159 * 100) / 100.0); // 3.14\nint kocka = (int)(Math.random() * 6) + 1;  // 1–6", note: "Vse metode iz nalog 17, 21, 22, 25, 26, 29, 32 na enem mestu." }
  ]
}
];

// ============================================================
//  VAJA POSAMEZNIH UKAZOV (drill) — typed-code vaje
// ============================================================

const DRILL_SECTIONS = [
  { id: "d_struktura", name: "Struktura programa (class + main header)" },
  { id: "d_izpis",  name: "Izpis (println / print / sekvence)" },
  { id: "d_sprem",  name: "Spremenljivke in tipi" },
  { id: "d_scan",   name: "Branje (Scanner)" },
  { id: "d_rac",    name: "Računanje in operatorji" },
  { id: "d_pogoj",  name: "Pogojevanje (if, logika)" },
  { id: "d_math",   name: "Razred Math" }
];

const DRILLS = [
// --- Struktura programa (main header) ---
{ id: "str1", section: "d_struktura", prompt: "Tipkaj IZ SPOMINA celoten main header: public static void main(String[] args) — vsaka beseda mora biti na pravem mestu.",
  re: "public\\s+static\\s+void\\s+main\\s*\\(\\s*String\\s*\\[\\s*\\]\\s*args\\s*\\)",
  answer: "public static void main(String[] args)", hint: "public → static → void → main(String[] args). Znaki [ ] označujejo POLJE argumentov." },
{ id: "str2", section: "d_struktura", prompt: "Tipkaj PRAZEN OKVIR celega programa: razred Naloga1 z main headerjem in telom (telo lahko ostane prazno — samo { }).",
  re: "class\\s+Naloga1\\s*\\{[\\s\\S]*public\\s+static\\s+void\\s+main\\s*\\(\\s*String\\s*\\[\\s*\\]\\s*args\\s*\\)\\s*\\{[\\s\\S]*\\}[\\s\\S]*\\}",
  answer: "class Naloga1 {\n    public static void main(String[] args) {\n        // telo programa\n    }\n}", hint: "Dva nivoja oklepajev: razred { ... } in metoda { ... }. Ime razreda = ime datoteke!" },
{ id: "str3", section: "d_struktura", prompt: "DOPOLNI HEADER (tipkaj SAMO manjkajočo besedo): ___ static void main(String[] args) — kateri dostopnostni modifier manjka na začetku?",
  re: "^\\s*public\\s*$",
  answer: "public", hint: "main mora biti viden VSAKEMU — zato public. Brez njega ga JVM ne more poklicati." },
{ id: "str4", section: "d_struktura", prompt: "Tipkaj main header IN pod njim napisi komentar //, ki s svojimi besedami pojasni, ZAKAJ mora biti main static.",
  re: "public\\s+static\\s+void\\s+main[\\s\\S]*//",
  answer: "public static void main(String[] args) {\n    // static, ker ga JVM pokliče brez objekta razreda\n}", hint: "static pomeni 'pripada razredu, ne objektu' — JVM ne ustvari objekta, ampak neposredno pokliče metodo main." },
{ id: "str5", section: "d_struktura", prompt: "Naloga 1: datoteka se imenuje Naloga1.java. Tipkaj header razreda in main header, da se datoteka PRAVILNO PREVEDE (imei se morata ujemati!).",
  re: "class\\s+Naloga1\\b[\\s\\S]*public\\s+static\\s+void\\s+main\\s*\\(\\s*String\\s*\\[\\s*\\]\\s*args\\s*\\)",
  answer: "class Naloga1 {\n    public static void main(String[] args) {\n        // telo\n    }\n}", hint: "class Naloga1 ← natančno ime datoteke Naloga1.java + main header znotraj." },

// --- Izpis ---
{ id: "iz1", section: "d_izpis", prompt: "Izpiši besedilo \"Ahoj svetu\" na zaslon v eni vrstici.",
  re: "System\\s*\\.\\s*out\\s*\\.\\s*(println|print)\\s*\\(\\s*\"Ahoj svetu\"\\s*\\)",
  answer: "System.out.println(\"Ahoj svetu\");", hint: "Uporabi System.out.println() z besedilom v dvojnih narekovajih." },
{ id: "iz2", section: "d_izpis", prompt: "Izpiši DVA različna besedili v DVOJIH ločenih vrsticah (dva klica).",
  re: "(println|print)[\\s\\S]*(println|print)",
  answer: "System.out.println(\"Prva vrstica\");\nSystem.out.println(\"Druga vrstica\");", hint: "Enklick println() = ena vrstica. Uporabi dva klica." },
{ id: "iz3", section: "d_izpis", prompt: "Izpiši stavek, ki vsebuje dvojne narekovaje — npr.: Rekel je, \"ajo\". (Uporabi ubežni sekvenci \\\" !)",
  re: BS + BS + "[\"']",
  answer: "System.out.println(\"Rekel je: \\\"ajo\\\"\");", hint: "Vsak narekovaj znotraj niza ubegneš z \\\" — v kod napišeš tri znake: \\ \" ." },
{ id: "iz4", section: "d_izpis", prompt: "Izpiši pot do datoteke: C:\\Miha\\Dokumenti (v izpisu mora biti pika za nazaj \\).",
  re: BS + BS + "{2}",
  answer: "System.out.println(\"Pot: C:\\\\Miha\");", hint: "Java \"poje\" eno piko — za izpis ene pike nazaj moraš v kod napisati dve: \\\\." },
{ id: "iz5", section: "d_izpis", prompt: "Izpiši besedilo TAKO, da se naslednje besedilo NADALJUJE V ISTI VRSTICI (brez preskoka na novo vrstico).",
  re: "System\\s*\\.\\s*out\\s*\\.\\s*print\\s*\\(",
  answer: "System.out.print(\"Isti vrstici \");", hint: "print() brez 'ln' ne doda nove vrstice." },

// --- Spremenljivke ---
{ id: "sp1", section: "d_sprem", prompt: "Deklariraj CELOŠTEVILSKO spremenljivko x in ji dodeli vrednost 15.",
  re: "int\\s+x\\s*=\\s*15\\s*;",
  answer: "int x = 15;", hint: "Tip za cela števila je int." },
{ id: "sp2", section: "d_sprem", prompt: "Deklariraj DECIMALNO spremenljivko y in ji dodeli vrednost 13.44.",
  re: "double\\s+y\\s*=\\s*13\\.44\\s*;",
  answer: "double y = 13.44;", hint: "Tip double hrani decimalna števila — in PIKA, ne vejica!" },
{ id: "sp3", section: "d_sprem", prompt: "Deklariraj BESEDILO (niz) z = \"Sonce\".",
  re: "String\\s+z\\s*=\\s*\"Sonce\"\\s*;",
  answer: "String z = \"Sonce\";", hint: "Nizi so tip String in se pišejo v DVOJNE narekovaje." },
{ id: "sp4", section: "d_sprem", prompt: "Deklariraj boolean spremenljivko (true/false) z imenom po LASTVI IZBORI.",
  re: "boolean\\s+[a-zA-Z_$][a-zA-Z0-9_$]*\\s*=",
  answer: "boolean jeVpisano = true;", hint: "Tip boolean hrani samo true ali false." },
{ id: "sp5", section: "d_sprem", prompt: "Zamenjaj vrednosti: napiši SAMO vrstico, ki spremenljivki b dodeli trenutno vrednost spremenljivke a (b = a).",
  re: "b\\s*=\\s*a\\s*;",
  answer: "b = a;", hint: "Preprosto dodeljevanje: b = a; (a ostane nespremenjena!)." },
{ id: "sp6", section: "d_sprem", prompt: "Izvedi CASTING: shrani decimalno vrednost 13.99 v celo število spremenljivko c (da dobiš 13).",
  re: "\\(\\s*int\\s*\\)\\s*13\\.99|\\(int\\)\\s*\\w+",
  answer: "int c = (int) 13.99;", hint: "(int) pred vrednostjo odreže decimalni del — NE zaokroži!" },

// --- Scanner ---
{ id: "sc1", section: "d_scan", prompt: "Uvozi razred Scanner, da ga lahko uporabiš.",
  re: "import\\s+java\\.util\\.Scanner\\s*;",
  answer: "import java.util.Scanner;", hint: "import ide na ZACETEK datoteke, pred razred." },
{ id: "sc2", section: "d_scan", prompt: "Ustvari objekt Scanner za branje z tipkovnice (shraniš ga v spremenljivko sc).",
  re: "Scanner\\s+\\w+\\s*=\\s*new\\s+Scanner\\s*\\(\\s*System\\.in\\s*\\)\\s*;",
  answer: "Scanner sc = new Scanner(System.in);", hint: "new Scanner(System.in) — System.in = vhod iz tipkovnice." },
{ id: "sc3", section: "d_scan", prompt: "Preberi CELO ŠTEVILO z tipkovnice in ga shrani v spremenljivko.",
  re: "\\w+\\s*=\\s*\\w+\\.nextInt\\s*\\(\\s*\\)",
  answer: "int x = sc.nextInt();", hint: "nextInt() bere celo število — SHANI ga v spremenljivko tipa int!" },
{ id: "sc4", section: "d_scan", prompt: "Preberi DECIMALNO število z tipkovnice in ga shrani.",
  re: "\\w+\\s*=\\s*\\w+\\.nextDouble\\s*\\(\\s*\\)",
  answer: "double d = sc.nextDouble();", hint: "nextDouble() bere realno število (tip double)." },
{ id: "sc5", section: "d_scan", prompt: "Preberi ENO BESEDO (do presledka) in ga shrani v spremenljivko tipa String.",
  re: "String\\s+\\w+\\s*=\\s*\\w+\\.next\\s*\\(\\s*\\)",
  answer: "String beseda = sc.next();", hint: "sc.next() bere besedo do presledka; nextLine() bere celo vrstico." },
{ id: "sc6", section: "d_scan", prompt: "Preberi CELO VRSTICO besedila (uporabnik vpiše stavek z presledki) in jo shrani.",
  re: "\\w+\\s*=\\s*\\w+\\.nextLine\\s*\\(\\s*\\)",
  answer: "String vrstica = sc.nextLine();", hint: "nextLine() bere cel vrst do Enterja." },

// --- Računanje ---
{ id: "r1", section: "d_rac", prompt: "Izračunaj POVPREČJE dveh celih števil a in b TAKO, da rezultat NI zaokrožen navzdol (dobiš 3.33, ne 3).",
  re: "/\\s*2\\.0|/\\s*2\\.\\d|\\(double\\)|\\*\\s*1\\.0",
  answer: "double povprecje = (a + b) / 2.0;", hint: "Celoštevilsko deljenje 10/3 da 3! Deli z 2.0 (double) ali pretvori operand." },
{ id: "r2", section: "d_rac", prompt: "Izpiši OSTANEK pri deljenju števila x s 3 (modulo operator).",
  re: "x\\s*%\\s*3|%\\s*3",
  answer: "System.out.println(x % 3);", hint: "Operator % vrne ostanek: 10 % 3 = 1." },
{ id: "r3", section: "d_rac", prompt: "Združi besedilo s številkom: napiši izraz, ki izpiše \"Vrednost: \" in vrednost spremenljivke x v ISTI vrstici.",
  re: "\"\\s*\\+\\s*x|x\\s*\\+",
  answer: "System.out.println(\"Vrednost: \" + x);", hint: "Združevanje z +: \"besedilo\" + spremenljivka." },
{ id: "r4", section: "d_rac", prompt: "Izračunaj KVADRAT števila x (x na 2) — z množenjem ali z Math.pow.",
  re: "x\\s*\\*\\s*x|Math\\.pow\\s*\\(\\s*x\\s*,\\s*2\\s*\\)|Math\\.pow\\s*\\(",
  answer: "double kvadrat = x * x;  // ali: Math.pow(x, 2)", hint: "x * x je najhitreje; Math.pow(x, 2) je bolj \"matematično\"." },
{ id: "r5", section: "d_rac", prompt: "Povečaj spremenljivko x za 1 na tri različne načine (napiši VSE tri vrstice).",
  re: "x\\s*\\+\\+[\\s\\S]*x\\s*\\+=\\s*1[\\s\\S]*x\\s*=\\s*x\\s*\\+\\s*1",
  answer: "x++;  // ali\nx += 1;  // ali\nx = x + 1;", hint: "x++, x += 1 in x = x + 1 so tri ekvivalentne oblike." },

// --- Pogojevanje ---
{ id: "pg1", section: "d_pogoj", prompt: "Napiši if-stavek, ki preveri, ali je število x POZITIVNO (večje od 0).",
  re: "if\\s*\\(\\s*x\\s*>\\s*0\\s*\\)",
  answer: "if (x > 0) {\n    System.out.println(\"pozitivno\");\n}", hint: "if (x > 0) { ... } — pogoj v oklepajih, telo v { }." },
{ id: "pg2", section: "d_pogoj", prompt: "Napiši pogoj z LOGIČNIM IN (&&), ki preveri, ali je x med 1 in 10 (obe meji vključno).",
  re: "x\\s*>=\\s*1\\s*&&\\s*x\\s*<=\\s*10",
  answer: "if (x >= 1 && x <= 10) { ... }", hint: "&& zahteva, da OBATA pogoja držita: x >= 1 && x <= 10." },
{ id: "pg3", section: "d_pogoj", prompt: "Napiši pogoj z LOGIČNIM ALI (||), ki preveri, ali je leto prestopno (deljivo s 4 ali s 400).",
  re: "%\\s*4\\s*==\\s*0[\\s\\S]*\\|\\|[\\s\\S]*%\\s*400\\s*==\\s*0|\\|\\|",
  answer: "if (leto % 4 == 0 || leto % 400 == 0) { ... }", hint: "|| je ALI — zadostuje eno od dveh pogojev." },
{ id: "pg4", section: "d_pogoj", prompt: "Napiši pogoj z NOT (!), ki preveri, ali x NI enak 0.",
  re: "!\\s*\\(|x\\s*!=\\s*0|!=\\s*0",
  answer: "if (!(x == 0)) { ... }  // ali: if (x != 0)", hint: "!= je isto kot !(x == 0) — nasprotna vrednost." },
{ id: "pg5", section: "d_pogoj", prompt: "Napiši primerjavo \"ALI JE VREDNOST ENAKA\" (==) med spremenljivko x in številom 5 — v if stavku.",
  re: "if\\s*\\(\\s*x\\s*==\\s*5\\s*\\)|x\\s*==\\s*5",
  answer: "if (x == 5) { ... }", hint: "== primerja vrednosti; = dodeljuje! Ena enačina = dodelitev, dve = primerjava." },
{ id: "pg6", section: "d_pogoj", prompt: "Napiši pogoj \"NI ENAK\" (!=): preveri, ali x ni enak 13.",
  re: "x\\s*!=\\s*13|!=\\s*13",
  answer: "if (x != 13) { ... }", hint: "!= pomeni 'ni enako'." },

// --- Math ---
{ id: "m1", section: "d_math", prompt: "Izpiši ABSOLUTNO VREDNOST števila x z metodo Math.abs().",
  re: "Math\\.abs\\s*\\(\\s*\\w+\\s*\\)",
  answer: "System.out.println(Math.abs(x));", hint: "Math.abs(-13) → 13." },
{ id: "m2", section: "d_math", prompt: "Ugotovi in izpiši VEČJE od dveh števil z Math.max().",
  re: "Math\\.max\\s*\\(",
  answer: "System.out.println(Math.max(a, b));", hint: "Math.max(a, b) vrne večjega; za tri števila ga vloži drug v drugega." },
{ id: "m3", section: "d_math", prompt: "Ugotovi in izpiši MANJŠE od dveh števil z Math.min().",
  re: "Math\\.min\\s*\\(",
  answer: "System.out.println(Math.min(a, b));", hint: "Math.min(a, b) vrne manjšega." },
{ id: "m4", section: "d_math", prompt: "Izračunaj kvadratni koren števila x z Math.sqrt().",
  re: "Math\\.sqrt\\s*\\(",
  answer: "double koren = Math.sqrt(x);", hint: "Math.sqrt(2) → 1.414..." },
{ id: "m5", section: "d_math", prompt: "Izračunaj x na potenco 2 z Math.pow().",
  re: "Math\\.pow\\s*\\(\\s*\\w+\\s*,\\s*2\\s*\\)",
  answer: "double kvadrat = Math.pow(x, 2);", hint: "Math.pow(x, 2) = x² — prvi argument je baza, drugi eksponent." },
{ id: "m6", section: "d_math", prompt: "Zaokroži decimalno število x NA 2 DECIMALKI z trikom: Math.round(x * 100) / 100.0",
  re: "Math\\.round\\s*\\([^)]*\\*\\s*100[^)]*\\)\\s*/\\s*100(\\.0+)?",
  answer: "double okroženo = Math.round(x * 100) / 100.0;", hint: "x * 100 → Math.round() → / 100.0 — triki iz nalog 17 in 21." },
{ id: "m7", section: "d_math", prompt: "Generiraj NAKLUČNO CELO število od 0 do 9 in ga shrani (Math.random() + (int)).",
  re: "\\(\\s*int\\s*\\)\\s*\\(?\\s*Math\\.random\\s*\\(\\s*\\)\\s*\\*\\s*10|Math\\.random\\s*\\(\\s*\\)\\s*\\*\\s*10",
  answer: "int nakljucno = (int)(Math.random() * 10);", hint: "Math.random() da [0,1); × 10 da [0,10); (int) odreže decimalni del → 0–9." },
{ id: "m8", section: "d_math", prompt: "Izpiši obseg kroga s polmerom r, uporabi konstanto Math.PI (obseg = 2πr).",
  re: "Math\\.PI",
  answer: "double obseg = 2 * Math.PI * r;", hint: "Math.PI je vgrajena konstanta π = 3.14159..." }
];