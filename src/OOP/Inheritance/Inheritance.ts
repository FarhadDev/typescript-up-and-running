class Human {
    protected name: string;
    protected id: string;
    protected age: number;

    constructor(name: string, id: string, age: number) {
        console.log('Parent constructor called');
        this.name = name;
        this.id = id;
        this.age = age;
    }

    printDetails(): void {
        console.log('Parent print details');
        console.log(`Age: ${this.age}, Name: ${this.name}, Id: ${this.id}`);
    }
}

class Teacher extends Human {
    salary: number;

    constructor(name: string, salary: number, id: string, age: number) {
        console.log('Child constructor called');
        super(name, id, age);//parent constructor call hobe
        this.salary = salary;
    }
    //child class er overridden class win korbe jokhn method call hobe
    printDetails(): void {
        console.log('Child print details');
        console.log(`Age: ${this.age}, Name: ${this.name}, Id: ${this.id}, Salary: ${this.salary}`);
    }

    printSalary(): void {
        console.log(`Salary: ${this.salary}`);
    }
}

class StudentNew extends Human {
    grade: string;

    constructor(name: string, id: string, age: number, grade: string) {
        console.log('Child constructor called');
        super(name, id, age);
        this.grade = grade;
    }

    printGrade(): void {
        console.log(`The grade is ${this.grade}`);
    }
}

const teacher_data = new Teacher('Farhad', 10000, 'AGFD', 27);
teacher_data.printDetails();
const student_data = new StudentNew('Farhad', 'AGFD', 27, 'A+');