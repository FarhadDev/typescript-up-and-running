class Person {
    name: string;
    age: number;

    constructor();
    constructor(name: string);
    constructor(name: string, age: number);

    constructor(name?: string, age?: number) {
        this.name = name ?? '';
        this.age = age ?? 0;
    }//flexible baseline constructor-implementation to upper three

    printDetails() {
        console.log(this.name);
    }
}

const p = new Person();