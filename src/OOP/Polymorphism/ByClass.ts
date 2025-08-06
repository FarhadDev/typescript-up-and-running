class Animal {
    speak(): void {
        console.log('Animal makes a sound');
    }
}

class Dog extends Animal {
    speak(): void {
        console.log('Dog Barks');
    }
}

class Cat extends Animal {
    speak(): void {
        console.log('Cat Meows');
    }
}

//common func for polymorphism
const talkToAnimal = (animal: Animal): void => {
    animal.speak();
}

const dog = new Dog();
const cat = new Cat();

talkToAnimal(dog);//Output: Dog Barks
talkToAnimal(cat);//Output: Cat Meows