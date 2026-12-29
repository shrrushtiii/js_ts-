//userdifened
class InvalidCouponCode extends Error{
    constructor(msg){
        super (msg)
        this.name="InvalidCouponCode"
    }}
    function applyCoupon(code) {
        try{
            if (code != "SAVE10"){
                throw new InvalidCouponCode("coupon code is not valid..");
            }
            console.log("coupon applied");
        }
        catch(error){
            console.log(error.name+" : "+error.message);

        }
    }

 applyCoupon("SAVE10")
 applyCoupon("ABC50")
