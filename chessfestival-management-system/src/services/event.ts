// Abstract class: Event - a fesztivál különböző eseményei
export abstract class Event {
    public name: string;
    public startDate: Date;
    public endDate?: Date;  // Opcionális - a Training-nek és a Szimultánnak nincs rá szüksége
    public location: string; // Helyszín hozzáadása minden eseményhez
    
    constructor(name: string, startDate: Date, endDate?: Date, location?: string) {
        this.name = name;
        this.startDate = startDate;
        this.endDate = endDate;
        this.location = location || "N/A";
    }
    
    // Location getter - minden event típus örökli
    getLocation(): string {
        return this.location;
    }
    
    // Absztrakt metódus - minden event típusnak implementálnia kell
    abstract getEventInfo(): string;
}
