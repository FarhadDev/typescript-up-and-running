abstract class Shape {
    abstract area(): number;//signature, no-implementation
    public displayArea(): void {
        console.log('Area of the shape is', this.area());
    }
}

class Circle extends Shape {
    private radius: number;

    constructor(radius: number) {
        super();
        this.radius = radius;
    }

    area(): number {
        return Math.PI * this.radius * this.radius;
    }
}

class Rectangle extends Shape {
    constructor(private height: number, private width: number) {//diff. properties than circle
        super();
    }
    area(): number {
        return this.height * this.width;
    }
}

class Square extends Shape {
    constructor(private side: number) {
        super();
    }

    area(): number {
        return this.side * this.side;
    }
}

const circle = new Circle(12);
circle.displayArea();

const rectangle = new Rectangle(10, 12);
rectangle.displayArea();

const side = new Square(10);
side.displayArea();