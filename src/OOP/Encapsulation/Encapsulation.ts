//dev one producer architect
//string, number, user define type/custom type/ class
//10 dev
class Person {
    name: string = 'Farhad Hossan';
    printName(): void {
        console.log(this.name);
    }
}

const farhad = new Person();
farhad.printName();
//build
//existence
//came into cpu, ram
//from this blue print we can make as many we want

class Student {
    university: string = 'AIUB';
    private name: string;
    private amount: number;
    //whatsap: string;
    //email: string;
    //created_at: string;//not needed for class but meta data for developing the system
    //when a student will be created from this class we need to define with which properties the object will be created
    //jokhon new object create hobe ki ki properties niye create hobe seta define kora
    //for that we have constructor method

    constructor(name: string, amount: number) {
        this.name = name;
        this.amount = amount;
    }

    addMoney(amount: number) {
        this.amount = this.amount + amount;
        return true;
    }

    printDetails() {
        console.log('[INFO] Name: ', this.name);
        console.log('[INFO] Amount: ', this.amount);
    }

}

let student_one = new Student('MD. Farhad Hossan', 7000);
//console.log(student_one.name);//this line giving error due to private property
student_one.printDetails();//but you can access name, amount only via printDetails method so, we can enforce the accessibility
student_one.addMoney(500);
student_one.printDetails();