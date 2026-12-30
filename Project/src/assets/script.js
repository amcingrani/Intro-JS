/* Create an array named products which you will use to add all of your product object literals that you create in the next step. */

/* Create 3 or more product objects using object literal notation 
   Each product should include five properties
   - name: name of product (string)
   - price: price of product (number)
   - quantity: quantity in cart should start at zero (number)
   - productId: unique id for the product (number)
   - image: picture of product (url string)
*/

/* Images provided in /images folder. All images from Unsplash.com
   - cherry.jpg by Mae Mu
   - orange.jpg by Mae Mu
   - strawberry.jpg by Allec Gomes
*/

/* Declare an empty array named cart to hold the items in the cart */

/* Create a function named addProductToCart that takes in the product productId as an argument
  - addProductToCart should get the correct product based on the productId
  - addProductToCart should then increase the product's quantity
  - if the product is not already in the cart, add it to the cart
*/

/* Create a function named increaseQuantity that takes in the productId as an argument
  - increaseQuantity should get the correct product based on the productId
  - increaseQuantity should then increase the product's quantity
*/

/* Create a function named decreaseQuantity that takes in the productId as an argument
  - decreaseQuantity should get the correct product based on the productId
  - decreaseQuantity should decrease the quantity of the product
  - if the function decreases the quantity to 0, the product is removed from the cart
*/

/* Create a function named removeProductFromCart that takes in the productId as an argument
  - removeProductFromCart should get the correct product based on the productId
  - removeProductFromCart should update the product quantity to 0
  - removeProductFromCart should remove the product from the cart
*/

/* Create a function named cartTotal that has no parameters
  - cartTotal should iterate through the cart to get the total cost of all products
  - cartTotal should return the total cost of the products in the cart
  Hint: price and quantity can be used to determine total cost
*/

/* Create a function called emptyCart that empties the products from the cart */

/* Create a function named pay that takes in an amount as an argument
  - amount is the money paid by customer
  - pay will return a negative number if there is a remaining balance
  - pay will return a positive number if money should be returned to customer
  Hint: cartTotal function gives us cost of all the products in the cart  
*/

/* Place stand out suggestions here (stand out suggestions can be found at the bottom of the project rubric.)*/


/* The following is for running unit tests. 
   To fully complete this project, it is expected that all tests pass.
   Run the following command in terminal to run tests
   npm run test
*/
const cherry = { 
  name: "carton of cherries",
  price: 4,
  quantity: 0,
  productId: 120,
  image: "https://images.unsplash.com/photo-1559181567-c3190ca9959b?q=80&w=928&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
};
const strawberry = {
  name: "carton of strawberries",
  price: 5,
  quantity: 0,
  productId: 121,
  image:"https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?q=80&w=830&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
};
const orange = {
  name: "bag of oranges",
  price: 10,
  quantity: 0,
  productId: 122,
  image: "https://images.unsplash.com/photo-1557800636-894a64c1696f?q=80&w=930&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
};

const products = [cherry, strawberry, orange]; // I am not sure if these variable names are the best but I liked them better than 'product1'

const cart = [ ];

function look(productId){// used to find the item in cart
  const fruitCart = cart.find((fruitCart) => fruitCart.productId === productId);
  return fruitCart; //fruitCart represents the fruit object that is inside 'cart'
}

function addProductToCart(productId){
  const fruit = products.find((id) => id.productId === productId); //fruit represents the fruit object thats inside 'products'
  const fruitCart = look(productId);
  if (fruitCart){ // if fruitCart is found it will add 1 quantity
    fruitCart.quantity += 1;
  } else if (fruitCart === undefined){
    fruit.quantity = 1;
    cart.push(fruit); // pushes the original product, not a copy
  }
};

function increaseQuantity(productId){
  const fruitCart = look(productId);
  if (fruitCart){
    fruitCart.quantity +=1;
  }
};

function decreaseQuantity(productId){
  const fruitCart = look(productId);
  if (fruitCart.quantity > 1){
    fruitCart.quantity -=1;
  } else if (fruitCart.quantity === 1){
    fruitCart.quantity = 0; //needed to zero out the quantity prior to removal
    const remove = cart.indexOf(fruitCart);
    cart.splice(remove, 1); // 'remove' variable is the items index 
  }
};

function removeProductFromCart(productId){
  const fruitCart = look(productId);
    if (fruitCart){
      fruitCart.quantity = 0; // repeated code, but did not seem worth it to write a function for it since it only occurred twice
      const remove = cart.indexOf(fruitCart);
      cart.splice(remove, 1);
    }
}

function cartTotal(){
  let total = 0
  cart.forEach(function(item){
    total = (item.quantity * item.price) + total;
  })
  return total;
};

function emptyCart(){
  cart.length = 0; 
  }
 
let totalPaid = 0;
let remainder = 0;

  function pay (amount){
  remainder = (amount - cartTotal());
  totalPaid = totalPaid + amount;
  return remainder;
};


module.exports = {
   products,
   cart,
   addProductToCart,
   increaseQuantity,
   decreaseQuantity,
   removeProductFromCart,
   cartTotal,
   pay, 
   emptyCart,
   /* Uncomment the following line if completing the currency converter bonus */
   // currency
}
