const arr= [1,2,3,4,5];
function filterEvenNumbers(numbers){
    return numbers.filter((num) =>
    {
        return num %2 == 0;

    });
}
console.log(filterEvenNumbers(arr));
