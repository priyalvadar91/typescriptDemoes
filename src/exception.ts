function test(){

    try{
        console.log("Program Started")
        throw new Error ("Payment Failed")
    }
    catch(err:unknown){
        if(err instanceof Error){
        console.log(err) 
        }
        else{
            console.log("unkown error")
        }
    }
}

test();

type OrderState="PLACED" | "SHIPPED"|"DELIVERED"

function handleOrderState(S:OrderState){
    switch(S){
        case "PLACED": return "Processing";
        case "SHIPPED": return "On the way";
        case "DELIVERED": return "completed";
        default : 
        const na:never=S;
        return na;

    }

}
























