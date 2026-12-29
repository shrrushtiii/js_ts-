//total sales  from an array of object
const sales =[
    
        {product :"watch ", price:4000},
         {product :"pan ", price:400},
          {product :"laptop ", price:435000},

    
] 
const  totalSales = sales.reduce((total,sales)=>
{
    return total+sales.price;

},0);
console.log(totalSales);
