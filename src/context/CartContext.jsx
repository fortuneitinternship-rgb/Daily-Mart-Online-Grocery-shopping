import { createContext, useContext, useState, useEffect } from "react";

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);

  // LOAD ORDERS FROM LOCAL STORAGE
  const [orders, setOrders] = useState(() => {
    try {
      const savedOrders =
        localStorage.getItem("dailyMartOrders") ||
        localStorage.getItem("orders");

      return savedOrders ? JSON.parse(savedOrders) : [];
    } catch (error) {
      console.error("Error loading orders:", error);
      return [];
    }
  });

  // SAVE ORDERS TO LOCAL STORAGE
  useEffect(() => {
    localStorage.setItem("dailyMartOrders", JSON.stringify(orders));

    // Keep the old storage key synchronized
    localStorage.setItem("orders", JSON.stringify(orders));
  }, [orders]);

  // =========================
  // ADD TO CART
  // =========================

  const addToCart = (product) => {
    setCart((previousCart) => {
      const existingProduct = previousCart.find(
        (item) => item.id === product.id,
      );

      if (existingProduct) {
        return previousCart.map((item) =>
          item.id === product.id
            ? {
                ...item,
                quantity: item.quantity + 1,
              }
            : item,
        );
      }

      return [
        ...previousCart,
        {
          ...product,
          quantity: 1,
        },
      ];
    });
  };

  // =========================
  // REMOVE FROM CART
  // =========================

  const removeFromCart = (id) => {
    setCart((previousCart) => previousCart.filter((item) => item.id !== id));
  };

  // =========================
  // UPDATE QUANTITY
  // =========================

  const updateQuantity = (id, quantity) => {
    setCart((previousCart) =>
      previousCart.map((item) =>
        item.id === id
          ? {
              ...item,
              quantity: Math.max(1, Number(quantity)),
            }
          : item,
      ),
    );
  };

  // =========================
  // ADD TO WISHLIST
  // =========================

  const addToWishlist = (product) => {
    setWishlist((previousWishlist) => {
      const exists = previousWishlist.some((item) => item.id === product.id);

      if (exists) {
        return previousWishlist;
      }

      return [...previousWishlist, product];
    });
  };

  // =========================
  // REMOVE FROM WISHLIST
  // =========================

  const removeFromWishlist = (id) => {
    setWishlist((previousWishlist) =>
      previousWishlist.filter((item) => item.id !== id),
    );
  };

  // =========================
  // TOGGLE WISHLIST
  // =========================

  const toggleWishlist = (product) => {
    const exists = wishlist.some((item) => item.id === product.id);

    if (exists) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  // =========================
  // PLACE ORDER
  // =========================

  const placeOrder = (customerDetails) => {
    if (cart.length === 0) {
      return null;
    }

    const subtotal = cart.reduce(
      (total, item) => total + Number(item.price) * item.quantity,
      0,
    );

    const deliveryFee = subtotal === 0 || subtotal >= 700 ? 0 : 25;

    const totalAmount = subtotal + deliveryFee;

    const newOrder = {
      id: `DM${Date.now()}`,

      date: new Date().toISOString(),

      // CUSTOMER DETAILS
      customer: {
        name: customerDetails.name,
        email: customerDetails.email,
        phone: customerDetails.phone,
        address: customerDetails.address,
        pincode: customerDetails.pincode,
      },

      // Additional customer fields for easy admin access
      customerName: customerDetails.name,
      email: customerDetails.email,
      phone: customerDetails.phone,
      address: customerDetails.address,

      // ORDER PRODUCTS
      items: cart.map((item) => ({
        ...item,
      })),

      products: cart.map((item) => ({
        ...item,
      })),

      // PRICE DETAILS
      subtotal,
      deliveryFee,
      total: totalAmount,
      amount: totalAmount,

      // PAYMENT DETAILS
      payment: customerDetails.payment,

      // ORDER STATUS
      status: "Pending",
      trackingStep: 0,
    };

    // SAVE ORDER
    setOrders((previousOrders) => [newOrder, ...previousOrders]);

    // CLEAR CART
    setCart([]);

    return newOrder;
  };

  // =========================
  // UPDATE ORDER STATUS
  // =========================

  const updateOrderStatus = (orderId, newStatus) => {
    setOrders((previousOrders) =>
      previousOrders.map((order) =>
        order.id === orderId
          ? {
              ...order,
              status: newStatus,
            }
          : order,
      ),
    );
  };

  // =========================
  // CANCEL ORDER
  // =========================

  const cancelOrder = (orderId) => {
    setOrders((previousOrders) =>
      previousOrders.map((order) =>
        order.id === orderId && order.status !== "Delivered"
          ? {
              ...order,
              status: "Cancelled",
            }
          : order,
      ),
    );
  };

  // =========================
  // CONTEXT PROVIDER
  // =========================

  return (
    <CartContext.Provider
      value={{
        cart,
        wishlist,
        orders,

        addToCart,
        removeFromCart,
        updateQuantity,

        addToWishlist,
        removeFromWishlist,
        toggleWishlist,

        placeOrder,
        updateOrderStatus,
        cancelOrder,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

// CUSTOM HOOK
export function useCart() {
  return useContext(CartContext);
}
