interface Chatro {
    hulia: string;
    age: number;
    courses: string[];
    patti: number;
}

const processPayment = (student: Chatro) => {
    console.log(`Processing payment for ${student.hulia} of amount ${student.patti}`);
}

const studentOne: Chatro = {
    hulia: 'Farhad',
    age: 27,
    courses: ['Math', 'Biology'],
    patti: 7000
}

processPayment(studentOne);//we can call it because studnetOne maintaining the contract
//here I am the comsumer of processPayment
//why I can consume it?
//because for consuming it I can maintain the same contracted parameter
//that the method is expecting
//maintained type contract not behavior contract via interface

interface printable {
    printDetails(): void;
}

class PdfPrinter implements printable {
    printDetails(): void {
        console.log('This is Pdf printer');
    }
}

class ImagePrinter implements printable {
    printDetails(): void {
        console.log('This is Image printer');
    }
}

//polymorphic function
const printObjectDetails = (obj: printable): void => {
    obj.printDetails();
}
//je class gula ekta common interface
//implement kore tadere k interchangebly use kora jay
//like siblings or type of group
//type of group e bag korte parle

printObjectDetails(new PdfPrinter);//PdfPrinter obj o pathate pari
printObjectDetails(new ImagePrinter);//ImagePrinter obj o pathate pari