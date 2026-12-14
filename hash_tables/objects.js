//  class  User{
    
//     constructor(name, age){
//     this.name = name,
//     this.age = age
//  }


//  greet(){
 

//     return `Hey ${this.name}, you are ${this.age}`
//  }





// }


// class School extends  User{

//     constructor(name, age, school_name){
//         super(name, age)
//         this.school_name = school_name
//     }

//     greet(){
//        return  `hey ${this.name}, you are ${this.age} and your school is ${this.school_name}`
//     }
// }






// const kisii = new School("kipson", 21, "kisii University")

// console.log(kisii.greet())



// class Person{

//    constructor(name){
//       this.name = name
//    }


//    set(name, value){
//       const newPerson = new Person()

//       return newPerson
//    }
// }


// const james = new Person()

// james.set("james", 21)

// console.log(james)


// const students = new Map()

// students.set("name", "shadarck")

// console.log(students)

// const names = new Set()




// names.add("josh")
// names.add("kim")
// names.add("moses")
// names.add("shee")
// // sets can detect duplicates
// names.add("shee")

// console.log(names)




class User{

    constructor(name, value){
        this.name = name
        this.value = value
        this.users = new Map()
        
    }

   


    add(name, value){
        const user = new User(name, value)

        return this.users.set(name, user)
    }
}


const map = new User()

map.add("names", "shadrack")


console.log(map.users)