import { Player } from "./player.js";

// Játékosok adatbázis
export const players = [
    new Player(
        "Anand, Viswanathan",
        1,
        true,
        5000017,
        "IND",
        "vishi_a@example.com",
        new Date("1969-12-11"),
        2750,
        "GM"
    ),

    new Player(
        "Carlsen, Magnus",
        2,
        false,
        1503014,
        "NOR",
        "magnus_c@example.com",
        new Date("1990-11-30"),
        2850,
        "GM"
    ),

    new Player(
        "Nakamura, Hikaru",
        3,
        true,
        2016192,
        "USA",
        "hikaru_n@example.com",
        new Date("1987-12-09"),
        2750,
        "GM"
    ),

    new Player(
        "Kiss, János",
        4,
        true,
        740000,
        "HUN",
        "janos_k@example.com",
        new Date("2000-05-15"),
        1850,
        ""
    ),

    new Player(
        "Polgár, Judit",
        5,
        true,
        700003,
        "HUN",
        "judit_p@example.com",
        new Date("1976-07-23"),
        2675,
        "GM"
    ),

    new Player(
        "Kovács, Péter",
        6,
        true,
        740123,
        "HUN",
        "peter_k@example.com",
        new Date("1995-03-15"),
        2250,
        "IM"
    ),

    new Player(
        "Nagy, Anna",
        7,
        true,
        740456,
        "HUN",
        "anna_n@example.com",
        new Date("1998-08-22"),
        1950,
        "WIM"
    ),
    new Player(
        "Szabó, László",
        8,
        true,
        740789,
        "HUN",
        "laszlo_s@example.com",
        new Date("1992-06-10"),
        1750,
        ""
    ),

    new Player(
        "Mikhail, Tal",
        9,
        true,
        700001,
        "RUS",
        "mikhail_t@example.com",
        new Date("1936-11-09"),
        2700,
        "GM"
    ),

    new Player(
        "Garry, Kasparov",
        10,
        true,
        700002,
        "RUS",
        "garry_k@example.com",
        new Date("1963-04-13"),
        2850,
        "GM"
    ),

    new Player(
        "Robert James, Fischer",
        11,
        true,
        700004,
        "USA",
        "robert_f@example.com",
        new Date("1943-03-09"),
        2785,
        "GM"
    ),

    new Player(
        "Lékó, Péter",
        12,
        true,
        700005,
        "HUN",
        "peter_leko@example.com",
        new Date("1979-09-08"),
        2650,
        "GM"
    ),

    new Player(
        "Rapport, Richárd",
        13,
        true,
        700006,
        "HUN",
        "richard_rapport@example.com",
        new Date("1996-03-25"),
        2700,
        "GM"
    ),

    new Player(
        "Horváth, Csaba",
        14,
        true,
        740999,
        "HUN",
        "csaba_horvath@example.com",
        new Date("1980-05-02"),
        2199,
        "CM"
    ), 

    new Player(
        "Szemeti, Árpád",
        15,
        true,
        741000,
        "HUN",
        "szemeti_arpad@example.com",
        new Date("1974-02-07"),
        2000,
        "FM",
    ),

    new Player(
        "Csólig, Róbert",
        16,
        true,
        741001,
        "HUN",
        "robert_csolig@example.com",
        new Date("1978-11-14"),
        2100,
        "FM"
    ),
     
    new Player(
        "Kovács, Ádámm",
        17,
        true,
        741002,
        "HUN",
        "adam_kovacs@example.com",
        new Date("1995-07-20"),
        1900,
        ""
    ),

    new Player(
        "Szabó, Péter",
        18,
        true,
        741003,
        "HUN",
        "adam_szabo@example.com",
        new Date("1995-07-20"),
        1812,
        ""
    ),

    new Player(
        "Tóth, Péter",
        19,
        true,
        741004,
        "HUN",
        "peter_toth@example.com",
        new Date("1990-01-01"),
        1600,
        ""
    ),

    new Player(
        "Akóts, Gábor",
        20,
        true,
        741005,
        "HUN",
        "gabor_akots@example.com",
        new Date("1992-04-12"),
        2300,
        "FM"
    ),

    new Player(
        "Sipos, István",
        21,
        true,
        741006,
        "HUN",
        "istvan_sipos@example.com",
        new Date("1985-09-12"),
        2399,
        "IM"
    ),

    new Player(
        "Miklós, Orsó",
        22,
        true,
        741007,
        "HUN",
        "orso_miklos@example.com",
        new Date("1990-05-15"),
        2200,
        "IM"
    ),
];



// Játékosok név szerint (ha szükséges)
export const playersByName = new Map<string, Player>(
    players.map(p => [p.name, p])
);

// Játékosok FIDE ID szerint
export const playersByFideId = new Map<number, Player>(
    players.map(p => [p.fide_id_number, p])
);
