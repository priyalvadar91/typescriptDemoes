// Exercise 3: Write a function calculateFine(daysLate: number): number that returns fine amount.
// Exercise 4: Implement overloaded function searchBook that accepts either title: string or id: number.
// Exercise 1: Define an interface Book with properties (id, title, author, isAvailable).
// Exercise 2: Extend Book with interface EBook adding fileSize and format.
// Exercise 5: Define an enum MembershipType { Regular, Premium, Student } and assign it to users.


// Exercise 1: Define an interface Book with properties (id, title, author, isAvailable).

interface Book{
    id:number;
    title:string;
    author:string;
    isAvailable:boolean;

}

//Exercise 2: Extend Book with interface EBook adding fileSize and format.

interface EBook extends Book{
    fileSize:Number;
    format:string;
}

// Exercise 3: Write a function calculateFine(daysLate: number): number that returns fine amount.

function calculateFine(daysLate: number): number{
    return daysLate*100;
}

console.log("Fine Amount:",calculateFine(10));

// Exercise 4: Implement overloaded function searchBook that accepts either title: string or id: number.
console.log("--------------------------------------------------------------------------------------.")
function searchBooks(id:number):any;
function searchBooks(title:string):any;
function searchBooks(param:number|string):number|string{

    if(typeof param==="number") return param ;
    return param;

}

console.log("Search book by id    : ",searchBooks(101));
console.log("Search book by title : ",searchBooks("Leran typescript"));


// Exercise 5: Define an enum MembershipType { Regular, Premium, Student } and assign it to users.
console.log("--------------------------------------------------------------------------------------.")


enum MembershipType{
    REGULAR="REGULAR",
    PREMIUN="PREMIUN",
    STUDENT="STUDENT"
}


interface Users{
    id:number;
    name:string;
    membership:MembershipType;
}

const user:Users[]=[
    {id:101,name:"John",membership:MembershipType.PREMIUN},
    {id:102,name:"Scott",membership:MembershipType.REGULAR},
    {id:103,name:"Harry",membership:MembershipType.STUDENT}

      ];


function getMembershipType(user:Users){
    switch(user.membership){
        case MembershipType.REGULAR : return `${user.name} : ${user.membership}`;
        break;
        case MembershipType.PREMIUN : return `${user.name} : ${user.membership}`;
        break;
        case MembershipType.STUDENT : return `${user.name} : ${user.membership}`;
        break;
      
    }
}
let i=1;
for (const u of user) {
    console.log("User",i++," :",getMembershipType(u));
    
}








     




