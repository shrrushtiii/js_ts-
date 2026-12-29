//parameterized constructor
class Car{
    brand : String;
    price : number;
    constructor (brand :String , price : number){
        this.brand=brand;
        this.price=price;
    }
    displayInfo():void{
        console.log(this.brand);
        console.log(this.price);
    }
}
const car = new Car("BMW",5000000);
car.displayInfo();
