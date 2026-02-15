import { Player } from "./models/player.js";
import { getCategoryByElo, Norm_Tournament_Player, A_Tournament_Player, B_Tournament_Player, Category } from "./models/category.js";
import { Tournament } from "./services/tournament.js";
import { Festival, ChessFestival } from "./services/chessfestival.js";
import { Training } from "./services/training.js";
import { Simul } from "./services/simul.js";
import { players, playersByName, playersByFideId } from "./models/dataplayers.js";
import { isRegistered } from "./utils/typeguards.js";
import { LogMeal } from "./decorators/logaddition.js";
import {CulturalEvent} from "./services/culturalevent.js";
import { culturalParticipants } from "./models/dataparticipants.js";



const chessFestival = new ChessFestival(
    "XVIII. Tavaszi Sakk Fesztivál",
    new Date("2026-04-23"),
    new Date("2026-04-30"),
    "Zsuzsa Sztruhár dr., FIDE Arbiter",
    "Novotel Hotel, Budapest, Hungary"
);

const normTournament = new Tournament("Norm Tournament", new Norm_Tournament_Player(), new Date("2026-04-25"), new Date("2026-04-30"), "Novotel Hotel, Budapest, I. em. díszterem");
const aTournament = new Tournament("A Tournament", new A_Tournament_Player(), new Date("2026-04-23"), new Date("2026-04-30"), "Novotel Hotel, Budapest, II. em. díszterem");
const bTournament = new Tournament("B Tournament", new B_Tournament_Player(), new Date("2026-04-23"), new Date("2026-04-30"), "Novotel Hotel, Budapest, III. em. díszterem");
const training1 = new Training("Tactical Training", new Date("2026-04-27"), "10:00", "József, Pintér GM", "Wondrous Secrets of Chess Tactics", 60, "Novotel Hotel, Budapest, II. em. auditórium"); // 27-e egy szünnap a versenyen, ekkor sakkedzéseken, előadások és sakkszimultánon van lehetőség részt venni a regisztrált játékosoknak 
const simul1 = new Simul("Szimultán 100 játékossal", new Date("2026-04-27"), "15:00", "Judit, Polgár GM", 100, "Novotel Hotel, Budapest, fszt. Étterem ");
const culturalEvent1 = new CulturalEvent("Concert - My favourite Opera Arias", new Date("2026-04-28"), "18:00", 100, "Concert", "Mr. GM Lajos, Portisch", "Novotel Hotel, Budapest, I. em. díszterem");

// Versenyek hozzáadása a fesztiválhoz (mint event-ek)
chessFestival.addEvent(normTournament);
chessFestival.addEvent(aTournament);
chessFestival.addEvent(bTournament);
chessFestival.addEvent(training1);
chessFestival.addEvent(simul1);
chessFestival.addEvent(culturalEvent1);

chessFestival.listAllEvents();

chessFestival.getEventInfo(simul1);
chessFestival.getEventInfo(training1);


console.log("\n - AUTOMATIKUS JÁTÉKOS HOZZÁADÁS (ELO alapján) - \n");

// AUTOMATIKUS játékos hozzáadás - ELO alapján választ versenyt!
players.forEach(player => {
    chessFestival.tournaments.addPlayer(player);
});

// Kulturális esemény résztvevők hozzáadása
culturalParticipants.forEach(participant => {
    culturalEvent1.addParticipant(participant);
});



console.log("\n - Starting rank list of players in Norm Tournament - ");
chessFestival.normTournament?.starting_rank_list();

console.log("\n - Starting rank list of players in A Tournament - ");
chessFestival.aTournament?.starting_rank_list();

console.log("\n - Starting rank list of players in B Tournament - ");
chessFestival.bTournament?.starting_rank_list();

//chessFestival.getTournaments().forEach(t => t.starting_rank_list());

// Tesztelés: játékos törlése
console.log("\n - JÁTÉKOS TÖRLÉSE TESZT - ");
console.log("Carlsen törlése a Norm Tournament-ből...");
chessFestival.normTournament?.removePlayer("Magnus, Carlsen"); // Carlsen törlése a játékosok közül, mivel a verseny napján nem ért oda időben a helyszínre, és nem regisztrált be.  

console.log("\n - Ranglista Carlsen törlése után - ");
chessFestival.normTournament?.starting_rank_list();


// Tesztelés: ranglista exportálás formázott string-be
//  ------------------------------------------------
/* console.log("\n - RANGLISTA EXPORTÁLÁS - ");
const normRankingList = chessFestival.normTournament?.exportRankingList();
if (normRankingList) {
    console.log(normRankingList);
} */

// Tesztelés: játékos keresése
console.log("\n - Fesztivál információ - ");
console.log(`Név: ${chessFestival.name}`);
console.log(`Helyszín: ${chessFestival.location}`);
console.log(`Időpont: ${chessFestival.startDate.toLocaleDateString()} - ${chessFestival.endDate.toLocaleDateString()}`);
console.log(`Event-ek száma: ${chessFestival.events.length}`);

console.log("\n - Versenyek és játékosok - ");
chessFestival.getTournaments().forEach(t => console.log(t.getEventInfo()));

console.log("\n - Játékos keresés (FIDE ID: 5000017) - ");
const foundPlayer = normTournament.findPlayer(5000017);
if (foundPlayer) {
    console.log(`Találat: ${foundPlayer.player.name}, Verseny: ${foundPlayer.tournament}`);
}

console.log("\n - Játékos keresés (Név: Sipos, István) - ");
const foundPlayer2 = aTournament.findPlayer("Sipos, István");
if (foundPlayer2) {
    console.log(`Találat: ${foundPlayer2.player.name}, ELO: ${foundPlayer2.player.elo}, Verseny: ${foundPlayer2.tournament}`);
}

// Típusőr teszt: isRegistered() függvény használata
console.log("\n - TÍPUSŐR TESZT: isRegistered() - ");

const testPlayer1 = playersByFideId.get(5000017);  // Anand
const testPlayer2 = playersByName.get("Carlsen, Magnus");

if (testPlayer1) {
    console.log(`${testPlayer1.name} regisztrált? ${isRegistered(testPlayer1)}`);
}

if (testPlayer2) {
    console.log(`${testPlayer2.name} regisztrált? ${isRegistered(testPlayer2)}`);
}

// Csak regisztrált játékosok szűrése
const registeredPlayers = players.filter(isRegistered);
console.log(`\nÖsszes regisztrált játékos száma: ${registeredPlayers.length}`);
console.log("Regisztrált játékosok:");
registeredPlayers.forEach(p => console.log(`  - ${p.name}`));

// LogMeal dekorátor teszt
console.log("\n - DEKORÁTOR TESZT: @LogMeal - ");
const mealPlayers = ["Polgár, Judit", "Kovács, Péter", "Carlsen, Magnus"];
mealPlayers.forEach(name => {
    const player = playersByName.get(name);
    if (player) {
        player.mealRequest();
    }
});

// Lekérdezés: kik kértek étkezést?
console.log("\n - ÉTKEZÉST KÉRŐK - ");
const playersWithMeal = players.filter(p => p.requestedMeal);
console.log(`Összesen ${playersWithMeal.length} játékos kért étkezést:`);
playersWithMeal.forEach(p => console.log(`  - ${p.name}`));

// Tesztelés: kulturális esemény (koncert) résztvevői

console.log("\n - KULTURÁLIS ESEMÉNY RÉSZTVEVŐI - ");
culturalEvent1.listofParticipants().forEach(participant => {
    console.log(`  - ${participant.name} (${participant.email || "N/A"})`);
});

/* //import { Fiction, NonFiction } from "./models/category";
//import { Library } from "./services/libary";

const library = new Library();

// Kategóriák létrehozása
const fictionCategory = new Fiction("Fiction", "Novel");
const nonFictionCategory = new NonFiction("Non-Fiction", "History");

// Könyvek létrehozása a megfelelő kategóriával
const book1: Book = { 
  id: 1, 
  title: "The Great Gatsby", 
  author: "F. Scott Fitzgerald", 
  category: fictionCategory // Fiction példány
};

const book2: Book = { 
  id: 2, 
  title: "War and Peace", 
  author: "Leo Tolstoy", 
  category: fictionCategory // Esetleg másik kategória példányát is használhatnánk
};

// Kölcsönzők létrehozása
const borrower1: Borrower = { id: 1, name: "John Doe" };
const borrower2: Borrower = { id: 2, name: "Jane Doe" };

// Könyvek hozzáadása a könyvtárhoz
library.addBook(book1);
library.addBook(book2);

// Kölcsönzők hozzáadása a könyvtárhoz
library.addBorrower(borrower1);
library.addBorrower(borrower2);

// Könyvek kölcsönzése
library.borrowBook(1, 1); // John Doe kölcsönzi "The Great Gatsby"-t
library.borrowBook(2, 2); // Jane Doe kölcsönzi "War and Peace"-t

// Kölcsönzött könyvek listázása
console.log("Kölcsönzött könyvek:");
library.listBorrowedBooks().forEach(book => console.log(`- ${book.title} by ${book.author}`));

// Egy könyv visszavitel
library.returnBook(1);
console.log("Visszavitel után kölcsönzött könyvek:");
library.listBorrowedBooks().forEach(book => console.log(`- ${book.title} by ${book.author}`));

// Könyv keresése cím alapján
console.log("Keresés 'War' címszóra:");
library.findBooksByTitle("War").forEach(book => console.log(`- ${book.title} by ${book.author}`));

// Kölcsönző adatainak lekérdezése
console.log("Kölcsönző adatai (ID: 1):");
const borrowerDetails = library.getBorrowerDetails(1);
if (borrowerDetails) {
  console.log(`Név: ${borrowerDetails.name}`);
} */