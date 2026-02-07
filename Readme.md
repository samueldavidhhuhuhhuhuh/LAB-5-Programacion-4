Sistema de Gestión de Tienda de Mascotas

Este proyecto aplica los principios de diseño SOLID y conceptos de Programación Funcional (Monads) usando JavaScript y Node.js.

1. Estructura del Proyecto

El código está organizado de la siguiente manera para mantener el orden:

src/models.js: Contiene las clases de Mascotas y Productos (Principios SRP y OCP).

src/services.js: Contiene las clases de Cuidado y Clientes (Principios LSP e ISP).

src/store.js: Contiene la lógica de la tienda y la persistencia de datos (Principio DIP).

src/monad.js: Contiene la implementación del Monad 'Maybe' para manejo seguro de datos.

tests/: Carpeta con las pruebas automáticas para validar que todo funcione.

2. Requisitos Previos

Tener instalado Node.js en tu computadora.

3. Instalación y Uso

Abre una terminal en la carpeta del proyecto.

Instala las dependencias necesarias (Jest para las pruebas):

npm install


Para ejecutar las pruebas de validación:

npm test


4. Principios Aplicados (SOLID)

SRP (Responsabilidad Única): La clase Pet solo se encarga de los datos de la mascota.

OCP (Abierto/Cerrado): Podemos crear nuevos tipos de productos (Comida, Juguetes) extendiendo la clase Product sin modificarla.

LSP (Sustitución de Liskov): Los diferentes tipos de cuidado (BasicCare, SpecialCare) se pueden usar indistintamente.

ISP (Segregación de Interfaces): La clase Customer es independiente y solo tiene la información que necesita un cliente.

DIP (Inversión de Dependencias): La tienda PetStore no depende de una base de datos específica, sino de una abstracción de persistencia.

5. Programación Funcional (Monad Maybe)

Se incluyó un Monad Maybe para evitar que la aplicación se detenga (crash) cuando buscamos una mascota que no existe o recibimos datos nulos. En lugar de usar muchos if, el Monad maneja el error de forma elegante y segura.

