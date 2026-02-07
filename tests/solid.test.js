const { Pet, Food, Toy } = require('../src/models');
const { BasicCare, SpecialCare, Customer } = require('../src/services');
const { PetStore, InMemoryPersistence } = require('../src/store');

describe('Pruebas de Principios SOLID - Pet Store', () => {
    
    test('SRP: La clase Pet debe instanciarse correctamente', () => {
        const pet = new Pet('Rex', 'Perro', 5);
        expect(pet.name).toBe('Rex');
        expect(pet.age).toBe(5);
    });

    test('OCP: Food y Toy deben extender de Product y mantener su lógica', () => {
        const food = new Food('Croquetas', 20, '2025-12-12');
        const toy = new Toy('Pelota', 10, 'Goma');
        expect(food.getProductInfo()).toContain('Croquetas');
        expect(toy.getProductInfo()).toContain('10');
    });

    test('LSP: BasicCare y SpecialCare deben ser intercambiables', () => {
        const pet = new Pet('Luna', 'Gato', 2);
        const basic = new BasicCare();
        const special = new SpecialCare();
        
        expect(basic.performCare(pet)).toContain('básico');
        expect(special.performCare(pet)).toContain('especial');
    });

    test('DIP: PetStore debe usar la persistencia inyectada', () => {
        const memory = new InMemoryPersistence();
        const store = new PetStore(memory);
        const pet = new Pet('Boby', 'Perro', 3);
        
        store.addPet(pet);
        expect(memory.storage.length).toBe(1);
        expect(memory.storage[0].name).toBe('Boby');
    });
});