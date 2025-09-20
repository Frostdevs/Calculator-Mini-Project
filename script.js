const calculator = document.getElementById("display");

function inputs(value) {
  calculator.value += value;
}

function clearDisplay() {
  calculator.value = "";
}

function backspace() {
  calculator.value = calculator.value.slice(0, -1);
}

function calculate(){
    calculator.value = eval(calculator.value);
}

//ANOTHER CART PROJECT
const cart = [];

function addItems(item) {
  cart.push(item);
  console.log(`${item} added succesfully!`);
}

function removeItems(item) {
  let index = cart.indexOf(item);
  if (index !== -1) {
    cart.splice(index, 1);
    console.log(`${item} removed succesfully!`);
  } else {
    console.log(`${item} not found`);
  }
}

function showCart() {
  console.log("🛒 Your cart", cart);
}

addItems('banana')
removeItems('garlic')
showCart()