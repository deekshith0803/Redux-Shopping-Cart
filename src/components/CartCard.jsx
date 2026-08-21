import React from "react";
import { useDispatch } from "react-redux";
import { removeCartItem, updateQuantity } from "../redux/cartSlice";

const CartCard = ({ cartData }) => {
  //   console.log(cartData);

  const dispatch = useDispatch();

  return (
    <div className=" flex border w-5xl justify-between p-5 px-16 m-5 mx-auto">
      <div className="flex flex-col">
        <h2 className="font-bold text-lg">
          {cartData.name}
          {" - "}
          <span>
            ₹{cartData.price * cartData.quantity} x {cartData.quantity}
          </span>
        </h2>
        <div className="flex gap-4 w-f">
          <p>Quantity</p>
          <input
            type="number"
            className="w-10 text-center bg-white"
            min={0}
            value={cartData.quantity}
            onChange={(e) => {
              dispatch(
                updateQuantity({
                  id: cartData.id,
                  quantity: Number(e.target.value),
                }),
              );
            }}
          />
        </div>
      </div>
      <div className="flex items-center justify-center">
        <button
          onClick={() => {
            dispatch(removeCartItem(cartData.id));
          }}
          className="bg-red-500 text-white rounded text-lg p-1 px-7"
        >
          remove
        </button>
      </div>
    </div>
  );
};

export default CartCard;
