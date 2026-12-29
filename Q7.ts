//real time use of abstract class and interface
abstract class Bank{
    abstract interest():void;
}
interface Transaction{
    deposit(amount:number):void;
}
class SBI extends Bank implements Transaction{
    balance : number = 5000;
    interest():void{
        console.log("interest rate is 7%");
    }
    deposit(amount:number):void{
        this.balance = this.balance + amount;
        console.log("balance : "+this.balance);
    }
}
const b = new SBI();
b.interest();
b.deposit(2000);
