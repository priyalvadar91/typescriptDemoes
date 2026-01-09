//Java
/* class User{
//     String s="";
//     int age=20;
  

     User(String s,int age){
         this.s=s;
         this.age=age;
     }

   }
*/
import { listenerCount } from "process";

 

class User{
    name:string;
    age:number;
    constructor(name:string,age:number){
     this.name=name;
     this.age=age;

    }
}

// java interface

/*
interface Payment{
    void pay()
}

*/

interface Payment{
    pay():void;
}


// enum
/*
enum status1{
    "DELIVERED",
    "SHIPPED"
}
*/

enum status1{
     ACTIVE="ACTIVE",
     INACTIVE="INACTIVE"
}


// JAVA -Genrics

/*
class Box<T>{
    T value;
}

*/

// typescript
 class Box<T>{
     value!:T;
 }

 //Java- import statement

 //package com.app.service;

 // typescript
//  export class Userservice{

//  }
//  import {Userservice} from "./folder"


// exception -n java

/*
try{
    risky
}
catch(xception e)
*/


// tyescript
try{
    test();
}
catch(e){

}

// java streams - 

/*
list.stream().filter(x->x>10)
*/

//tyscript

//list.filter(x=>x>10).map(x=>x*10)

// Java Optional- handle NULL

//Optional<String> name;

// typescript
 let name:string|null;
 








