// Start
// Receive customer order
// Check if ingredients are available
// Prepare dough
// Add sauce to dough
// Add selected toppings
// Preheat oven
// Place pizza in oven
// Bake for required time
// Remove pizza from oven
// Cut pizza into slices
// Package pizza
// Customer pick up/ request delivery location
// End





//Converted promised based coe into async/await 
const available_in_store = {
    sauce : ["Tomato sauce", "BBQ sauce", "Alfredo (white) sauce"],
    cheese : ["Mozzarella", "Cheddar"],
    toppings : [
        meat_toppings = ["Pepperoni", "Sausage", "Chicken", "Beef"],
        seafood_toppings = ["Shrimp", "Tuna"]
    ]
}

let is_store_open = true;

function time(ms) {
    return new Promise ((resolve,reject) => {
        if (is_store_open) {
            setTimeout(resolve,ms)
        } else {
            reject (console.log("Sorry dear valued customer, We are closed"))
        }
    })
}

async function order() {
    try{
        console.log("Receiving customer's order")

        await time (0000)
        if (is_store_open) {
        console.log("What are you buying today")
        } else {
            console.log("Sorry dear valued customer, We are closed")
        }
        await time (1000)
        console.log("pizza")
        
        await time (1000)
        console.log("Preparing dough")

        await time (2000)
        console.log(`Adding ${available_in_store.sauce[1]}`)

        await time (1000)
        console.log(`Adding ${available_in_store.toppings[0]}`)

        await time (0000)
        console.log("Preheating oven")

        await time (1000)
        console.log("Placing pizza in oven")

        await time (1000)
        console.log("Baking ")

        await time (3000)
        console.log("Remove pizza from oven")

        await time (0000)
        console.log("Cutting pizza into slices")

        await time (1000)
        console.log("Packing pizza")

        await time (0000)
        console.log("Pick up address")

        await time (1000)
        console.log("Pizza delivered")
    }
    catch(error){
        console.log("We were not able to process your order")
    }
    finally{
        console.log("Order closed")
    }

}
order();



//error handling with try/catch
let practice_catch ;


async function practice() {
    try{
        await errorTest()
    }
    catch(error){
        console.error("There is an error in the code",error.message)
    }
}

practice()

