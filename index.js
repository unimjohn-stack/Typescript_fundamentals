"use strict";
;
class Car {
    make;
    model;
    year;
    constructor(make, model, year) {
        this.make = make,
            this.model = model,
            this.year = year;
    }
    ;
    start() {
        console.log("Car engine started");
    }
}
const myCar = new Car("Ford", "Raptor", 2025);
console.log(myCar.make);
console.log(myCar.model);
console.log(myCar.year);
myCar.start();
