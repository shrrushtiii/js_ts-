//interface
interface Animal{
    sound():void;
}
class Dog implements Animal{
    sound():void{
        console.log("bark");
    }
}
const d = new Dog();
d.sound();
