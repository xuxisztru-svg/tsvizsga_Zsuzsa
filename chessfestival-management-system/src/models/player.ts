import { getCategoryByElo } from "./category.js";
import { Category } from "./category.js";
import { LogMeal } from "../decorators/logaddition.js";

export class Player {
    public name: string;
    public pre_registration_id: number; //az előzetesen regisztrált játékosok sorszáma, a jelentkezés sorrendjében
    public registered: boolean; // Azon játékosok, akik meg is jelentek a verseny napján, a versenyhelyszínen és regisztrálták magukat
    public fide_id_number: number;
    public federation: string; // "federation", azaz a játékos sakkszövetségének nemzetisége, vagyis a játékos országának rövidítése, pl. HUN, RUS, IND
    private email: string;
    private birthDate: Date;
    public elo: number;
    public title?: string;
    public requestedMeal: boolean = false; // Étkezés igénylés
    
    constructor(
        name: string,
        pre_registration_id: number,
        registered: boolean,
        fide_id_number: number,
        federation: string,
        email: string,
        birthDate: Date,
        elo: number,
        title?: string
    ) {
        this.name = name;
        this.pre_registration_id = pre_registration_id;
        this.registered = registered;
        this.fide_id_number = fide_id_number;
        this.federation = federation;
        this.email = email;
        this.birthDate = birthDate;
        this.elo = elo;
        this.title = title;
    }
    
    // Getter: automatikusan a FIDE élő alapján számítja a kategóriát - nem lehet módosítani!
    get category(): Category {
        return getCategoryByElo(this.elo);
    }
    
    // Getter: automatikusan számítja az életkort a születési dátumból - ez általában a verseny végén lehet hasznos, a korosztályok szerinti díjak és különdíjak meghatározásához
    get age(): number {
        return new Date().getFullYear() - this.birthDate.getFullYear();
    }
    
    // Public getter metódusok a private mezőkhöz
    getEmail(): string {
        return this.email;
    }
    
    getBirthDate(): Date {
        return this.birthDate;
    }
    
    // További metódusok
    getPlayerInfo(): string {
        const category = getCategoryByElo(this.elo);
        return `Name: ${this.name}, FIDE ID: ${this.fide_id_number}, ELO: ${this.elo}, Category: ${category.name}`;
    }
    
    getPlayerCategory(): string {
        return getCategoryByElo(this.elo).name;
    }
    
    // Étkezés igénylés - LogMeal dekorátorral
    @LogMeal
    mealRequest(): void {
        this.requestedMeal = true;
        console.log(`  → ${this.name} étkezést igényelt`);
    }
  }




/*  const player1: Player = {
    name: "Anand, Viswanathan",
    pre_registration_id: 1,
    registered: true,
    fide_id_number: 5000017,
    email: "vishi_a@example.com",
    birthDate: new Date("1990-01-01"),
    elo: 2750
}; */

