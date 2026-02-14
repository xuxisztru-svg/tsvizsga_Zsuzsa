import { getCategoryByElo } from "../models/category.js";
import { ChessFestival } from "./chessfestival.js";
import { Event } from "./event.js";
// A Sakkfesztivál interface alá tartozó Verseny osztály és a különböző versenykategóriák, mint példányok létrehozása
export { ChessFestival };
export class Tournament extends Event {
    constructor(name, category, startDate, endDate, location) {
        super(name, startDate, endDate, location);
        this.players = new Map(); // FIDE ID alapján
        this.playersByName = new Map(); // Név alapján
        this.category = category;
    }
    getEventInfo() {
        return `Tournament: ${this.name}, Category: ${this.category.name}, Players: ${this.players.size}`;
    }
    addPlayer(player) {
        const playerCategory = getCategoryByElo(player.elo);
        if (playerCategory.name === this.category.name && player.registered === true) {
            this.players.set(player.fide_id_number, player);
            this.playersByName.set(player.name, player);
        }
        else if (playerCategory.name !== this.category.name) {
            console.log(`Player ${player.name} with ELO ${player.elo} belongs to ${playerCategory.name}, not ${this.category.name}.`);
        }
        else {
            console.log(`Player ${player.name} is not registered.`);
        }
    }
    // Játékos keresése név VAGY FIDE ID alapján - visszaadja a player-t és a tournament információt
    findPlayer(nameOrFideId) {
        let player;
        if (typeof nameOrFideId === 'number') {
            player = this.players.get(nameOrFideId);
        }
        else {
            player = this.playersByName.get(nameOrFideId);
        }
        if (player) {
            return {
                player: player,
                tournament: this.category.name // Tournament információ hozzáadása
            };
        }
        return undefined;
    }
    // Játékos eltávolítása név VAGY FIDE ID alapján
    removePlayer(nameOrFideId) {
        let player;
        if (typeof nameOrFideId === 'number') {
            // FIDE ID alapján
            player = this.players.get(nameOrFideId);
            if (player) {
                this.players.delete(nameOrFideId);
                this.playersByName.delete(player.name);
                console.log(`Player ${player.name} removed from tournament ${this.name}.`);
            }
            else {
                console.log(`Player with FIDE ID ${nameOrFideId} is not in tournament ${this.name}.`);
            }
        }
        else {
            // Név alapján
            player = this.playersByName.get(nameOrFideId);
            if (player) {
                this.players.delete(player.fide_id_number);
                this.playersByName.delete(nameOrFideId);
                console.log(`Player ${nameOrFideId} removed from tournament ${this.name}.`);
            }
            else {
                console.log(`Player ${nameOrFideId} is not in tournament ${this.name}.`);
            }
        }
    }
    // Összes játékos nevének listázása
    listPlayers() {
        return Array.from(this.playersByName.keys());
    }
    starting_rank_list() {
        const sortedPlayers = Array.from(this.players.values()).sort((a, b) => b.elo - a.elo);
        console.log(`Starting rank list for ${this.name} (${this.category.name}):`);
        sortedPlayers.forEach((player, index) => {
            console.log(`${index + 1}. ${player.name}, ${player.fide_id_number}, ${player.federation}, (ELO: ${player.elo})`);
        });
        return sortedPlayers;
    }
    // Összes játékos objektum listázása részletes információkkal
    getAllPlayers() {
        return Array.from(this.players.values());
    }
}
