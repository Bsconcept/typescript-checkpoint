// Define the Car class that implements Vehicle interface
var Car = /** @class */ (function () {
    // Constructor to initialize properties
    function Car(make, model, year) {
        this.make = make;
        this.model = model;
        this.year = year;
    }
    // Implement the start method
    Car.prototype.start = function () {
        console.log("Car engine started");
    };
    return Car;
}());
// Create an instance of Car
var myCar = new Car("Toyota", "Camry", 2022);
// Call the start method
myCar.start();
// Optional: Log car details to verify
console.log("Car: ".concat(myCar.year, " ").concat(myCar.make, " ").concat(myCar.model));
