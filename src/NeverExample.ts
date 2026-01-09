function handleIncomingData(data:unknown){
    if(typeof data==="number"){
        console.log("Speed",data);
    }
    else if(typeof data==="string"){
        console.log("message",data);
    }
    else{
        //throwCritical("Invalid status sent");
        logAlert("control comes back")
    }
    console.log("Function ends here")
}
 
function logAlert(msg:String):void
{
    console.log("Logging the message"+msg);
}
function throwCritical(msg:string):never{
    throw new Error(msg);
}
 
handleIncomingData(false);