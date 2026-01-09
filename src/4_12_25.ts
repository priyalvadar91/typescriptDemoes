let marks:readonly number[]=[75,80,90];

let mark:Array<number>=[75,80,90]

mark.push(100);

console.log(mark)


let names:Array<string>=["John","Scott","Harry"]


// tuples - fixed structure and fixed order

type BookRecord=[number,string,string]
let bookinfo:BookRecord=[1,"Java","ISBN001"]

console.log(bookinfo);

console.log(bookinfo[0]);

let [bookId,bookName,isbn]=bookinfo;

console.log(bookId,bookName,isbn)



// class---------------


class Book{

  

    constructor(bookId:number,title:string,isAvailble:boolean){
 
        
    }

    issueBook(){


        this.isAvailable=false;

    }
}



const b1=new Book(101,"",true)



class LibraryAccount{
  ;
    constructor(public memberNmae:string,
        private fineAmount:number){}
    addFine(){

        return this.fineAmount;
    }
}

let member = new LibraryAccount("",101);

class LibraryCard{
    readonly cardNumber:number;
    constructor(card:number){
        this.cardNumber=card;
    }
}


class worker{

    constructor(public name:string){

    }
    printWorkerName(){
        console.log(this.name);
    }


}



class Librarian extends worker{

    approveBookIssue(){
        console.log("He is allowed to issue the book")

        console
    }
}

let lb=new Librarian("");
lb.printWorkerName();
lb.approveBookIssue();


abstract class Notification1{
    abstract send (message:string):void;
}

class EmailNotification extends Notification1{

    send(message: string): void {
        console.log(message)
    }
}
//static member- global rule and no object needed



class LibraryConfig{
    static maxBookAllowed=10;
    static method(){}
}
LibraryConfig.maxBookAllowed;
LibraryConfig.method();


function printNumber(value:number){
    console.log(value)
}

function printString(value:string){
    console.log(value)
}



function printValue<T>(value:T){

    console.log(value)

}

printValue<number>(10);
printValue<string>("Hexaware");

interface APIResponse<T>{
    data:T;
    status:string;
}

let bookRes:APIResponse<string>={
    data:"Typescript book",
    status:"Availble"
}

console.log(bookRes)


let orderRes:APIResponse<number>={
    data:10o,
    status:"server error"
}

console.log(orderRes)







class Storage1<T>{
    private val!:T;
    constructor(){}
    set(val:T){

        this.val=val;
    }

    get(){
        return this.val;
    }
}

const bookStorage = new Storage1<string>();
bookStorage.set("Typescript");


const bookStorage1 = new Storage1<number>();
bookStorage1.set(100);


//Genric extends

interface HasLen{

    length:number;
}
function logLength<T extends HasLen>(value:T){
    console.log(value.length)
}
logLength("Library book")
logLength(["book1","book2"]])










































