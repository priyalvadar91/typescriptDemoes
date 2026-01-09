interface User{
    id:number;
    name:string;
}
interface User{
    comapny:string;
}

let u:User={
    id:10,
    name:"John"
}

interface Manager extends User{

    dept:string;
}

let u1:User={id:10,name:"John"};
let m:Manager={id:11,name:"Alley",dept:"HR"}


interface Calculator{
    (a:number,b:number):number;
    
}

const add:Calculator=(a,b)=>a+b;
add(12,13);


interface Employee extends User,Manager{

}
