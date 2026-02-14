import { Event } from "../services/event.js";

export class CulturalEvent extends Event {
    public description: string; // Rövid leírás az eseményről
    public performer: string; // Az esemény előadója vagy fő attrakciója
    public startTime: string; // Kezdési időpont (pl. "18:00")

    constructor(name: string, startDate: Date, startTime: string, description: string, performer: string, location?: string, endDate?: Date) {
        super(name, startDate, endDate, location);
        this.performer = performer;
        this.description = description;
        this.startTime = startTime;
    }

    // Abstract metódus implementálása
    getEventInfo(): string {
        return `CulturalEvent: ${this.name}, Date: ${this.startDate.toLocaleDateString()}, Time: ${this.startTime}, Location: ${this.location}, Description: ${this.description}, Performer: ${this.performer}`;
    }

}