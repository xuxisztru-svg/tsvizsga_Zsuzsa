import { Event } from "../services/event.js";
export class CulturalEvent extends Event {
    constructor(name, startDate, startTime, description, location, endDate) {
        super(name, startDate, endDate, location);
        this.description = description;
        this.startTime = startTime;
    }
}
