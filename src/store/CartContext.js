
import React, { useState } from "react";

const CartContext = React.createContext({
  items: [],
  totalAmount: 0,
  totalQuantity: 0,
  addItem: (item) => {},
  removeItem: (id) => {},
});

export function CartProvider(props) {
  const [cartItems, setCartItems] = useState([]);

  const addItemHandler = (item) => {
    setCartItems((prevItems) => {
      const existingItemIndex = prevItems.findIndex(
        (cartItem) => cartItem.id === item.id
      );

      const existingItem = prevItems[existingItemIndex];

      if (existingItem) {
        const updatedItem = {
          ...existingItem,
          amount: existingItem.amount + item.amount,
        };

        const updatedItems = [...prevItems];
        updatedItems[existingItemIndex] = updatedItem;

        return updatedItems;
      }

      return [...prevItems, item];
    });
  };

  const removeItemHandler = (id) => {
    setCartItems((prevItems) => {
      const existingItemIndex = prevItems.findIndex(
        (item) => item.id === id
      );

      if (existingItemIndex === -1) {
        return prevItems;
      }

      const existingItem = prevItems[existingItemIndex];

      if (existingItem.amount === 1) {
        return prevItems.filter((item) => item.id !== id);
      }

      const updatedItem = {
        ...existingItem,
        amount: existingItem.amount - 1,
      };

      const updatedItems = [...prevItems];
      updatedItems[existingItemIndex] = updatedItem;

      return updatedItems;
    });
  };

  const totalAmount = cartItems.reduce((total, item) => {
    return total + item.price * item.amount;
  }, 0);

  const totalQuantity = cartItems.reduce((total, item) => {
    return total + item.amount;
  }, 0);

  const cartContext = {
    items: cartItems,
    totalAmount: totalAmount,
    totalQuantity: totalQuantity,
    addItem: addItemHandler,
    removeItem: removeItemHandler,
  };

  return (
    <CartContext.Provider value={cartContext}>
      {props.children}
    </CartContext.Provider>
  );
}

export default CartContext;
