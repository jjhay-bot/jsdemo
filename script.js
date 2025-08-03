// let, const, var

// LESSON 1 (js basic)

let price = document.querySelector("#price")
let quantity = document.querySelector("#quantity")
let total = document.querySelector("#total")

// console.log("price=",
//     price.innerHTML,
//     quantity.innerHTML,
//     total.innerHTML,
// )

function addFunction() {
    // to update QTY
    let newQty = Number(quantity.innerHTML) + 1;
    // console.log('newQty', newQty);
    quantity.innerHTML = newQty;

    // to update TOTAL
    let newTotal = price.innerHTML * newQty;
    // console.log('newTotal', newTotal);
    total.innerHTML = newTotal
}


// LESSON 2 (css)
let box = document.querySelector("#box");

function moveRight() {
    console.log('box.style.transform', box.style.transform);
    box.style.transform = `translateX(100px)`;

}

function moveLeft() {
    console.log('box.style.transform', box.style.transform);
    box.style.transform = `translateX(0)`;
}

function moveDown() {
    console.log('box.style.transform', box.style.transform);
    box.style.transform = `translateY(100px)`;
}

function moveUp() {
    console.log('box.style.transform', box.style.transform);
    box.style.transform = `translateY(0px)`;
}


function rotate() {
    console.log('box.style.transform', box.style.transform);
    box.style.transform = 'rotate(45deg)';
}

setTimeout(() => {
    moveRight()
}, 1000);

rotate()

rotate()

setTimeout(() => {
    moveLeft()
}, 2000);

setTimeout(() => {
    moveDown()

}, 3000);

setTimeout(() => {
    moveUp()
    rotate()
}, 4000);


let body = document.querySelector("body");

let h1 = document.createElement("h1");
h1.textContent = "HELLO";

setTimeout(() => {
    body.append(h1); // or body.appendChild(h1)
}, 1000);