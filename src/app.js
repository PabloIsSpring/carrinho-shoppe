import * as cartService from "./service/carrinho.js";
import criarItem from "./service/item.js";

const myCart = [];
const myWhishList = [];

console.log("Welcome to the your Shopee Cart!");

const item1 = await criarItem("hotwheels ferrari", 20.99, 1);
const item2 = await criarItem("hotwheels lamborghini", 39.99, 3);

await cartService.adicionarItemCarrinho(myCart, item1);
await cartService.adicionarItemCarrinho(myCart, item2);

await cartService.removeItemCarrinho(myCart, item2);
await cartService.removeItemCarrinho(myCart, item2);
await cartService.removeItemCarrinho(myCart, item2);

await cartService.mostrarCarrinho(myCart);

await cartService.calculatoTotal(myCart);