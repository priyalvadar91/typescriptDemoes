function LogCreation(constructor:Function){
    console.log(constructor)
}

@LogCreation
class OrderService1{
    constructor(){
        console.log("")
    }
}

new OrderService1()