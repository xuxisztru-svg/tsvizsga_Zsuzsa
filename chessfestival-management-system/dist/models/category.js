export class Category {
    constructor(name) {
        this.name = name;
    }
}
export class Norm_Tournament_Player extends Category {
    constructor() {
        super("Norm_Tournament");
    }
}
export class A_Tournament_Player extends Category {
    constructor() {
        super("A_Tournament");
    }
}
export class B_Tournament_Player extends Category {
    constructor() {
        super("B_Tournament");
    }
}
// Utility function: ELO alapján meghatározza a játékos kategóriáját
export function getCategoryByElo(elo) {
    if (elo >= 2400) {
        return new Norm_Tournament_Player();
    }
    else if (elo >= 2000) {
        return new A_Tournament_Player();
    }
    else {
        return new B_Tournament_Player();
    }
}
