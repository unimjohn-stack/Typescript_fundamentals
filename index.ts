interface Vehicle {
    make: string,
    model: string,
    year: Number;    

    start():void
};

class Car implements Vehicle {

    make: string;
    model: string;
    year: Number; 

    constructor(make:string, model: string, year:Number){
        this.make = make,
        this.model =model,
        this.year = year;
    };

    start(): void {
        console.log("Car engine started");
    }
}

const myCar = new Car("Ford", "Raptor", 2025);
console.log(myCar.make);
console.log(myCar.model);
console.log(myCar.year);
myCar.start();

