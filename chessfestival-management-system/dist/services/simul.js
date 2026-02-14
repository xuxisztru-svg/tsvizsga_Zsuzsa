import { Event } from "./event.js";
// Szimultán esemény osztály
export class Simul extends Event {
    constructor(name, startDate, startTime, masterPlayer, maxParticipants, location) {
        super(name, startDate);
        this.participants = new Map();
        this.startTime = startTime;
        this.masterPlayer = masterPlayer;
        this.maxParticipants = maxParticipants;
        this.location = location;
    }
    // Absztrakt metódus implementálása
    getEventInfo() {
        return `Simul: ${this.name}, Master Player: ${this.masterPlayer}, Start: ${this.startTime}, Participants: ${this.participants.size}/${this.maxParticipants}`;
    }
    // Résztvevő hozzáadása (Player objektummal)
    addParticipant(player) {
        if (!player.registered) {
            console.log(`${player.name} is not registered for the tournament, cannot join simul: ${this.name}`);
            return;
        }
        if (this.participants.has(player.name)) {
            console.log(`${player.name} is already registered for simul: ${this.name}`);
            return;
        }
        if (this.participants.size < this.maxParticipants) {
            this.participants.set(player.name, player);
            console.log(`${player.name} registered for simul: ${this.name}`);
        }
        else {
            console.log(`Simul ${this.name} is full.`);
        }
    }
}
