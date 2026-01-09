"use strict";
function handleIncomingData(data) {
    if (typeof data === "number") {
        console.log("Speed", data);
    }
    else if (typeof data === "string") {
        console.log("message", data);
    }
    else {
        //throwCritical("Invalid status sent");
        logAlert("control comes back");
    }
    console.log("Function ends here");
}
function logAlert(msg) {
    console.log("Logging the message" + msg);
}
function throwCritical(msg) {
    throw new Error(msg);
}
handleIncomingData(false);
