import { constrainedMemory } from "node:process";
import { getRawAsset } from "node:sea";

// named function
function calculateGST(amt:number)
{
 return amt*0.18;
}

console.log(calculateGST(1000));

// anonymous function
// function without name

// function(){


// }

// arrow function
//function written without the function keyword

()=>{


}


// function expression

const calCODCharges=function(amt:number){

return amt>1000?0:50;
}

console.log(calCODCharges)

const calCODCharges1=(amt:number)=>{

    return amt>1000?0:50;
    }



    // IIFE immediately invoked functional expression

    (function printHello(){

        console.log("Hello")
    })();


// callback function - sending function as parameter to another function

function display(greet:any){
    console.log("all")
    greet()
}



display(()=>console.log("all good"));

function processPayment(printStatus:(amount:number,status:string)=>void){
const  amount=1000;
const status="Success";
printStatus(amount,status)

}
 processPayment((amount:number,status:string)=>{

    console.log("Amount",amount,"Status",status)
});

async function fetchProduct() {
    
    const res=await fetch("https://fakestoreapi.com/Products")
    console.log(await res.json())
}

fetchProduct()


// Generated function pause  function yield


function* shippingStatus(){
    yield "order Placed";
    yield "Packed";
    yield "Shipped";
    yield "out of delivery";
    yield "Delivered";

}

const shippingStatusProduct=shippingStatus()

console.log(shippingStatusProduct.next())
console.log(shippingStatusProduct.next())
console.log(shippingStatusProduct.next())
console.log(shippingStatusProduct.next())
console.log(shippingStatusProduct.next())



// function types and return type

type TotalCalculator=(price:number,qty:number)=>number;

const calTotal:TotalCalculator=(price,qty)=>{
    return price*qty;
}

console.log(calTotal(1000,5));


// optional and default parameters

function greeting(name:string,age?:string,msg:string="Hello"){

    console.log(name)
    console.log(age)
}

greeting("John");

// rest parameter

function addToCart(user:string,...items:string[])
{
    console.log(items)
}


addToCart("John","Shoes","Watch","Bag","Phone");

// function serachProduct(id:number): Product;
// function serachProduct(name:string):Product[];
// function serachProduct(param:number|string)
// {
//     if(typeof param==="number")
//         return {id:param, name:"Mobilephone"}
//         return[{id:param,name:"Laptop"}]

// }

// Object - 

let product:{

    readonly id:number; // can't change the property
    name:string;
    price:number;
    inStock:boolean;
}

product={
    id:101,
    name:"Wireless mouse",
    price:1000,
    inStock:true
}

// 

// let bookProduct:{

//     bookId:number;
//     bookName:string;
//     isbn:string;
//     bookPrice:number;
//     author:string;
// }

// bookProduct={
//     bookId:1100,
//     bookName:"",
//     isbn:"",
//     bookPrice:2000,
//     author:""
// }

let student:{
    id:number;
    name:string;
    address:{
        city:string;
        pinCode:string;
    }
}

let cart:{
    items:number;
    calculateTotal:(price:number)=>number;

}
cart={
    items:2,
    calculateTotal(price){
        return this.items*price;
    }
}
cart.calculateTotal(400);


// type alias

type Product={
    id:number;
    name:string;
}

let p:Product={id:1,name:"Phone"}


type id=Number;
let idType:id=10;

