//filter employees salary 
const emp =[
    { name : "tom" , salary:20000},
    { name : "sia" , salary:30000},
    { name : "ria" , salary:40000},
    { name : "jia" , salary:50000},

]
function filterEmp(arr,amount){
    return arr.filter ((employee )=> employee.salary > amount);
}
console.log(filterEmp(emp,30000));
