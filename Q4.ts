//abstract class
abstract class Shape{
    abstract area():void;
}
class Square extends Shape{
    side : number = 5;
    area():void{
        console.log(this.side*this.side);
    }
}
const sq = new Square();
sq.area();
