let products = [
    { id: 1, image: "./IMG/products/photo (1).png", name: "Мясная бомба", weight: 520, price: 689, count: 1 },
    { id: 2, image: "./IMG/products/photo (2).png", name: "Супер сырный", weight: 512, price: 550, count: 1 },
    { id: 3, image: "./IMG/products/photo (3).png", name: "Сытный", weight: 580, price: 639, count: 1 },
    { id: 4, image: "./IMG/products/photo (4).png", name: "Тяжелый удар", weight: 470, price: 480, count: 1 },
    { id: 5, image: "./IMG/products/photo (5).png", name: "Вечная классика", weight: 450, price: 450, count: 1 },
    { id: 6, image: "./IMG/products/photo (6).png", name: "Итальянский", weight: 510, price: 560, count: 1 },
]
// localStorage.clear()

let productMenu = document.getElementById('product')
let shoppingCart = JSON.parse(localStorage.getItem('orderItems'))|| []

function printMenu(arr) {
    arr.forEach((e) => {
        let cart = document.createElement('div')
        cart.classList.add('product_item')
        cart.innerHTML = `<div class="prod_img">
                    <img src="${e.image}" alt="">
                  </div>
                  <p class="prod_pice">${e.price}₽</p>
                  <p class="prod_name">${e.name}</p>
                  <span class="prod_weight">${e.weight}</span>
                  <button onclick="addToCart(${e.id})">Добавить</button>`

                  productMenu.append(cart)
    })
}



printMenu(products)

function addToCart(id) {
    let elm = products.find((e)=> e.id == id)
    let older = shoppingCart.find((e) => e.id == id)
    if (elm) {
        if (older) {
            older.count++
        }else{
            shoppingCart.push(elm)
        }
    }
    console.log(shoppingCart);
    localStorage.setItem('orderItems',JSON.stringify(shoppingCart))
    printOrderItems()
}


let totalCount = document.getElementById('totalCount')
let totalPrice = document.getElementById('totalPrice')
let cartList = document.getElementById('cartList')


function printOrderItems() {
    cartList.innerHTML=''
    totalCount.innerHTML = shoppingCart.reduce((sum,e)=>sum+e.count,0)
    totalPrice.innerHTML = shoppingCart.reduce((sum,e)=>sum+(e.count*e.price),0)+'₽'
    shoppingCart.forEach((e)=>{
            cartList.innerHTML+=`<li class="cart-list">
                        <div class="cart-item">
                            <img src="${e.image}" alt="">
                            <div class="cart-item-info">
                                <h5>${e.name}</h5>
                                <span class="weight">${e.weight}г</span>
                                <span class="price">${e.price}₽</span>
                            </div>
                        </div>
                        <div class="counter">
                            <button onclick="changeCount(${e.id},-1)">-</button>
                            <span>${e.count}</span>
                            <button onclick="changeCount(${e.id},1)">+</button>
                        </div>
                    </li>`
    })
}

printOrderItems()


function changeCount(id,n) {
    let older = shoppingCart.find((e)=> e.id == id)
    if (older.count+n>0) {
        older.count+=n
    }else{
        shoppingCart = shoppingCart.filter((e) => e.id !== id)
    }
    
        localStorage.setItem('orderItems',JSON.stringify(shoppingCart))
    printOrderItems()
}



