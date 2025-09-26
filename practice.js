function mobiles (brand , price, colour ){
    return{
        brand : brand,
        price : price,
        colour : colour, 
        BUY : function(){
           console.log("BUY")
        }
    };
}

let mobile1 = mobiles("Samsung", "10,000", "Blue");
let mobile2 = mobiles("vivo", "15,000", "White");
let mobile3 = mobiles("Redmi", "25,000", "Black")
let mobile4 = mobiles("Realme", "20,000", "Red" );
let mobile5 = mobiles("One+", "28,000", "Sky Blue");
let mobile6 = mobiles("Apple(Iphone 17 Pro)" , "1,70,000", "Grey")



console.log(mobile1);
console.log(mobile2);
console.log(mobile3);
console.log(mobile4);
console.log(mobile5);
console.log(mobile6);


