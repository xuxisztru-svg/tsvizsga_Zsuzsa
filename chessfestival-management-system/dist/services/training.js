import { Event } from "./event.js";
// Training esemény osztály
export class Training extends Event {
    constructor(name, startDate, startTime, speaker, topic, maxParticipants, location) {
        super(name, startDate);
        this.participants = new Map(); // név -> Player objektum
        this.startTime = startTime;
        this.speaker = speaker;
        this.topic = topic;
        this.maxParticipants = maxParticipants;
        this.location = location;
    }
    // Absztrakt metódus implementálása
    getEventInfo() {
        return `Training: ${this.name}, Speaker: ${this.speaker}, Topic: ${this.topic}, Start: ${this.startTime}, Participants: ${this.participants.size}/${this.maxParticipants}`;
    }
    // Résztvevő hozzáadása (Player objektummal)
    addParticipant(player) {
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
        }
        else {
            console.log(`Training ${this.name} is full.`);
        }
    }
    // Résztvevők listázása Player objektumokként
    listofParticipants() {
        return Array.from(this.participants.values());
    }
    getmaxParticipants() {
        return this.maxParticipants;
    }
    setmaxParticipants(newMax) {
        if (newMax >= this.participants.size) {
            this.maxParticipants = newMax;
            console.log(`Max participants for training ${this.name} updated to ${newMax}`);
        }
        else {
            console.log(`Cannot set max participants to ${newMax} as there are already ${this.participants.size} registered.`);
        }
    }
}
