class Persistence {
    save(pet) {
        throw new Error("Save no implementado");
    }
}

class InMemoryPersistence extends Persistence {
    constructor() {
        super();
        this.storage = []; // Alineado con las pruebas de Jest
    }

    save(pet) {
        this.storage.push(pet);
        return "Guardado en memoria.";
    }
}

class FilePersistence extends Persistence {
    save(pet) {
        return `Guardando a ${pet.name} en pets.json...`;
    }
}

class PetStore {
    constructor(persistence) {
        this.persistence = persistence;
    }

    addPet(pet) {
        this.persistence.save(pet);
    }

    getPetInfo(pet) {
        if (!pet) return "Mascota no disponible.";
        return `${pet.name} (${pet.species}), Edad: ${pet.age}`;
    }
}

module.exports = { Persistence, InMemoryPersistence, FilePersistence, PetStore };