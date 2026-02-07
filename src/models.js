class Pet {
    constructor(name, species, age) {
        this.name = name;
        this.species = species;
        this.age = age;
    }
}

class Product {
    constructor(name, price) {
        this.name = name;
        this.price = price;
    }

    getProductInfo() {
        return `${this.name} - $${this.price}`;
    }
}

class Food extends Product {
    constructor(name, price, expirationDate) {
        super(name, price);
        this.expirationDate = expirationDate;
    }
}

class Toy extends Product {
    constructor(name, price, material) {
        super(name, price);
        this.material = material;
    }
}

module.exports = { Pet, Product, Food, Toy };