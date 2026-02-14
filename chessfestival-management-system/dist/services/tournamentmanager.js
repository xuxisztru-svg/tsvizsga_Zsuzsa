import { getCategoryByElo } from "../models/category";
// TournamentManager: összes verseny kezelése és automatikus player hozzáadás
export class TournamentManager {
    constructor() {
        this.tournamentList = [];
    }
    // Verseny hozzáadása
    addTournament(tournament) {
        this.tournamentList.push(tournament);
    }
    // AUTOMATIKUS játékos hozzáadás - ELO alapján választ versenyt
    addPlayer(player) {
        if (!player.registered) {
            console.log(`Player ${player.name} is not registered.`);
            return;
        }
        const playerCategory = getCategoryByElo(player.elo);
        // Megkeresi a megfelelő Tournament-et
        const tournament = this.tournamentList.find(t => t.category.name === playerCategory.name);
        if (tournament) {
            tournament.addPlayer(player);
            console.log(`Player ${player.name} (ELO: ${player.elo}) automatically added to ${tournament.name}`);
        }
        else {
            console.log(`No tournament found for category ${playerCategory.name}`);
        }
    }
    // Összes verseny lekérdezése
    getAllTournaments() {
        return this.tournamentList;
    }
    // Verseny keresése név alapján
    getTournamentByName(name) {
        return this.tournamentList.find(t => t.name === name);
    }
}
