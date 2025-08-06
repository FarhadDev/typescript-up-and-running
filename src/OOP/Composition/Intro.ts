class Engine {
    start(): void {
        console.log('Engine Starts');
    }
}

class Car {
    private engine: Engine;
    //jokhn car ta construct hobe
    //tokhon engine tao toiri hoye jabe
    constructor() {
        this.engine = new Engine();
    }

    drive() {
        this.engine.start();//kaj alada. enginer er kaj engine er
        console.log('Car is driving');
    }
}

const myCar = new Car();
myCar.drive();

//has a relation-composition
//is-a relation-inheritance