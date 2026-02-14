import { Event } from "./event.js";
import { Player } from "../models/player.js";

// Szimultán esemény osztály
export class Simul extends Event {
    public masterPlayer: string;
    public startTime: string;  // Kezdési időpont (pl. "14:00")
    private maxParticipants: number;
    public participants: Map<string, Player> = new Map(); 
    public location: string; // Helyszín

    constructor(name: string, startDate: Date, startTime: string, masterPlayer: string, maxParticipants: number, location: string) {
        super(name, startDate);  
        this.startTime = startTime;
        this.masterPlayer = masterPlayer;
        this.maxParticipants = maxParticipants;
        this.location = location;
    }

    // Absztrakt metódus implementálása
    getEventInfo(): string {
        return `Simul: ${this.name}, Master Player: ${this.masterPlayer}, Start: ${this.startTime}, Participants: ${this.participants.size}/${this.maxParticipants}`;
    }

    // Résztvevő hozzáadása (Player objektummal)
    addParticipant(player: Player): void {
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
        } else {
            console.log(`Simul ${this.name} is full.`);
        }
    }
}