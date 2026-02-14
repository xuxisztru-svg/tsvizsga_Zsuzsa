var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { getCategoryByElo } from "./category.js";
import { LogMeal } from "../decorators/logaddition.js";
export class Player {
    constructor(name, pre_registration_id, registered, fide_id_number, federation, email, birthDate, elo, title) {
        this.requestedMeal = false; // Étkezés igénylés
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
    get category() {
        return getCategoryByElo(this.elo);
    }
    // Getter: automatikusan számítja az életkort a születési dátumból - ez általában a verseny végén lehet hasznos, a korosztályok szerinti díjak és különdíjak meghatározásához
    get age() {
        return new Date().getFullYear() - this.birthDate.getFullYear();
    }
    // Public getter metódusok a private mezőkhöz
    getEmail() {
        return this.email;
    }
    getBirthDate() {
        return this.birthDate;
    }
    // További metódusok
    getPlayerInfo() {
        const category = getCategoryByElo(this.elo);
        return `Name: ${this.name}, FIDE ID: ${this.fide_id_number}, ELO: ${this.elo}, Category: ${category.name}`;
    }
    getPlayerCategory() {
        return getCategoryByElo(this.elo).name;
    }
    // Étkezés igénylés - LogMeal dekorátorral
    mealRequest() {
        this.requestedMeal = true;
        console.log(`  → ${this.name} étkezést igényelt`);
    }
}
__decorate([
    LogMeal
], Player.prototype, "mealRequest", null);
/*  const player1: Player = {
    name: "Anand, Viswanathan",
    pre_registration_id: 1,
    registered: true,
    fide_id_number: 5000017,
    email: "vishi_a@example.com",
    birthDate: new Date("1990-01-01"),
    elo: 2750
}; */
