import { Player } from "../models/player.js";

// Típusőr függvény - ellenőrzi, hogy a játékos regisztrált-e
export function isRegistered(player: Player): player is Player {
    return player.registered === true;
}
