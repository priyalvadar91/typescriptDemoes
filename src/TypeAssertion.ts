function getPaymentResponse(){


}

let res:unknown = getPaymentResponse();


const paymentDat=res as {
    transactionId:string,
    amount:number,
    status:"sucess" | "failed"
}

//Json data
const productdata1={

    "id":101,
    "name":"apple",
    "price":1000000
}

// const originalP=JSON.parse(productdata1) as {
//     id : number,
//     name:string,
//     price:number
// }

function scopeVar(){
 const user={
     premium:true
 }
    if(user.premium){
        let discount;

        console.log("")


    }
  //  console.log(discount)
}


function updateCart(){

    if(true){
        var qty=10;
        let qty2=20;
    }

    console.log(qty)
  //  console.log(qty1)
}


