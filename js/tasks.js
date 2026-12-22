// ============================================================
//  PODATKI: 34 nalog iz Jave + kvizi
//  vsaka naloga: id, section, title, desc, theory, starter,
//                solution, checks[], hints[]
// ============================================================

// Sektorji ("mappe") — razdelki znotraj sektorja
const SECTORS = [
  { id: "uvod", name: "1 JAVA NALOGE UVOD" },
  { id: "zanke", name: "2 JAVA ZANKE" }
];

const SECTIONS = [
  { id: "uvod",   name: "1. Uvod in izpis",            icon: "$(file)", sector: "uvod" },
  { id: "sprem",  name: "2. Spremenljivke in branje",  icon: "$(variable)", sector: "uvod" },
  { id: "math",   name: "3. Računanje in razred Math", icon: "$(calculator)", sector: "uvod" },
  { id: "pogoj",  name: "4. Pogojni stavki",           icon: "$(branch)", sector: "uvod" }
];

// Pomagalna spremenljivka za sklope kode
function starter(n) {
  return `class Naloga${n} {
    public static void main(String[] args) {
        // Tvoja koda tukaj

    }
}`;
}

const TASKS = [
// ============ RAZDELEK 1: UVOD IN IZPIS ============
{
  id: 1, section: "uvod", title: "Moj prvi program",
  desc: "Napiši program, ki na zaslon v eni vrstici izpiše:\n\nTo je moj prvi program v Javi.\n\nProgram shrani kot Naloga1.java.",
  theory: "Vsak program v Javi ima razred (class) in metodo main — to je vhodišče programa. Besedilo izpišemo z System.out.println(). Besedila (nizi) pišemo v dvojne narekovaje. Datoteko poimenujemo natanko como razred: Naloga1.java mora vsebovati class Naloga1.",
  starter: starter(1),
  solution: `class Naloga1 {
    public static void main(String[] args) {
        System.out.println("To je moj prvi program v Javi.");
    }
}`,
  checks: [
    { l: "Razred se imenuje Naloga1", re: "class\\s+Naloga1\\b" },
    { l: "Obstaja main metoda", re: "public\\s+static\\s+void\\s+main\\s*\\(" },
    { l: "Uporabi System.out.println", re: "System\\.out\\.println" },
    { l: "Izpiše zahtevano besedilo", re: "To je moj prvi program" }
  ],
  hints: ["Besedilo mora biti v dvojnih narekovajih: \"...\"", "println() dodno novo vrstico, print() ne."]
},
{
  id: 2, section: "uvod", title: "Izris simbola (1)",
  desc: "Napiši program, ki na zaslon izriše podani simbol (simbol je na sliki v učilnici — izriši ga z znakami, npr. zvezdicami *). Vsak System.out.println() nariše eno vrstico.",
  theory: "Zaslon 'slike' narišeš tako, da za vsako vrstico simbola pokličeš System.out.println() z ustreznim besedilom. Več vrstic = več klicev println(). Pazi na presledke za poravnavo.",
  starter: starter(2),
  solution: `class Naloga2 {
    public static void main(String[] args) {
        System.out.println("  *  ");
        System.out.println(" * * ");
        System.out.println("***** ");
    }
}`,
  checks: [
    { l: "Razred se imenuje Naloga2", re: "class\\s+Naloga2\\b" },
    { l: "Obstaja main metoda", re: "public\\s+static\\s+void\\s+main\\s*\\(" },
    { l: "Program izriše več vrstic", re: "System\\.out\\.println" }
  ],
  hints: ["En println() = ena vrstica na zaslonu.", "Za poravnavo uporabi presledke znotraj narekovajev."]
},
{
  id: 3, section: "uvod", title: "Izris simbola (%)",
  desc: "Napiši program, ki na zaslon izriše podani simbol — tokrat z znakom %.",
  theory: "Postopek je enak kot pri nalogi 2 — le da uporabiš znak %. Pomni: vsak znak znotraj narekovajev se izpiše dobesedno.",
  starter: starter(3),
  solution: `class Naloga3 {
    public static void main(String[] args) {
        System.out.println("%%%");
        System.out.println(" % ");
        System.out.println("%%%");
    }
}`,
  checks: [
    { l: "Razred se imenuje Naloga3", re: "class\\s+Naloga3\\b" },
    { l: "Obstaja main metoda", re: "public\\s+static\\s+void\\s+main\\s*\\(" },
    { l: "Uporabi znak %", re: "%" }
  ],
  hints: ["% ni specialen znak v Javi (za razliko od C-ja), torej ga lahko preprosto izpišeš."]
},
{
  id: 4, section: "uvod", title: "Izris simbola — ubežne sekvence",
  desc: "Napiši program, ki na zaslon izriše podani simbol. Pazi na ubežni sekvenci za znaka \\ in \". Če želiš izpisati narekovaj ali piko za nazaj, ju moraš 'ubegniti': \\\" in \\\\.",
  theory: "Ubežne sekvence: \\n (nova vrstica), \\t (tabulator), \\\" (dvojni narekovaj znotraj niza), \\\\ (pika za nazaj). Java narekovaj 'poje' — če želiš v izpisu prikazati narekovaj, moraš napisati \\\".",
  starter: starter(4),
  solution: `class Naloga4 {
    public static void main(String[] args) {
        System.out.println("Odstavek: \\\"Ahoj\\\" in pot C:\\\\Uporabnik\\\\");
        System.out.println("Prva vrstica\\nDruga vrstica");
    }
}`,
  checks: [
    { l: "Razred se imenuje Naloga4", re: "class\\s+Naloga4\\b" },
    { l: "Obstaja main metoda", re: "public\\s+static\\s+void\\s+main\\s*\\(" },
    { l: "Uporabi ubežni narekovaj v kodi", re: "\\\\\"" },
    { l: "Uporabi ubežno piko za nazaj (v kodi: dve piki)", re: "\\\\+" },
  ],
  hints: ["Za izpis enega narekovaja napišeš \\\" znotraj niza.", "Za eno piko nazaj (\\\\) moraš v kodi napisati dve: \\\\."]
},
{
  id: 5, section: "uvod", title: "FlipMyTekst — ASCII slika",
  desc: "Na strani FlipMyTekst si izberi DVE poljubni sliki in napiši program, ki izbrano sliko izriše na zaslon (ASCII art). Pazi na ubežne sekvence: če slika vsebuje \\ ali \", ju moraš ubegniti!",
  theory: "ASCII art je 'slika' iz besednih znakov. Vsako vrstico izpišeš s svojim println(). Posebej pazljiv bodi na znake \\ in \" — če jih slika vsebuje, jih moraš podvojiti/ubegniti, sicer program ne bo preveden.",
  starter: starter(5),
  solution: `class Naloga5 {
    public static void main(String[] args) {
        System.out.println(" \\\\_/ ");
        System.out.println(" o o ");
        System.out.println("  ^  ");
        System.out.println(" /|_|\\\\\\\\ ");
    }
}`,
  checks: [
    { l: "Razred se imenuje Naloga5", re: "class\\s+Naloga5\\b" },
    { l: "Obstaja main metoda", re: "public\\s+static\\s+void\\s+main\\s*\\(" },
    { l: "Izriše vsaj 3 vrstice slike", re: "println" }
  ],
  hints: ["Kopiraj ASCII umetnost iz FlipMyTeksta in jo pretvori v zaporedje println() klicev.", "Če slika vsebuje narekovaj, ga ubegni: \\\""]
},

// ============ RAZDELEK 2: SPREMENLJIVKE IN BRANJE ============
{
  id: 6, section: "sprem", title: "Spremenljivke in vsota",
  desc: "Nastavi spremenljivko x tipa int na 15, y tipa double na 13.44 in z tipa String na \"Sonce\". Seštej x in y ter izpiši v štirih vrsticah:\n\nVrednost spremenljivke x je 15.\nVrednost spremenljivke y je 13.44.\nVrednost spremenljivke z je Sonce.\nVsota dveh števil je enaka 28.44.",
  theory: "Spremenljivko deklariraš z tipom: int x = 15; double y = 13.44; String z = \"Sonce\";. Pri izpisu z concatenacijo (+) besedil in vrednosti. Pazi: 15 + 13.44 = 28.44 (double), če pa seštevata dva int, je rezultat int (celoštevilsko deljenje izgubi decimalke!).",
  starter: starter(6),
  solution: `class Naloga6 {
    public static void main(String[] args) {
        int x = 15;
        double y = 13.44;
        String z = "Sonce";
        System.out.println("Vrednost spremenljivke x je " + x + ".");
        System.out.println("Vrednost spremenljivke y je " + y + ".");
        System.out.println("Vrednost spremenljivke z je " + z + ".");
        System.out.println("Vsota dveh števil je enaka " + (x + y) + ".");
    }
}`,
  checks: [
    { l: "Razred se imenuje Naloga6", re: "class\\s+Naloga6\\b" },
    { l: "Spremenljivka x tipa int = 15", re: "int\\s+x\\s*=\\s*15" },
    { l: "Spremenljivka y tipa double = 13.44", re: "double\\s+y\\s*=\\s*13\\.44" },
    { l: "Spremenljivka z tipa String = Sonce", re: "String\\s+z\\s*=\\s*\"Sonce\"" },
    { l: "Izpiše vsoto", re: "x\\s*\\+\\s*y" }
  ],
  hints: ["Decimalno število piši z piko (13.44), ne z vejico!", "Pri združevanju besedila in števila uporabi + — Java število samodejno pretvori v besedilo."]
},
{
  id: 7, section: "sprem", title: " branje: beseda, celo, realno",
  desc: "Napiši program, ki PREBERE poljubno besedo (String), poljubno celo število (int) in poljubno realno število (double) ter jih izpiše v eni vrstici:\n\nVpisal si besedo abrakadabra, celo število 13 in realno število 13.45.",
  theory: "Za branje z tipkovnice uporabimo Scanner: Scanner sc = new Scanner(System.in);. Besedo prebereš s sc.next(), celo število s sc.nextInt(), realno število pa s sc.nextDouble(). Pazi na vrstni red branja — Scanner bere po zaporedju!",
  starter: starter(7),
  solution: `import java.util.Scanner;

class Naloga7 {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Vpiši besedo: ");
        String beseda = sc.next();
        System.out.print("Vpiši celo število: ");
        int s = sc.nextInt();
        System.out.print("Vpiši realno število: ");
        double d = sc.nextDouble();
        System.out.println("Vpisal si besedo " + beseda + ", celo število " + s + " in realno število " + d + ".");
    }
}`,
  checks: [
    { l: "Uvozi Scanner", re: "import\\s+java\\.util\\.Scanner" },
    { l: "Ustvari objekt Scanner", re: "new\\s+Scanner\\s*\\(\\s*System\\.in\\s*\\)" },
    { l: "Prebere String", re: "sc\\.next\\s*\\(" },
    { l: "Prebere int", re: "nextInt\\s*\\(" },
    { l: "Prebere double", re: "nextDouble\\s*\\(" }
  ],
  hints: ["Za realno število v Slovenščini Scanner pogosto pričakuje piko (.) — če decimalno število ne uspe prebrati, dodaj sc.useLocale(java.util.Locale.ENGLISH).", "Vrstni red branja mora ustrezati zaporedju vnosov."]
},
{
  id: 8, section: "sprem", title: "Branje imena, priimka in kraja",
  desc: "Napiši program, ki prebere tvoje ime, priimek in kraj bivanja ter izpiše:\n\nJaz sem Silvo Štalon iz kraja Senica.",
  theory: "Podobno kot pri nalogi 7, le da prebereš tri String vrednosti. Če hočeš, da uporabnik vpise ceo vrstico (ime in priimek ločena z presledkom), lahko uporabiš sc.next() za vsak del posebej ali sc.nextLine() za celo vrstico.",
  starter: starter(8),
  solution: `import java.util.Scanner;

class Naloga8 {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Vpiši ime: ");
        String ime = sc.next();
        System.out.print("Vpiši priimek: ");
        String priimek = sc.next();
        System.out.print("Vpiši kraj: ");
        String kraj = sc.next();
        System.out.println("Jaz sem " + ime + " " + priimek + " iz kraja " + kraj + ".");
    }
}`,
  checks: [
    { l: "Uvozi Scanner", re: "import\\s+java\\.util\\.Scanner" },
    { l: "Prebere tri spremenljivke", re: "next\\s*\\(" },
    { l: "Izpiše v obliki 'Jaz sem ... iz kraja ...'", re: "Jaz sem" }
  ],
  hints: ["sc.next() bere do presledka; sc.nextLine() bere celo vrstico.", "Pazi na podvojena presledka pri združevanju — dodaj presledek med + operatorje."]
},
{
  id: 9, section: "sprem", title: "Povprečje treh števil",
  desc: "Napiši program, ki izpiše povprečno vrednost treh PREBRANIH števil. Izpiši v obliki:\n\nPovprečje treh števil 5, 10 in 15 je 10.",
  theory: "Povprečje = (a + b + c) / 3. Pazi na celoštevilsko deljenje: če so vse tri spremenljivke int, bo tudi povprečje int (10, ne 10.0). Če želiš decimalno povprečje, enega operandov pretvori v double ali pa deli s 3.0.",
  starter: starter(9),
  solution: `import java.util.Scanner;

class Naloga9 {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Vpiši 3 števila: ");
        int a = sc.nextInt();
        int b = sc.nextInt();
        int c = sc.nextInt();
        double povprecje = (a + b + c) / 3.0;
        System.out.println("Povprečje treh števil " + a + ", " + b + " in " + c + " je " + povprecje + ".");
    }
}`,
  checks: [
    { l: "Prebere tri števila", re: "nextInt" },
    { l: "Izračuna povprečje", re: "/\\s*3" },
    { l: "Izpiše v pravilni obliki", re: "Povprečje" }
  ],
  hints: ["Če želiš decimalno povprečje, deli s 3.0 (double), ne s 3 (int).", "Celoštevilsko deljenje 10/3 da 3, ne 3.33!"]
},
{
  id: 10, section: "sprem", title: "Menjava vrednosti",
  desc: "Preberi dve celi števili, izpiši njuni vrednosti, nato zamenja njuni vrednosti med seboj, izračuna vsoto in izpiše rezultat v treh vrsticah:\n\nPred menjavo: a=5 in b=10.\nPo menjavi: a=10 in b=5.\nVsota 5+10=15.",
  theory: "Menjava dveh spremenljivk brez tretje spremenljivke: a = a + b; b = a - b; a = a - b; Ali pa z pomožno spremenljivko (lažje za razumevanje): int temp = a; a = b; b = temp;",
  starter: starter(10),
  solution: `import java.util.Scanner;

class Naloga10 {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Vpiši a in b: ");
        int a = sc.nextInt();
        int b = sc.nextInt();
        System.out.println("Pred menjavo: a=" + a + " in b=" + b + ".");
        int temp = a;
        a = b;
        b = temp;
        System.out.println("Po menjavi: a=" + a + " in b=" + b + ".");
        System.out.println("Vsota " + a + "+" + b + "=" + (a + b) + ".");
    }
}`,
  checks: [
    { l: "Prebere dve števili", re: "nextInt" },
    { l: "Zamenja vrednosti", re: "=" },
    { l: "Izpiše 'Pred menjavo' in 'Po menjavi'", re: "Pred menjavo" }
  ],
  hints: ["Najprej shrani vrednost a v začasno spremenljivko, nato a = b, nato b = temp.", "Ne pozabi izpisati vsote — to je tretja vrstica izpisa."]
},
{
  id: 11, section: "sprem", title: "Izračun letnic — rojstni dan",
  desc: "Program vpraša po imenu, letu rojstva in letu, ki je trenutno. Izpiše:\n\nKako ti je ime? Jaka\nVnesi svoje leto rojstva: 2000\nKaterega leta smo letos? 2015\nIzpis: Jaka, letos praznuješ svoj 15. rojstni dan. Čestitke.",
  theory: "Starost = trenutno_leto - leto_rojstva. Preproga aritmetika z branjem. Ime prebereš kot String, letnici kot int.",
  starter: starter(11),
  solution: `import java.util.Scanner;

class Naloga11 {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Kako ti je ime? ");
        String ime = sc.next();
        System.out.print("Vnesi svoje leto rojstva: ");
        int rojstvo = sc.nextInt();
        System.out.print("Katerega leta smo letos? ");
        int leto = sc.nextInt();
        int starost = leto - rojstvo;
        System.out.println(ime + ", letos praznuješ svoj " + starost + ". rojstni dan. Čestitke.");
    }
}`,
  checks: [
    { l: "Prebere ime, leto rojstva in trenutno leto", re: "next" },
    { l: "Izračuna starost", re: "-" },
    { l: "Izpiše čestitko", re: "rojstni dan" }
  ],
  hints: ["Starost = trenutno leto - leto rojstva.", "Če ime vsebuje presledek, uporabi sc.nextLine() namesto sc.next()."]
},
{
  id: 12, section: "sprem", title: "Pretvorba čevljev in palcev",
  desc: "Pretvori razdaljo v čevljih (cevljih) in palcih v centimetre. 1 čevelj = 12 palcev, 1 palec = 2.54 cm. Izpiši:\n\n10 cevljev in 23 palcev je 363.22 cm.",
  theory: "Skupaj palcev = cevlji * 12 + palci. Cm = skupaj_palcev * 2.54. Preberi cevlje kot int/cdouble in palce, izračunaj.",
  starter: starter(12),
  solution: `import java.util.Scanner;

class Naloga12 {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Vpiši število čevljev: ");
        int cevlji = sc.nextInt();
        System.out.print("Vpiši število palcev: ");
        int palci = sc.nextInt();
        double cm = (cevlji * 12.0 + palci) * 2.54;
        System.out.println(cevlji + " cevljev in " + palci + " palcev je " + cm + " cm.");
    }
}`,
  checks: [
    { l: "Prebere cevlje in palce", re: "next" },
    { l: "Pravilna pretvorba (x12, x2.54)", re: "12" },
    { l: "Izpiše rezultat v cm", re: "cm" }
  ],
  hints: ["1 čevelj = 12 palcev, torej cevlji * 12 + palci = skupaj palcev.", "Pomnoži s 2.54 za cm — uporabi double za natančnost."]
},
{
  id: 13, section: "sprem", title: "Pretvorba yardov",
  desc: "Pretvori dolžino iz yardov v centimetre (1 yard = 0.9144 m). Izpiši:\n\n5 yardov meri 4.572 m, kar je 457 cm. (centimetre zaokroži NAVZDOL na celo število)",
  theory: "Yardi → metri: y * 0.9144. Metri → cm: * 100. Zaokroževanje NAVZDOL (floor) ne da Math.floor() ali (int) preprosto cast — pazljivo: (int) 457.2 = 457, to je floor za pozitivna števila.",
  starter: starter(13),
  solution: `import java.util.Scanner;

class Naloga13 {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Vpiši število yardov: ");
        double y = sc.nextDouble();
        double m = y * 0.9144;
        int cm = (int) m * 100;
        System.out.println(y + " yardov meri " + m + " m, kar je " + cm + " cm.");
    }
}`,
  checks: [
    { l: "Prebere yardove", re: "nextDouble" },
    { l: "Pretvori v metre (x0.9144)", re: "0\\.9144" },
    { l: "Zaokroži navzdol na cela cm", re: "\\(int\\)|floor" }
  ],
  hints: ["(int) cast odreže decimalni del — to je 'zaokrožitev navzdol' za pozitivna števila.", "Math.floor() vrne double, (int) vrne int — izberi, kar potrebuješ."]
},
{
  id: 14, section: "sprem", title: "Podražitev izdelka",
  desc: "Preberi ceno izdelka, odstotek podražitve in naziv izdelka ter izračunaj novo ceno. Izpiši:\n\nČokoladica, ki je stala 20€, se je po 10% podražitvi podražila za 2€ in stane sedaj 22€.",
  theory: "Nova cena = stara * (1 + odstotek/100). Podražitev = nova - stara. Preberi ceno kot double, odstotek kot int/double, naziv kot String.",
  starter: starter(14),
  solution: `import java.util.Scanner;

class Naloga14 {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Vpiši naziv izdelka: ");
        String naziv = sc.next();
        System.out.print("Vpiši staro ceno: ");
        double cena = sc.nextDouble();
        System.out.print("Vpiši odstotek podražitve: ");
        double odstotek = sc.nextDouble();
        double novaCena = cena * (1 + odstotek / 100.0);
        double podrazitev = novaCena - cena;
        System.out.println(naziv + ", ki je stala " + cena + "€, se je po " + odstotek + "% podražitvi podražila za " + podrazitev + "€ in stane sedaj " + novaCena + "€.");
    }
}`,
  checks: [
    { l: "Prebere naziv, ceno in odstotek", re: "next" },
    { l: "Izračuna novo ceno", re: "\\*" },
    { l: "Izpiše podražitev in novo ceno", re: "sedaj" }
  ],
  hints: ["Odstotek/100.0 da decimalno vrednost (0.10 ne 0).", "Nova cena = stara * (1 + odstotek/100)."]
},
{
  id: 15, section: "sprem", title: "Obrat treščenega števila",
  desc: "Obrni tromestno prebrano število (npr. 731 → 137), ga pomnoži s 100 in izpiši:\n\nObrat števila 731 je število 137. Zmnožek je enak številu 13700.",
  theory: "Tromestno število abc = a*100 + b*10 + c. Enota postane stotica, desetica ostane, stotica postone enica. Lahko razložiš število na števke z / in % ali pa uporabiš String in obrni vrstni znakov.",
  starter: starter(15),
  solution: `import java.util.Scanner;

class Naloga15 {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Vpiši tromestno število: ");
        int n = sc.nextInt();
        int a = n / 100;        // stotice
        int b = (n / 10) % 10; // desetice
        int c = n % 10;         // enice
        int obrat = c * 100 + b * 10 + a;
        System.out.println("Obrat števila " + n + " je število " + obrat + ". Zmnožek je enak številu " + (obrat * 100) + ".");
    }
}`,
  checks: [
    { l: "Prebere tromestno število", re: "nextInt" },
    { l: "Razloži na števke ali obrne", re: "%\\s*10" },
    { l: "Izpiše obrat in zmnožek", re: "Zmnožek" }
  ],
  hints: ["Enice dobiš z n % 10, desetice z (n/10) % 10, stotice z n / 100.", "Obrat = enice*100 + desetice*10 + stotice."]
},
{
  id: 16, section: "sprem", title: "Vsota števk štirimestnega števila",
  desc: "Preberi štirimestno število in izpiši vsoto vseh števk:\n\nŠtirimestno število 1234 ima vsoto števk enako 10.\n\nČe število ni štirimestno, javi: \"Stevilo ni štirimestno.\" (število je 4-mestno, ko je večje od 999 in manjše od 10000)",
  theory: "Štiri števke: tisočice = n/1000, stotice = (n/100)%10, desetice = (n/10)%10, enice = n%10. Preveri pogoj: n >= 1000 && n <= 9999. Uporabi if-stavek za napako.",
  starter: starter(16),
  solution: `import java.util.Scanner;

class Naloga16 {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Vpiši štirimestno število: ");
        int n = sc.nextInt();
        if (n >= 1000 && n <= 9999) {
            int t = n / 1000;
            int s = (n / 100) % 10;
            int d = (n / 10) % 10;
            int e = n % 10;
            System.out.println("Štirimestno število " + n + " ima vsoto števk enako " + (t + s + d + e) + ".");
        } else {
            System.out.println("Stevilo ni štirimestno.");
        }
    }
}`,
  checks: [
    { l: "Prebere število", re: "nextInt" },
    { l: "Preveri, ali je 4-mestno", re: "1000|9999" },
    { l: "Izračuna vsoto števk", re: "%" },
    { l: "Obravnava napako pri vnosu", re: "ni štirimestno" }
  ],
  hints: ["if (n >= 1000 && n <= 9999) { ... } else { ... }", "Vsako števko loči z / in % kombinacijo."]
},
{
  id: 17, section: "sprem", title: "Podražitev bencina",
  desc: "Bencin se je podražil za 0,2 €. Pred podražitvijo (1,17 €) smo za poln tank plačali 40,5 €. Izračunaj novo ceno tanka, zaokroženo na 2 decimalki. Branje ni potrebno. Namig: cena × 100 → Math.round() → ÷ 100.0.",
  theory: "Nova cena tanka = 40.5 * (nova cena litra / stara cena litra) = 40.5 * (1.37 / 1.17). Za okroževanje na 2 decimalki: Math.round(x * 100) / 100.0. Uporabi konstanto za staro in novo ceno, ker branje ni potrebno.",
  starter: starter(17),
  solution: `class Naloga17 {
    public static void main(String[] args) {
        double staraCena = 1.17;
        double novaCenaLitra = staraCena + 0.2;
        double tanksCena = 40.5;
        double novo = tanksCena * novaCenaLitra / staraCena;
        double zaokroženo = Math.round(novo * 100) / 100.0;
        System.out.println("Po podražitvi bomo za poln tank plačali " + zaokroženo + " €.");
    }
}`,
  checks: [
    { l: "Uporabi Math.round", re: "Math\\.round" },
    { l: "Zaokroži na 2 decimalki (x100, /100.0)", re: "100" },
    { l: "Izračuna novo ceno", re: "1\\.37|staraCena" }
  ],
  hints: ["Math.round(novo * 100) / 100.0 — pomnoži, zaokroži, deli.", "Nova cena litra = 1.17 + 0.2 = 1.37."]
},
{
  id: 18, section: "sprem", title: "Vsi po pet — vsota in povprečje",
  desc: "Trgovina 'Vsi po pet' zahteva natanko 5 izdelkov. Blagajnik vnese pet cen; program izpiše vsoto in povprečje:\n\nCena 1. izdelka: 2\n...\nVsota: 16.5€ Povprečje: 3.3",
  theory: "Preberi 5 cen (double), seštej v vsoto, izračunaj povprečje = vsota / 5. Izpiši v zahtevani obliki. Lahko uporabiš cikel za branje, ali pa 5 posebnih vnosov (preprosteje za začetek).",
  starter: starter(18),
  solution: `import java.util.Scanner;

class Naloga18 {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        double vsota = 0;
        for (int i = 1; i <= 5; i++) {
            System.out.print("Cena " + i + ". izdelka: ");
            double cena = sc.nextDouble();
            vsota += cena;
        }
        double povprecje = vsota / 5;
        System.out.println("Vsota: " + vsota + "€ Povprečje: " + povprecje);
    }
}`,
  checks: [
    { l: "Prebere 5 cen", re: "nextDouble" },
    { l: "Izračuna vsoto", re: "\\+=" },
    { l: "Izračuna povprečje", re: "/\\s*5" },
    { l: "Izpiše oba rezultata", re: "Povprečje" }
  ],
  hints: ["for zanka prihrani 5 ponovljenih vrstic.", "vsota += cena je krajši zapis za vsota = vsota + cena."]
},
{
  id: 19, section: "sprem", title: "Časovna razlika",
  desc: "Preberi začetni in končni čas (uri in minute) ter izpiši razliko v urah in minutah. Začetni čas je pred končnim.\n\nVnesite začetno uro: 15\nVnesite začetno minuto: 50\nVnesite končno uro: 18\nVnesite končno minuto: 30\nČasovna razlika znaša 2 h 40 min.",
  theory: "Pretvori oba časa v minute od polnoči: minute = ure*60 + minute. Razlika = končne_minute - začetne_minute. Potem razlika razdeli nazaj: razlika_UR = razlika/60, razlika_MINUTE = razlika%60. Lahko tudi preprosto: ure_razlika = abs(končna - začetna)... ampak minute lahko 'posodijo' uro, zato je pretvarjanje v skupne minute najvarnejše.",
  starter: starter(19),
  solution: `import java.util.Scanner;

class Naloga19 {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Vnesite začetno uro: ");
        int u1 = sc.nextInt();
        System.out.print("Vnesite začetno minuto: ");
        int m1 = sc.nextInt();
        System.out.print("Vnesite končno uro: ");
        int u2 = sc.nextInt();
        System.out.print("Vnesite končno minuto: ");
        int m2 = sc.nextInt();
        int razlika = (u2 * 60 + m2) - (u1 * 60 + m1);
        int ure = razlika / 60;
        int minute = razlika % 60;
        System.out.println("Časovna razlika znaša " + ure + " h " + minute + " min.");
    }
}`,
  checks: [
    { l: "Prebere 4 vrednosti (uri in minute)", re: "nextInt" },
    { l: "Pretvori v skupne minute", re: "\\*\\s*60" },
    { l: "Izpiše razliko v h in min", re: "%\\s*60" }
  ],
  hints: ["Skupne minute = ure*60 + minute — tako primerjaš ure in minute kot število minut od polnoči.", "razlika/60 da cele ure, razlika%60 preostale minute."]
},

// ============ RAZDELEK 3: MATH ============
{
  id: 20, section: "math", title: "Razred Math — raziskava",
  desc: "Poišči dokumentacijo o razredu Math (https://docs.oracle.com/javase/8/docs/api/java/lang/Math.html) in preglej spisek vgrajenih funkcij. Ta naloga je raziskovalna — preglej dokumentacijo in si zapiši 5 najpomembnejših metod.",
  theory: "Razred Math (vse statično, ni objektov): Math.abs(x) — absolutna vrednost; Math.max(a,b)/Math.min(a,b) — večji/manjši; Math.pow(a,b) — potenca; Math.sqrt(x) — kvadratni koren; Math.round(x) — zaokroževanje na najbližje celo; Math.floor/ceil — zaokrožitev navzdol/navzgor; Math.PI = 3.14159...; Math.random() — naključno število [0,1).",
  starter: `// Raziskovalna naloga — preglej https://docs.oracle.com/javase/8/docs/api/java/lang/Math.html
// Spodaj napiši 5 metod razreda Math, ki jih boš uporabljal, in kratko razlago vsake.

class Naloga20 {
    public static void main(String[] args) {
        // 1. Math.abs() - ...
        // 2. Math.max() - ...
        // 3. ...
    }
}`,
  solution: `class Naloga20 {
    public static void main(String[] args) {
        // 1. Math.abs(x)      - absolutna vrednost: |-13| = 13
        // 2. Math.max(a, b)   - večje od dveh števil
        // 3. Math.min(a, b)   - manjše od dveh števil
        // 4. Math.pow(a, b)   - potenca: a na b
        // 5. Math.sqrt(x)     - kvadratni koren
        // 6. Math.round(x)    - zaokroži na najbližje celo število
        // 7. Math.PI           - konstanta π = 3.14159...
        // 8. Math.random()     - naključno double [0.0, 1.0)
        System.out.println(Math.abs(-13));   // 13
        System.out.println(Math.max(3, 15)); // 15
        System.out.println(Math.pow(2, 10)); // 1024.0
        System.out.println(Math.round(3.14159 * 100) / 100.0); // 3.14
    }
}`,
  checks: [
    { l: "Omeniš vsaj 3 metode razreda Math", re: "Math\\." }
  ],
  hints: ["Odpri povezavo v brskalniku in preglej razdelek 'Method Summary'.", "Math je v paketu java.lang, zato ga ni treba uvažati."]
},
{
  id: 21, section: "math", title: "Krog in pravokotnik (Math.pow, Math.PI)",
  desc: "Preberi polmer in stranici a, b. Izračunaj in izpiši ploščino in obseg kroga (zaokroženo na 2 decimalki) ter ploščino pravokotnika. Uporabi Math.pow in Math.PI.\n\nPloščina kroga s polmerom 10 cm meri 314.16 cm², obseg pa meri 62.83 cm.",
  theory: "Ploščina kroga = π * r² (Math.PI * Math.pow(r, 2)). Obseg kroga = 2 * π * r. Ploščina pravokotnika = a * b. Zaokroževanje na 2 decimalki: Math.round(x * 100) / 100.0.",
  starter: starter(21),
  solution: `import java.util.Scanner;

class Naloga21 {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Vpiši polmer r: ");
        double r = sc.nextDouble();
        System.out.print("Vpiši stranici a in b: ");
        double a = sc.nextDouble();
        double b = sc.nextDouble();
        double ploscinaKroga = Math.PI * Math.pow(r, 2);
        double obsegKroga = 2 * Math.PI * r;
        double ploscinaPravokotnika = a * b;
        System.out.println("Ploščina kroga s polmerom " + r + " cm meri " + zaokroži(ploscinaKroga) + " cm², obseg pa meri " + zaokroži(obsegKroga) + " cm, ploščina pravokotnika je enaka " + ploscinaPravokotnika + " cm².");
    }
    static double zaokroži(double x) { return Math.round(x * 100) / 100.0; }
}`,
  checks: [
    { l: "Uporabi Math.PI", re: "Math\\.PI" },
    { l: "Uporabi Math.pow", re: "Math\\.pow" },
    { l: "Zaokroži na 2 decimalki", re: "Math\\.round" },
    { l: "Izračuna ploščino pravokotnika", re: "a\\s*\\*\\s*b" }
  ],
  hints: ["Math.pow(r, 2) = r². Lahko tudi r * r.", "Zaokroževanje: Math.round(x * 100) / 100.0"]
},
{
  id: 22, section: "math", title: "Enakostranični trikotnik",
  desc: "Preberi stranico a enakostraničnega trikotnika in izračunaj ploščino (na 4 decimalke) in obseg. Formulo za ploščino poišči na spletu: P = a² * √3 / 4.",
  theory: "Ploščina enakostraničnega trikotnika: P = (a² * √3) / 4. Uporabi Math.pow(a, 2) in Math.sqrt(3). Obseg = 3 * a. Zaokroži na 4 decimalke: Math.round(x * 10000) / 10000.0.",
  starter: starter(22),
  solution: `import java.util.Scanner;

class Naloga22 {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Vpiši stranico a: ");
        double a = sc.nextDouble();
        double ploscina = (Math.pow(a, 2) * Math.sqrt(3)) / 4;
        double obseg = 3 * a;
        System.out.println("Ploščina trikotnika je " + Math.round(ploscina * 10000) / 10000.0 + ", obseg pa " + obseg + ".");
    }
}`,
  checks: [
    { l: "Uporabi Math.sqrt ali Math.pow", re: "Math\\.(sqrt|pow)" },
    { l: "Pravilna formula za ploščino", re: "/\\s*4" },
    { l: "Zaokroži na 4 decimalke", re: "10000" }
  ],
  hints: ["√3 = Math.sqrt(3) ≈ 1.7320508...", "Zaokroževanje na 4 decimalke: Math.round(x * 10000) / 10000.0"]
},
{
  id: 23, section: "math", title: "Heronov obrazec",
  desc: "Ploščino trikotnika s stranicami a, b, c izračunaj po Heronovem obrazcu: P = √(s(s-a)(s-b)(s-c)), kjer je s = (a+b+c)/2. Izpiši ploščino, zaokroženo na eno decimalko.",
  theory: "Heronov obrazec deluje za POLJUBEN trikotnik (ne le enakostraničnega). Najprej izračunaj polobseg s = (a+b+c)/2, nato P = Math.sqrt(s*(s-a)*(s-b)*(s-c)). Zaokroži na 1 decimalko: Math.round(x*10)/10.0.",
  starter: starter(23),
  solution: `import java.util.Scanner;

class Naloga23 {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Vpiši stranice a, b, c: ");
        double a = sc.nextDouble(), b = sc.nextDouble(), c = sc.nextDouble();
        double s = (a + b + c) / 2;
        double ploscina = Math.sqrt(s * (s - a) * (s - b) * (s - c));
        System.out.println("Ploščina trikotnika je " + Math.round(ploscina * 10) / 10.0 + ".");
    }
}`,
  checks: [
    { l: "Uporabi Math.sqrt", re: "Math\\.sqrt" },
    { l: "Izračuna polobseg s", re: "/\\s*2" },
    { l: "Zaokroži na 1 decimalko", re: "Math\\.round" }
  ],
  hints: ["s = (a+b+c)/2 — to je POLobseg.", "Če je izraz pod korenom negativen, stranice ne tvorijo trikotnika — dodaj preverjanje, če hočeš."]
},

// ============ RAZDELEK 4: POGOJNI STAVKI ============
{
  id: 24, section: "pogoj", title: "Pozitivno ali negativno",
  desc: "Preberi število X in izpiši, ali je pozitivno ali negativno. Če je 0, izpiši: 'Vnesli smo število 0.'",
  theory: "if / else if / else — tri možnosti. if (x > 0) ... else if (x < 0) ... else ... — pazno: 0 ni niti pozitivno niti negativno, zato ga obravnaj kot ločen primer (else).",
  starter: starter(24),
  solution: `import java.util.Scanner;

class Naloga24 {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Vpiši število: ");
        int x = sc.nextInt();
        if (x > 0) {
            System.out.println("Število " + x + " je pozitivno.");
        } else if (x < 0) {
            System.out.println("Število " + x + " je negativno.");
        } else {
            System.out.println("Vnesli smo število 0.");
        }
    }
}`,
  checks: [
    { l: "Uporabi if-stavek", re: "\\bif\\s*\\(" },
    { l: "Uporabi else if", re: "else\\s+if" },
    { l: "Obravnavse primere (x>0, x<0, x==0)", re: ">\\s*0|<\\s*0" }
  ],
  hints: ["x > 0, x < 0, sicer (else) je 0.", "Pozor: 'else if' ni 'elseif' — mora biti narazen."]
},
{
  id: 25, section: "pogoj", title: "Absolutna vrednost",
  desc: "Izpiši absolutno vrednost vnesenega števila z uporabo Math.abs(x). Izpiši: 'Absolutna vrednost števila -13 je 13.' Nato isto reši BEZ uporabe Math.abs — z if-stavekom.",
  theory: "Math.abs(x) vrne |x|. Brez funkcije: if (x < 0) x = -x; — če je število negativno, ga pomnožiš z -1 (ali uporabiš -x). Izpiši OBE rešitvi v isti datoteki, kot zahteva naloga.",
  starter: starter(25),
  solution: `import java.util.Scanner;

class Naloga25 {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Vpiši število: ");
        int x = sc.nextInt();
        // Rešitev 1: Math.abs
        System.out.println("Absolutna vrednost števila " + x + " je " + Math.abs(x) + ".");
        // Rešitev 2: brez Math.abs, z if
        int y = x;
        if (y < 0) {
            y = -y;
        }
        System.out.println("Absolutna vrednost števila " + x + " je " + y + " (brez Math.abs).");
    }
}`,
  checks: [
    { l: "Uporabi Math.abs", re: "Math\\.abs" },
    { l: "Uporabi if za alternativno rešitev", re: "\\bif\\s*\\(" },
    { l: "Obravnava negativna števila", re: "<\\s*0" }
  ],
  hints: ["-x je isto kot x * -1.", "Naloga zahteva OBE rešitvi — izpiši ju v istem programu."]
},
{
  id: 26, section: "pogoj", title: "Poštevanka (naključna vprašanja)",
  desc: "Program zastavi vprašanje iz poševtanke (dve naključni števili iz [0,9]). Uporabnik vpiše odgovor, program odgovori »Pravilno.« ali »Napačno.«",
  theory: "Math.random() vrne double [0, 1). Celo število iz [0,9] dobiš: (int)(Math.random() * 10). Dve števili, zmnožek, primerjava z odgovorom uporabnika. if (odg == a * b) ... else ...",
  starter: starter(26),
  solution: `import java.util.Scanner;

class Naloga26 {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int a = (int)(Math.random() * 10);
        int b = (int)(Math.random() * 10);
        System.out.println(a + " krat " + b + " = ?");
        System.out.print("Odgovor: ");
        int odgovor = sc.nextInt();
        if (odgovor == a * b) {
            System.out.println("Pravilno.");
        } else {
            System.out.println("Napačno.");
        }
    }
}`,
  checks: [
    { l: "Generira naključni števili", re: "Math\\.random" },
    { l: "Prebere odgovor", re: "nextInt" },
    { l: "Preveri pravilnost z if", re: "\\bif\\s*\\(" },
    { l: "Izpiše Pravilno/Napačno", re: "Pravilno|Napačno" }
  ],
  hints: ["(int)(Math.random() * 10) da celo število 0–9.", "== primerja vrednosti, != pomeni 'ni enako'."]
},
{
  id: 27, section: "pogoj", title: "Vstopnica v bazen",
  desc: "Polnoletni plačajo polno ceno, mladoletni pol cene. Preberi polno ceno in starost, izpiši ustrezno ceno vstopnice.",
  theory: "Polnoletnost v Sloveniji = 18 let. if (starost >= 18) → polna cena; else → cena / 2. Izpiši v obliki: 'Vstopnica zate, ki imaš X let stane Y€.'",
  starter: starter(27),
  solution: `import java.util.Scanner;

class Naloga27 {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Vpiši polno ceno: ");
        double cena = sc.nextDouble();
        System.out.print("Vpiši starost: ");
        int starost = sc.nextInt();
        double končnaCena;
        if (starost >= 18) {
            končnaCena = cena;
        } else {
            končnaCena = cena / 2;
        }
        System.out.println("Vstopnica zate, ki imaš " + starost + " let, stane " + končnaCena + "€.");
    }
}`,
  checks: [
    { l: "Prebere ceno in starost", re: "next" },
    { l: "Uporabi pogoj za polnoletnost (>= 18)", re: ">=\\s*18|18" },
    { l: "Izračuna končno ceno", re: "/\\s*2" }
  ],
  hints: ["Polnoletnost = 18 let v Sloveniji.", "cena / 2 — pozor na celoštevilsko deljenje, če je cena int — uporabi double."]
},
{
  id: 28, section: "pogoj", title: "Janjin rojstni dan (prestopno leto)",
  desc: "Janja praznuje 29. 2. — če leto ni prestopno, praznuje 1. 3. Preveri, ali bo dano leto prestopno. Leto je prestopno, če je deljivo s 4 in NE s 100, ALI če je deljivo s 400.",
  theory: "Pogoj za prestopno leto: (leto % 4 == 0 && leto % 100 != 0) || leto % 400 == 0. Uporabi logična operatorja && (IN) in || (ALI). Pozor na prioritete: && se izvede pred ||, a za varnost uporabi oklepaje.",
  starter: starter(28),
  solution: `import java.util.Scanner;

class Naloga28 {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Vpiši leto: ");
        int leto = sc.nextInt();
        boolean prestopno = (leto % 4 == 0 && leto % 100 != 0) || (leto % 400 == 0);
        if (prestopno) {
            System.out.println("Leto " + leto + " je prestopno. Janja praznuje rojstni dan 29. 2.");
        } else {
            System.out.println("Leto " + leto + " ni prestopno. Janja praznuje rojstni dan 1. 3.");
        }
    }
}`,
  checks: [
    { l: "Uporabi % za preverjanje deljivosti", re: "%\\s*4" },
    { l: "Uporabi logična operatorja && in ||", re: "&&" },
    { l: "Pravilna logika prestopnega leta", re: "100|400" },
    { l: "if-stavek za izpis", re: "\\bif\\s*\\(" }
  ],
  hints: ["(leto % 4 == 0 && leto % 100 != 0) || leto % 400 == 0", "!= pomeni 'ni enako'. 1900 ni prestopno (deljivo s 100, ne s 400), 2000 JE prestopno (deljivo s 400)."]
},
{
  id: 29, section: "pogoj", title: "Največje število (Math.max)",
  desc: "Preberi tri števila in izpiši največje. Uporabi Math.max(). Izpiši: 'Največje število izmed prebranih števil 3, 15 in 2 je 15.'",
  theory: "Math.max(a, b) vrne večjega. Za tri števila: Math.max(a, Math.max(b, c)) — gnezdenje. Lahko tudi z if, a naloga zahteva Math.max().",
  starter: starter(29),
  solution: `import java.util.Scanner;

class Naloga29 {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Vpiši 3 števila: ");
        int a = sc.nextInt(), b = sc.nextInt(), c = sc.nextInt();
        int max = Math.max(a, Math.max(b, c));
        System.out.println("Največje število izmed prebranih števil " + a + ", " + b + " in " + c + " je " + max + ".");
    }
}`,
  checks: [
    { l: "Uporabi Math.max", re: "Math\\.max" },
    { l: "Prebere tri števila", re: "nextInt" },
    { l: "Izpiše največje", re: "Največje" }
  ],
  hints: ["Math.max(a, Math.max(b, c)) — notranji max najprej primerja b in c.", "Lahko also uporabiš if, a naloga explicitly zahteva Math.max."]
},
{
  id: 30, section: "pogoj", title: "Najmanjše število (brez Math.min)",
  desc: "Preberi tri števila in izpiši najmanjše. Math.min() NI dovoljena — uporabi logični operator AND (&&) z if-stavekom.",
  theory: "if (a <= b && a <= c) → a je najmanjše; else if (b <= a && b <= c) → b; else → c. Uporabi && za kombiniranje dveh pogojev v enem if-staveku.",
  starter: starter(30),
  solution: `import java.util.Scanner;

class Naloga30 {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Vpiši 3 števila: ");
        int a = sc.nextInt(), b = sc.nextInt(), c = sc.nextInt();
        if (a <= b && a <= c) {
            System.out.println("Najmanjše število je " + a + ".");
        } else if (b <= a && b <= c) {
            System.out.println("Najmanjše število je " + b + ".");
        } else {
            System.out.println("Najmanjše število je " + c + ".");
        }
    }
}`,
  checks: [
    { l: "NE uporablja Math.min", re: "^((?!Math\\.min).)*$", "flags": "s" },
    { l: "Uporabi && (logični AND)", re: "&&" },
    { l: "Uporabi if-stavek", re: "\\bif\\s*\\(" }
  ],
  hints: ["a <= b && a <= c — a je najmanjše, če je manjše ali enako obema.", "Uporabi else if za druge možnosti."]
},
{
  id: 31, section: "pogoj", title: "Naraščajoče število?",
  desc: "Preberi tri cela števila in preveri, ali so v naraščajočem vrstnem redu (prvo < drugo < tretje). Izpiši DA ali NE. Uporabi &&.",
  theory: "if (a < b && b < c) → DA, else → NE. Preprost pogoj z logičnim AND. Naraščajoči pomeni strogo naraščajoč (a < b < c, ne a <= b).",
  starter: starter(31),
  solution: `import java.util.Scanner;

class Naloga31 {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Vpiši 3 števila: ");
        int a = sc.nextInt(), b = sc.nextInt(), c = sc.nextInt();
        if (a < b && b < c) {
            System.out.println("DA");
        } else {
            System.out.println("NE");
        }
    }
}`,
  checks: [
    { l: "Uporabi && ", re: "&&" },
    { l: "Pravilno preveri vrstni red (a<b<b<c)", re: "a\\s*<\\s*b" },
    { l: "Izpiše DA/NE", re: "DA|NE" }
  ],
  hints: ["a < b && b < c — obe pogoja morata veljati.", "Strogo naraščajoče: <, ne <=."]
},
{
  id: 32, section: "pogoj", title: "Meta kocke (simulacija)",
  desc: "Simuliraj 'grafično' predstavitev meta kocke za vsako možno generirano številko (1–6). Uporabi if in Math.random(). Za vsako piko nariči ('*') ustrezno razporeditev na zaslonu.",
  theory: "int kocka = (int)(Math.random() * 6) + 1 — števila 1–6. Nato if/else if veriga za vsako vrednost. Za 'grafiko' uporabi System.out.println z zvezdicami, ki predstavljajo pike na kocki (kot na igralnih kockah).",
  starter: starter(32),
  solution: `class Naloga32 {
    public static void main(String[] args) {
        int kocka = (int)(Math.random() * 6) + 1;
        System.out.println("Kocka je pokazala: " + kocka);
        if (kocka == 1) {
            System.out.println("-----");
            System.out.println("--*--");
            System.out.println("-----");
        } else if (kocka == 2) {
            System.out.println("*----");
            System.out.println("-----");
            System.out.println("----*");
        } else if (kocka == 3) {
            System.out.println("*----");
            System.out.println("--*--");
            System.out.println("----*");
        } else if (kocka == 4) {
            System.out.println("*---*");
            System.out.println("-----");
            System.out.println("*---*");
        } else if (kocka == 5) {
            System.out.println("*---*");
            System.out.println("--*--");
            System.out.println("*---*");
        } else {
            System.out.println("*---*");
            System.out.println("*---*");
            System.out.println("*---*");
        }
    }
}`,
  checks: [
    { l: "Generira število 1–6 z Math.random()", re: "Math\\.random" },
    { l: "Uporabi if/else if verigo", re: "else\\s+if" },
    { l: "Obravnava števke 1–6 z if/else verigo", re: "kocka\\s*==\\s*1" },
  ],
  hints: ["(int)(Math.random() * 6) + 1 — pomnoži s 6 za 0–5, +1 da 1–6.", "Za 'grafiko' nariši 3x3 mrežo zvezdic za vsako vrednost kocke."]
},
{
  id: 33, section: "pogoj", title: "Temperaturne kategorije",
  desc: "Na podlagi vnesene temperature zraka izpiši ustrezno besedilo:\n\n• < -9°C: 'Zelo zelo je hladno.'\n• -10 do 1°C: 'Zelo je hladno.'\n• 0 do 11°C: 'Hladno je.'\n• 10 do 16°C: 'Vreme je sveže.'\n• 15 do 26°C: 'Vreme je prijetno.'\n• 25 do 31°C: 'Vroče je.'\n• > 30°C: 'Zelo je vroče.'",
  theory: "if / else if veriga — pogoji se izvajajo vrstno, prvi izpolnjen prevlada. Ker se območja prekrivajo (npr. 10°C je hkrati 'hladno' in 'sveže'), moraš pravilno razporediti pogoje od najbolj ekstremnega proti zmernemu — ali pa uporabiti intervale, ki se ne prekrivajo. Preveri meje: < -9, >= -10 in <= 1, ...",
  starter: starter(33),
  solution: `import java.util.Scanner;

class Naloga33 {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Vpiši temperaturo (°C): ");
        double t = sc.nextDouble();
        if (t < -9) {
            System.out.println("Zelo zelo je hladno.");
        } else if (t <= 1) {
            System.out.println("Zelo je hladno.");
        } else if (t <= 11) {
            System.out.println("Hladno je.");
        } else if (t <= 16) {
            System.out.println("Vreme je sveže.");
        } else if (t <= 26) {
            System.out.println("Vreme je prijetno.");
        } else if (t <= 31) {
            System.out.println("Vroče je.");
        } else {
            System.out.println("Zelo je vroče.");
        }
    }
}`,
  checks: [
    { l: "Uporabi if/else if verigo", re: "else\\s+if" },
    { l: "Prekriva vseh 7 kategorij", re: "Zelo je vroče" },
    { l: "Pravilno obravnava meje", re: "<=|>=" }
  ],
  hints: ["Pogoje razporedi od najbolj toplega/hladnega navzdol — prvi izpolnjen pogoj zmagá.", "Ker se območja prekrivajo, uporabi < in <= pazljivo na meje."]
},
{
  id: 34, section: "pogoj", title: "Šolski uspeh (switch-case + if)",
  desc: "Preberi celo število (1–5) in spol dijaka (m/z). Izpiši uspeh glede na število (1=nezadosten, 2=zadosten, 3=dober, 4=prav dober, 5=odličen, drugo=napaka). Uporabi switch-case za število in if za spol.",
  theory: "switch-case preverja diskretne vrednosti — idealno za ocene 1–5. default obravnava napake. Za spol uporabi if (spol == 'm') — pazljivo: char se primerja z narekovaji za znak ('m'), ne z nizom (\"m\").",
  starter: starter(34),
  solution: `import java.util.Scanner;

class Naloga34 {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Vpiši oceno (1-5): ");
        int ocena = sc.nextInt();
        System.out.print("Vpiši spol (m/z): ");
        char spol = sc.next().charAt(0);
        String oblika;
        switch (ocena) {
            case 1: oblika = "nezadosten"; break;
            case 2: oblika = "zadosten"; break;
            case 3: oblika = "dober"; break;
            case 4: oblika = "prav dober"; break;
            case 5: oblika = "odličen"; break;
            default: oblika = "napaka pri vnosu"; break;
        }
        if (spol == 'z') {
            // ženski spol — dodaj končnico 'a'
            if (!oblika.equals("napaka pri vnosu")) {
                oblika = oblika + "a";
            }
        }
        System.out.println("Dijak/dijakinja ima oceno " + ocena + " — " + oblika + ".");
    }
}`,
  checks: [
    { l: "Uporabi switch-case", re: "\\bswitch\\s*\\(" },
    { l: "Uporabi case 1–5", re: "case\\s*[1-5]" },
    { l: "Uporabi default", re: "\\bdefault\\s*:" },
    { l: "Uporabi if za spol", re: "\\bif\\s*\\(" }
  ],
  hints: ["switch (ocena) { case 1: ... break; ... default: ... }", "char spol se primerja z 'm' (narekovaji za znak), ne z \"m\" (niz)."]
}
];

// ============================================================
//  KVIZI (drill) — hitra vprašanja
// ============================================================
const QUIZ = [
  { q: "Kateri tip spremenljivke hrani celo število?", opts: ["double", "int", "String", "boolean"], ans: 1, razlaga: "int = celo število, double = realno število, String = besedilo, boolean = resnica/laž." },
  { q: "Kako izpiše besedilo na zaslon?", opts: ["Console.Write()", "System.out.println()", "print()", "echo"], ans: 1, razlaga: "System.out.println() izpiše besedilo in doda novo vrstico." },
  { q: "Kaj je ubežni niz \\\" v Javi?", opts: ["Nova vrstica", "Tabulator", "Dvojni narekovaj znotraj niza", "Pika za nazaj"], ans: 2, razlaga: "\\\" ubegne narekovaj, da ga Java ne 'poje' — izpiše se dobesedni znak \"." },
  { q: "Kateri operator se uporabi za seštevanje?", opts: ["*", "+", "-", "/"], ans: 1, razlaga: "+ je operator za seštevanje (in združevanje besedil — concatenation)." },
  { q: "Kaj naredi Math.random() * 10?", opts: ["Vrne celo število 0–10", "Vrne double 0–10, ga pretvoriš z (int) v 0–9", "Vrne 10 naključnih števil", "Napako"], ans: 1, razlaga: "Math.random() vrne [0,1). krat 10 da [0,10), (int) odreže decimalni del → 0–9." },
  { q: "Kaj izpiše 10 / 3 v Javi, če sta obe spremenljivki int?", opts: ["3.33", "3", "3.0", "Napaka"], ans: 1, razlaga: "Celoštevilsko deljenje 10/3 = 3 (odreže decimalni del). Za 3.33 moraš deliti s 3.0." },
  { q: "Kateri pogoj je pravilen za prestopno leto?", opts: ["leto % 4 == 0", "(leto % 4 == 0 && leto % 100 != 0) || leto % 400 == 0", "leto % 400 == 0", "leto % 100 == 0"], ans: 1, razlaga: "Prestopno je, če je deljivo s 4 in NE s 100, ALI če je deljivo s 400." },
  { q: "Kaj vrne Math.abs(-13)?", opts: ["-13", "13", "0", "Napaka"], ans: 1, razlaga: "Math.abs() vrne absolutno vrednost — razdaljo od 0, torej vedno nenegativno." },
  { q: "Kakšen je rezultat izraza true && false?", opts: ["true", "false", "0", "Napaka"], ans: 1, razlaga: "&& (IN) vrne true samo, če sta OBATA pogoja true. true && false = false." },
  { q: "Kaj naredi switch-case, če ni ujema case?", opts: ["Napaka", "Izvede default", "Program ustavi", "Nodes"], ans: 1, razlaga: "default se izvede, ko noben case ne ustrega. Če default-a ni, se nič ne izvede." },
  { q: "Kateri Scanner metod prebere celo število?", opts: ["sc.next()", "sc.nextInt()", "sc.nextLine()", "sc.read()"], ans: 1, razlaga: "nextInt() bere celo število, next() bere besedo do presledka, nextLine() bere celo vrstico." },
  { q: "Kaj izpiše System.out.println(5 + 3 + \"Hi\")?", opts: ["8Hi", "5 3 Hi", "Hi8", "Hi5 3"], ans: 0, razlaga: "Java izračuna 5 + 3 = 8 (int), nato združi z \"Hi\" → \"8Hi\". Številski + ima prednost pred String +." },
  { q: "Kaj je v Javi tip boolean?", opts: ["številski tip", "tip za resnično/laživo vrednost", "besedilo", "tip za decimalna števila"], ans: 1, razlaga: "booleanhrani samo true ali false — uporablja se za pogoje." },
  { q: "Kateri cikel se izvede, dokler je pogoj true?", opts: ["for", "while", "oba", "nobeden"], ans: 2, razlaga: "for in while osta ekvivalentna — for je boljši, ko vemo število ponovitev, while ko ne." },
  { q: "Kaj pomeni operator %?", opts: ["deljenje", "moc", "ostanek pri deljenju (modulo)", "procetno"], ans: 2, razlaga: "% vrne ostanek: 10 % 3 = 1, 7 % 2 = 1. Uporablja se za preverjanje sodosti/lihosti in ločevanja števk." },
  { q: "Kateri del main headerja pove, da metoda NE vrača ničesar?", opts: ["public", "static", "void", "String[]"], ans: 2, razlaga: "void pomeni 'prazno' — metoda ne vrača vrednosti. main je vedno void." },
  { q: "Zakaj mora biti main static?", opts: ["ker tako zahteva slovnica", "ker ga JVM pokliče brez ustvarjanja objekta razreda", "ker je tako krajše", "ni pomembno"], ans: 1, razlaga: "static pomeni, da metoda pripada razredu, ne objektu — JVM ga lahko pokliče, še preden obstaja kakšen objekt." },
  { q: "Kaj je tip argumenta args v main headerju?", opts: ["eno besedilo (String)", "polje besedil (String[])", "celo število (int)", "Scanner"], ans: 1, razlaga: "String[] args je POLJE nizov — argumenti, ki jih pošlješ programu iz terminala (ukazne vrstice)." }
];