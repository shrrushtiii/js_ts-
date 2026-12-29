//static and non static member
class Student{
    static college : String = "ABC college";
    name : String = "tom";

    display():void{
        console.log(this.name);
        console.log(Student.college);
    }
}
const s = new Student();
s.display();
