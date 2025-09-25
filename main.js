const car ={
    brand: "Koenigsegg",
    model: "Agera RS",
    year: 2015,
    colors: ["red", "white", "black"],
    getCarInfo: function(){
        return `Brand: ${this.brand}, Model: ${this.model}, Year: ${this.year}`;
    }
}
console.log(car.brand);
console.log(car.model);
console.log(car.colors[0]);

//2 
console.log(car.getCarInfo());

//3
const student ={
    name: "John",
    age: 20,
    grade: "A"
}
let propertyName = "grade";
console.log(student[propertyName]);

//4
const product = { 
    name: "Ноутбук", 
    price: 1200, 
    category: "Electronics", 
    stock: 30 ,
    getProperties: function(){
        return Object.keys(this);
    }
}; 
console.log(product.getProperties());