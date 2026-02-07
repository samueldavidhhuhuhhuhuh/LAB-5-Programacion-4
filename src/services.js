class Care {
    performCare(pet) {
        throw new Error("Metodo 'performCare' debe ser implementado");
    }
}

class BasicCare extends Care {
    performCare(pet) {
        return `Realizando cuidado básico (baño) a ${pet.name}.`;
    }
}

class SpecialCare extends Care {
    performCare(pet) {
        return `Realizando cuidado especial (médico) a ${pet.name}.`;
    }
}

 
class Customer {
    constructor(name) {
        this.name = name;
    }

    getCustomerInfo() {
        return `Cliente: ${this.name}`;
    }
}

module.exports = { Care, BasicCare, SpecialCare, Customer };