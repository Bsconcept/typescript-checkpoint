// Define the Vehicle interface
interface Vehicle {
    make: string;
    model: string;
    year: number;
    start(): void;
}

// Implement the Car class that implements Vehicle interface
class Car implements Vehicle {
    make: string;
    model: string;
    year: number;

    // Constructor to initialize properties
    constructor(make: string, model: string, year: number) {
        this.make = make;
        this.model = model;
        this.year = year;
    }

    // Implement the start method
    start(): void {
        console.log("Car engine started");
    }
}

// Create an instance of Car
const myCar = new Car("Toyota", "Camry", 2022);

// Call the start method
myCar.start();

// Optional: Log car details to verify
console.log(`Car: ${myCar.year} ${myCar.make} ${myCar.model}`);
