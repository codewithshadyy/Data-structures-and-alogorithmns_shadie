 class  User{
    
    constructor(name, age){
    this.name = name,
    this.age = age
 }


 greet(){
 

    return `Hey ${this.name}, you are ${this.age}`
 }





}


class School extends  User{

    constructor(name, age, school_name){
        super(name, age)
        this.school_name = school_name
    }

    greet(){
       return  `hey ${this.name}, you are ${this.age} and your school is ${this.school_name}`
    }
}






const kisii = new School("kipson", 21, "kisii University")

console.log(kisii.greet())



