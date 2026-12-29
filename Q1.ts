class Emp{
    name : String;
    id : number;
    Salary : number;
    add : any 
    constructor ( name :String ,id : number , salary :number , add : any  ){
        this.name= name;
        this.id= id;
        this.Salary= salary;
        this.add=add;
    }
    public displayInfo():void{
        console.log(this.name);
        console.log(this.id);
        console.log(this.Salary);
        console.log(this.add);
      
    }

}const emp=new Emp ("Tom",20,20000,"pune");
emp.displayInfo();