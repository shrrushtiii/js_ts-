//throw example
function checkQuantity(quantity){
    if (quantity < 5){
        throw new Error ("quantity is less than 5 units");
    }
    console.log("quantity is available");
}
try {
    checkQuantity(10)
    checkQuantity(3)
}
catch(error){
    console.log(error.name+" : "+error.message);
}
