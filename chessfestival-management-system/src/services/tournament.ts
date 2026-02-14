import { Player } from "../models/player.js";
import { Category, getCategoryByElo } from "../models/category.js";
import { Norm_Tournament_Player, A_Tournament_Player, B_Tournament_Player } from "../models/category.js";
import { ChessFestival } from "./chessfestival.js";
import { Event } from "./event.js";

// A Sakkfesztivál interface alá tartozó Verseny osztály és a különböző versenykategóriák, mint példányok létrehozása

export { ChessFestival };

export class Tournament extends Event {
    public players: Map<number, Player> = new Map();  // FIDE ID alapján
    public playersByName: Map<string, Player> = new Map();  // Név alapján
    public category: Category;

    constructor(name: string, category: Category, startDate: Date, endDate: Date, location?: string) {
        super(name, startDate, endDate, location);
        this.category = category;
    }
    
    getEventInfo(): string {
        return `Tournament: ${this.name}, Category: ${this.category.name}, Players: ${this.players.size}`;
    }

    addPlayer(player: Player): void {
        const playerCategory = getCategoryByElo(player.elo);
        if (playerCategory.name === this.category.name && player.registered === true) {
            this.players.set(player.fide_id_number, player);
            this.playersByName.set(player.name, player);
        } else if (playerCategory.name !== this.category.name) {
            console.log(`Player ${player.name} with ELO ${player.elo} belongs to ${playerCategory.name}, not ${this.category.name}.`);
        } else {
            console.log(`Player ${player.name} is not registered.`);
        }
    }

    // Játékos keresése név VAGY FIDE ID alapján - visszaadja a player-t és a tournament információt
    findPlayer(nameOrFideId: string | number): { player: Player; tournament: string } | undefined {
        let player: Player | undefined;
        
        if (typeof nameOrFideId === 'number') {
            player = this.players.get(nameOrFideId);
        } else {
            player = this.playersByName.get(nameOrFideId);
        }
        
        if (player) {
            return {
                player: player,
                tournament: this.category.name  // Tournament információ hozzáadása
            };
        }
        
        return undefined;
    }

    // Játékos eltávolítása név VAGY FIDE ID alapján
    removePlayer(nameOrFideId: string | number): void {
        let player: Player | undefined;
        
        if (typeof nameOrFideId === 'number') {
            // FIDE ID alapján
            player = this.players.get(nameOrFideId);
            if (player) {
                this.players.delete(nameOrFideId);
                this.playersByName.delete(player.name);
                console.log(`Player ${player.name} removed from tournament ${this.name}.`);
            } else {
                console.log(`Player with FIDE ID ${nameOrFideId} is not in tournament ${this.name}.`);
            }
        } else {
            // Név alapján
            player = this.playersByName.get(nameOrFideId);
            if (player) {
                this.players.delete(player.fide_id_number);
                this.playersByName.delete(nameOrFideId);
                console.log(`Player ${nameOrFideId} removed from tournament ${this.name}.`);
            } else {
                console.log(`Player ${nameOrFideId} is not in tournament ${this.name}.`);
            }
        }
    }

    // Összes játékos nevének listázása
    listPlayers(): string[] {
        return Array.from(this.playersByName.keys());
    }

    starting_rank_list(): Player[] {
        const sortedPlayers = Array.from(this.players.values()).sort((a, b) => b.elo - a.elo);
        console.log(`Starting rank list for ${this.name} (${this.category.name}):`);
        sortedPlayers.forEach((player, index) => {
            console.log(`${index + 1}. ${player.name}, ${player.fide_id_number}, ${player.federation}, (ELO: ${player.elo})`);
        });
        return sortedPlayers;
    }

  
    
    // Összes játékos objektum listázása részletes információkkal
    getAllPlayers(): Player[] {
        return Array.from(this.players.values());
    }
  
   /*   // Ranglista exportálása formázott string-be
    // ================================================
    exportRankingList(): string {
        // Játékosok rendezése ELO szerint csökkenő sorrendben
        const sortedPlayers = Array.from(this.players.values()).sort((a, b) => b.elo - a.elo);
        
        // Fejléc információk összeállítása
        let output = `=== Starting Rank List ===\n`;
        output += `Tournament: ${this.name}\n`;
        output += `Category: ${this.category.name}\n`;
        output += `Date: ${this.startDate.toLocaleDateString()} - ${this.endDate?.toLocaleDateString() || 'N/A'}\n`;
        output += `Location: ${this.location}\n`;
        output += `Total Players: ${sortedPlayers.length}\n\n`;
        
        // Táblázat fejléc
        output += `Rank | Name                           | ELO\n`;
        output += `-----|--------------------------------|------\n`;
        
        // Játékosok hozzáadása a táblázathoz
        sortedPlayers.forEach((player, index) => {
            const rank = String(index + 1).padStart(4);  // Rangsor jobbra igazítva
            const name = player.name.padEnd(30);         // Név balra igazítva, 30 karakter széles
            const elo = String(player.elo).padStart(4);  // ELO jobbra igazítva
            output += `${rank} | ${name} | ${elo}\n`;
        });
        
        return output;
    } */ 


}