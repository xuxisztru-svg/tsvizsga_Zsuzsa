import { Event } from "../services/event.js";
import { CulturalParticipant } from "../models/participant.js";

// Kulturális esemény osztály
export class CulturalEvent extends Event {
    public description: string; // Rövid leírás az eseményről
    public performer: string; // Az esemény előadója vagy fő attrakciója
    public startTime: string; // Kezdési időpont (pl. "18:00")
    private maxParticipants: number;
    public location: string; // Helyszín 
    public participants: Map<string, CulturalParticipant> = new Map(); // Módosítva Player-ről CulturalParticipant-ra

    constructor(name: string, startDate: Date, startTime: string, maxParticipants: number, description: string, performer: string, location?: string, endDate?: Date) {
        super(name, startDate, endDate, location);
        this.performer = performer;
        this.description = description;
        this.startTime = startTime;
        this.maxParticipants = maxParticipants;
        this.location = location || "N/A";
    }

    // Abstract metódus implementálása
    getEventInfo(): string {
        return `CulturalEvent: ${this.name}, Date: ${this.startDate.toLocaleDateString()}, Time: ${this.startTime}, Location: ${this.location}, Description: ${this.description}, Performer: ${this.performer}`;
    }

    
    // Résztvevő hozzáadása - bárki regisztrálhat, nem csak regisztrált játékosok
    addParticipant(participant: CulturalParticipant): void {
        if (this.participants.has(participant.name)) {
            console.log(`${participant.name} is already registered for CulturalEvent: ${this.name}`);
            return;
        }
        
        if (this.participants.size < this.maxParticipants) {
            this.participants.set(participant.name, participant);
            console.log(`${participant.name} registered for CulturalEvent: ${this.name}`);
        } else {
            console.log(`CulturalEvent ${this.name} is full.`);
        }
    }

    // Résztvevők listázása CulturalParticipant objektumokként
    listofParticipants(): CulturalParticipant[] {
        return Array.from(this.participants.values());
    }

    getmaxParticipants(): number {
        return this.maxParticipants;
    }

    setmaxParticipants(newMax: number): void {
        if (newMax >= this.participants.size) {
            this.maxParticipants = newMax;
            console.log(`Max participants for CulturalEvent ${this.name} updated to ${newMax}`);
        } else {
            console.log(`Cannot set max participants to ${newMax} as there are already ${this.participants.size} registered.`);
        }
  }

}
