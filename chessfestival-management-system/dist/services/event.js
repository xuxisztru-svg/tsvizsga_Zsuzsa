// Abstract class: Event - a fesztivál különböző eseményei
export class Event {
    constructor(name, startDate, endDate, location) {
        this.name = name;
        this.startDate = startDate;
        this.endDate = endDate;
        this.location = location || "N/A";
    }
    // Location getter - minden event típus örökli
    getLocation() {
        return this.location;
    }
}
