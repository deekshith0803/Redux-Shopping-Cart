import React from "react";
import products from "../product/product";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../redux/cartSlice";
import CartCard from "./CartCard";

const Cart = () => {
  const dispatch = useDispatch();

  const cartItems = useSelector((state) => state.cart.items);

  const totalPrice = cartItems.reduce((total, current) => {
    return total + current.price * current.quantity;
  }, 0);

  return (
    <div className="flex flex-col items-center justify-center mx-auto mt-10 bg-pink-50 border rounded-2xl w-6xl">
      <div className="flex flex-col w-full gap-5 p-5 px-9">
        <h1 className="text-4xl text-center font-bold">🛍️ Shopping Cart</h1>
        <h3 className="text-start text-2xl">🛒 Products</h3>
      </div>

      <div className="flex gap-7 p-3 w-full">
        {products.map((product) => (
          <div
            key={product.id}
            className="flex flex-col gap-4 border p-4 w-full"
          >
            <h2 className="text-2xl font-bold">{product.name}</h2>
            <p>{product.price}</p>
            <button
              onClick={() => {
                dispatch(addToCart(product));
              }}
              className="text-center w-full bg-pink-500 rounded-2xl py-2 text-pink-50"
            >
              Add to cart
            </button>
          </div>
        ))}
      </div>
      <div className="flex items-start w-full p-5 px-9">
        <h3 className="text-start text-2xl">🧺 Cart</h3>
      </div>
      {cartItems.length === 0 ? (
        <div className="text-center p-5">
          <h2 className="text-3xl">Cart is empty</h2>
        </div>
      ) : (
        cartItems.map((cartData) => (
          <CartCard key={cartData.id} cartData={cartData} />
        ))
      )}
      <div className="w-full p-5 px-16">
        <h3 className="text-end font-bold text-2xl">Total : {totalPrice}</h3>
      </div>
    </div>
  );
};

export default Cart;
