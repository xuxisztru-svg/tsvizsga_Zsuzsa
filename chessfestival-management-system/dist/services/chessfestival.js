import { Tournament } from "./tournament.js";
import { getCategoryByElo } from "../models/category.js";
// Class implementálja az interface-t
export class ChessFestival {
    constructor(name, startDate, endDate, chiefArbiter, location) {
        this.events = []; // A fesztivál tartalmaz különböző eventeket
        // Tournament manager inline objektum
        this.tournaments = {
            addPlayer: (player) => {
                if (!player.registered) {
                    console.log(`Player ${player.name} is not registered.`);
                    return;
                }
                const playerCategory = getCategoryByElo(player.elo);
                // Megkeresi a megfelelő Tournament-et az events között
                const tournament = this.events.find(event => event instanceof Tournament && event.category.name === playerCategory.name);
                if (tournament) {
                    tournament.addPlayer(player); // Tournament saját addPlayer metódusát hívja
                    console.log(`Player ${player.name} (ELO: ${player.elo}) automatically added to ${tournament.name}`);
                }
                else {
                    console.log(`No tournament found for category ${playerCategory.name}`);
                }
            }
        };
        this.name = name;
        this.startDate = startDate;
        this.endDate = endDate;
        this.chiefArbiter = chiefArbiter;
        this.location = location;
    }
    // Event hozzáadása a fesztiválhoz (általános)
    addEvent(event) {
        this.events.push(event);
        // Ha Tournament, akkor property-ként is tároljuk a neve alapján
        if (event instanceof Tournament) {
            if (event.category.name === "Norm_Tournament") {
                this.normTournament = event;
            }
            else if (event.category.name === "A_Tournament") {
                this.aTournament = event;
            }
            else if (event.category.name === "B_Tournament") {
                this.bTournament = event;
            }
        }
    }
    // Event törlése a fesztiválból
    deleteEvent(event) {
        this.events = this.events.filter(e => e !== event);
        if (event === this.normTournament)
            this.normTournament = undefined;
        if (event === this.aTournament)
            this.aTournament = undefined;
        if (event === this.bTournament)
            this.bTournament = undefined;
    }
    listAllEvents() {
        console.log(`Events at ${this.name}:`);
        this.events.forEach(event => {
            const endDateStr = event.endDate ? ` - ${event.endDate.toLocaleDateString()}` : '';
            console.log(`- ${event.name} (${event.startDate.toLocaleDateString()}${endDateStr})`);
        });
    }
    // Event információ lekérése
    getEventInfo(event) {
        return event.getEventInfo();
    }
    // Összes verseny listázása
    getTournaments() {
        return this.events.filter(event => event instanceof Tournament);
    }
}
