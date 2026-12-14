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




// class Product{

//     constructor(product, price){
//         this.product= product
//         this.price = price
//         this.products = new Map()
        
//     }

   


//     add(name, value){
//         const newProduct = new Product(name, value)

//         return this.products.set(name, newProduct)
//     }

//     search(name){
//         const search_product =  new Product(name)

//         if(!search_product){
//             return `Ooops!! can find ${search_product}`
//         }

//         return `Found ${this.search_product} and it's price is ${this.search_product}`
//     }

    
// }


// const map = new Product()

// map.add("Eggs", 21)
// map.add('Bread', 50)
// map.add('milk', 100)
// map.add('sugar', 71)



// console.log(map.search("Eggs"))

// console.log(map.products)
