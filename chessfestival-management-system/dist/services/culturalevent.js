import { Event } from "../services/event.js";
export class CulturalEvent extends Event {
    constructor(name, startDate, startTime, description, performer, location, endDate) {
        super(name, startDate, endDate, location);
        this.performer = performer;
        this.description = description;
        this.startTime = startTime;
    }
    // Abstract metódus implementálása
    getEventInfo() {
        return `CulturalEvent: ${this.name}, Date: ${this.startDate.toLocaleDateString()}, Time: ${this.startTime}, Location: ${this.location}, Description: ${this.description}, Performer: ${this.performer}`;
    }
}
