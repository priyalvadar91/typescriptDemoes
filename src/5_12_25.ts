// Union types - |

type LibraryId=number|string;
type  productId=number|string;

function fetchId(id:LibraryId|productId){

    if(typeof id=="number"){
        return "Number id=" +id;
    }
    else{
        return "string id="+id;
    }
}

console.log(fetchId(101));
console.log(fetchId("ISBN-999"));

// intersection types &


type Book1={title:string,author:string};
type Inventory={stock:number};
type Lbook=Book1 & Inventory;


const myBook:Lbook={title:"tS Guide",author:"",stock:10}


// Literal type

type BookStatus ="AVAILABLE" | "BORROWED";

let statusBook:BookStatus="AVAILABLE";
console.log(statusBook)


// Type Guard ==typeof
// runtime check 


// Desciminated unions = this will include a common loteral 

type card={method:"CARD";cardNumber:string;cvv:string}
type UPI={method:"UPI";upiId:string};
type paymentMethod=card|UPI;



function processPayment1(p:paymentMethod){

    if(p.method==="CARD"){
        console.log(p.cardNumber)

    }

    else{

        console.log(p.upiId)
    }
}



// Mapped  and conditional types

type Product ={id:number;name:string;price:number}
type PartialProduct={[k in keyof Product]?:Product[k]}

function updateProduct(product:PartialProduct){

    console.log("Updating the product",product)
}

updateProduct({price:900})
updateProduct({name:"IPhone"})
updateProduct({id:1,name:"",price:0})


//Util = reusable helper 

type book2={id:number;name:string;price:number};

function updateBook(upd:Partial<book2>){
console.log(upd)
}
 updateBook({id:1,price:200})


type publicBook=Omit<book2,"Price">




// picked

type ProductReview =Pick<book2,"id"|"name"|"price">

const review : ProductReview={
    id:1,
    name:"Tablet",
    Price:4567;
}

type stockMap=Record<number,number>
const stock :stockMap={
    101:90,
    102:98
}

console.log(stock[101])

//mODULES . NAMESPACE, decorators





































































































