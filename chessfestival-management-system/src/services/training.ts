import { Event } from "./event.js";
import { Player } from "../models/player.js";

// Training esemény osztály
export class Training extends Event {
    public speaker: string;
    public topic: string;
    public startTime: string;  // Kezdési időpont (pl. "14:00")
    private maxParticipants: number;
    public participants: Map<string, Player> = new Map();  // név -> Player objektum
    public location: string; // Helyszín 
    
    constructor(name: string, startDate: Date, startTime: string, speaker: string, topic: string, maxParticipants: number, location: string) {
        super(name, startDate);  
        this.startTime = startTime;
        this.speaker = speaker;
        this.topic = topic;
        this.maxParticipants = maxParticipants;
        this.location = location;
    }
    
    // Absztrakt metódus implementálása
    getEventInfo(): string {
        return `Training: ${this.name}, Speaker: ${this.speaker}, Topic: ${this.topic}, Start: ${this.startTime}, Participants: ${this.participants.size}/${this.maxParticipants}`;
    }
    
    // Résztvevő hozzáadása (Player objektummal)
    addParticipant(player: Player): void {
        if (!player.registered) {
            console.log(`${player.name} is not registered for the tournament, cannot join training: ${this.name}`);
            return;
        }
        
        if (this.participants.has(player.name)) {
            console.log(`${player.name} is already registered for training: ${this.name}`);
            return;
        }
        
        if (this.participants.size < this.maxParticipants) {
            this.participants.set(player.name, player);
            console.log(`${player.name} registered for training: ${this.name}`);
        } else {
            console.log(`Training ${this.name} is full.`);
        }
    }

    // Résztvevők listázása Player objektumokként
    listofParticipants(): Player[] {
        return Array.from(this.participants.values());
    }

    getmaxParticipants(): number {
        return this.maxParticipants;
    }

    setmaxParticipants(newMax: number): void {
        if (newMax >= this.participants.size) {
            this.maxParticipants = newMax;
            console.log(`Max participants for training ${this.name} updated to ${newMax}`);
        } else {
            console.log(`Cannot set max participants to ${newMax} as there are already ${this.participants.size} registered.`);
        }
  }

}
