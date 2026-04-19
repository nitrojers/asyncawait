//promise

const stocks = {
    fruits : ["apple", "banana", "orange", "grape", "mango", "strawberry", "watermelon", "pineapple"],
    liquid : ["water", "ice"],
    toppings : ["chocolate", "peanuts"],
    holder : ["cone", "cup", "stick"]
};

// let is_shop_open = true;
// let order = (time,work) => {
//     return new Promise ( (resolve, reject) =>{
//         if (is_shop_open){
//             setTimeout(() => {
//                 resolve( work())}, time)
//         } else {
//             reject(console.log("The shop is closed"))
//         }
//     } )
// }
// order(2000, ()=>{
//     console.log(`${stocks.fruits[0]} was selected`)})


// //This is promise chaining
// .then (() => {
//     return order(2000, () =>{
//     console.log("it is being proceed")})
// })

// .then (() =>{
//     return order (1000, () => {
//         console.log("The fruit has been chopped")
//     })
// })

// .then (() => {
//     return order (2000, () =>{
//         console.log("water and ice was added")
//     })
// })

// .then (() => {
//     return order (1000, () => {
//         console.log("machine as started")
//     }) 
// })

// .then (() => {
//     return order (1000, () => {
//         console.log(`Ice cream is placed on ${stocks.holder[0]}`)
//     })
// })

// .then (() => {
//     return order (1000, () => {
//         console.log(`${stocks.toppings[1]} has been added as toppings`)
//     })
// })

// .then (() => {
//     return order (0000, () => {
//         console.log("Ice cream has been served")
//     })
// })


// // This is error handling
// .catch (() => {
//     console.log("nothing was selected")
// })

// //This is the .finally handler
// .finally (() => {
//     if (is_shop_open) {
//         console.log("customer left")
//     } else {
//         console.log("customer left because we are closed")
//     }
// })


async function order() {
    try {setTimeout(() => {
        console.log("2 seconds")
    },2000)
    }
    catch {
        console.log( "await sgh is a error function")
    }
    finally {
        console.log("runs")
    }
    
}
order ();