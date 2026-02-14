import { Tournament } from "./tournament.js";
import { Event } from "./event.js";
import { Player } from "../models/player.js";
import { getCategoryByElo } from "../models/category.js";

// Interface: ChessFestival struktúra
export interface Festival {
    name: string;
    location: string;
    startDate: Date;
    endDate: Date;
}

// Class implementálja az interface-t
export class ChessFestival implements Festival {
    public name: string;
    public location: string;
    public startDate: Date;
    public endDate: Date;
    public chiefArbiter: string; // Főbíró neve (példányosítva)
    public events: Event[] = [];  // A fesztivál tartalmaz különböző eventeket
    
    // Versenyek mint property-k (opcionális)
    public normTournament?: Tournament;
    public aTournament?: Tournament;
    public bTournament?: Tournament;
    
    // Tournament manager inline objektum
    public tournaments = {
        addPlayer: (player: Player): void => {
            if (!player.registered) {
                console.log(`Player ${player.name} is not registered.`);
                return;
            }
            
            const playerCategory = getCategoryByElo(player.elo);
            
            // Megkeresi a megfelelő Tournament-et az events között
            const tournament = this.events.find(event => 
                event instanceof Tournament && event.category.name === playerCategory.name
            ) as Tournament;
            
            if (tournament) {
                tournament.addPlayer(player);  // Tournament saját addPlayer metódusát hívja
                console.log(`Player ${player.name} (ELO: ${player.elo}) automatically added to ${tournament.name}`);
            } else {
                console.log(`No tournament found for category ${playerCategory.name}`);
            }
        }
    };
    
    constructor(name: string, startDate: Date, endDate: Date, chiefArbiter: string, location: string) {
        this.name = name;
        this.startDate = startDate;
        this.endDate = endDate;
        this.chiefArbiter = chiefArbiter;
        this.location = location;
    }
    
    // Event hozzáadása a fesztiválhoz (általános)
    addEvent(event: Event): void {
        this.events.push(event);
        
        // Ha Tournament, akkor property-ként is tároljuk a neve alapján
        if (event instanceof Tournament) {
            if (event.category.name === "Norm_Tournament") {
                this.normTournament = event;
            } else if (event.category.name === "A_Tournament") {
                this.aTournament = event;
            } else if (event.category.name === "B_Tournament") {
                this.bTournament = event;
            }
        }
    }
    
    // Event törlése a fesztiválból
    deleteEvent(event: Event): void {
        this.events = this.events.filter(e => e !== event);
        if (event === this.normTournament) this.normTournament = undefined;
        if (event === this.aTournament) this.aTournament = undefined;
        if (event === this.bTournament) this.bTournament = undefined;
    }

      listAllEvents(): void {
        console.log(`Events at ${this.name}:`);
        this.events.forEach(event => {
            const endDateStr = event.endDate ? ` - ${event.endDate.toLocaleDateString()}` : '';
            console.log(`- ${event.name} (${event.startDate.toLocaleDateString()}${endDateStr})`);
        });
    }
    
    // Event információ lekérése
    getEventInfo(event: Event): string {
        return event.getEventInfo();
    }
    
    // Összes verseny listázása
    getTournaments(): Tournament[] {
        return this.events.filter(event => event instanceof Tournament) as Tournament[];
    }


}

