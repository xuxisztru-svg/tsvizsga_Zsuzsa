import { Event } from "../services/event.js";
// Kulturális esemény osztály
export class CulturalEvent extends Event {
    constructor(name, startDate, startTime, maxParticipants, description, performer, location, endDate) {
        super(name, startDate, endDate, location);
        this.participants = new Map(); // Módosítva Player-ről CulturalParticipant-ra
        this.performer = performer;
        this.description = description;
        this.startTime = startTime;
        this.maxParticipants = maxParticipants;
        this.location = location || "N/A";
    }
    // Abstract metódus implementálása
    getEventInfo() {
        return `CulturalEvent: ${this.name}, Date: ${this.startDate.toLocaleDateString()}, Time: ${this.startTime}, Location: ${this.location}, Description: ${this.description}, Performer: ${this.performer}`;
    }
    // Résztvevő hozzáadása - bárki regisztrálhat, nem csak regisztrált játékosok
    addParticipant(participant) {
        if (this.participants.has(participant.name)) {
            console.log(`${participant.name} is already registered for CulturalEvent: ${this.name}`);
            return;
        }
        if (this.participants.size < this.maxParticipants) {
            this.participants.set(participant.name, participant);
            console.log(`${participant.name} registered for CulturalEvent: ${this.name}`);
        }
        else {
            console.log(`CulturalEvent ${this.name} is full.`);
        }
    }
    // Résztvevők listázása CulturalParticipant objektumokként
    listofParticipants() {
        return Array.from(this.participants.values());
    }
    getmaxParticipants() {
        return this.maxParticipants;
    }
    setmaxParticipants(newMax) {
        if (newMax >= this.participants.size) {
            this.maxParticipants = newMax;
            console.log(`Max participants for CulturalEvent ${this.name} updated to ${newMax}`);
        }
        else {
            console.log(`Cannot set max participants to ${newMax} as there are already ${this.participants.size} registered.`);
        }
    }
}
