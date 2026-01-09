import { PerformanceNodeTiming } from "perf_hooks";

// enum is of constant
// PENDING 
// SHIPPED 
// DELIVERED 
// CANCELLED 

// PENDDING
// DELEVERED 


enum orderStatus{
PENDDING,
SHIPPED,
DELEVERED,
CANCELLED
}

let status:orderStatus=orderStatus.SHIPPED;

console.log(orderStatus[2]);

enum PaymentStatus{
    SUCCESS="SUCCESS",
    FAILED="FAIL",
    PENDDING="TRACKING"
}

function processPayment(status:PaymentStatus){
    console.log(PaymentStatus.PENDDING)
}


enum DeliveryType{

    STANDARD="STANDARD",
    EXPRESS="EXPRESS",
    SAME_DAY="SAME_DAY"

}
function getDeliveryCharge(orderType:DeliveryType){
    switch(orderType){
        case DeliveryType.STANDARD:return 100;
        case DeliveryType.EXPRESS:return 200;
        case DeliveryType.SAME_DAY:return 500;
    }
}