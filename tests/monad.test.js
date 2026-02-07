const { Maybe } = require('../src/monad');

describe('Pruebas de Programación Funcional - Monad Maybe', () => {
    
    test('Debe transformar datos cuando el valor existe', () => {
        const result = Maybe.of('rex')
            .map(name => name.toUpperCase())
            .getOrElse('Desconocido');
        
        expect(result).toBe('REX');
    });

    test('Debe manejar valores nulos sin lanzar errores (Safety)', () => {
        const result = Maybe.of(null)
            .map(name => name.toUpperCase()) 
            .getOrElse('Mascota no encontrada');
        
        expect(result).toBe('Mascota no encontrada');
    });

    test('Debe permitir encadenamiento múltiple', () => {
        const pet = { name: 'Luna', details: { breed: 'Siames' } };
        const result = Maybe.of(pet)
            .map(p => p.details)
            .map(d => d.breed)
            .getOrElse('Sin raza');
            
        expect(result).toBe('Siames');
    });
});