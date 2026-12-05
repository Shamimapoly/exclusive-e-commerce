"use client";

import axios from "axios";
import { createContext, useEffect, useState } from "react";

export const DataContext = createContext(null);

export function DataProvider({ children }) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [cartItems, setCartItems] = useState([]);
  const [wishlistItems, setWishlistItems] = useState([]);

  function addToCart(productId, quantity = 1) {
    setCartItems((currentItems) => {
      const existingItem = currentItems.find(
        (item) => item.productId === productId,
      );

      if (existingItem) {
        return currentItems.map((item) =>
          item.productId === productId
            ? { ...item, quantity: item.quantity + quantity }
            : item,
        );
      }

      return [...currentItems, { productId, quantity }];
    });
  }

  function updateCartQuantity(productId, quantity) {
    setCartItems((currentItems) =>
      currentItems.map((item) =>
        item.productId === productId ? { ...item, quantity } : item,
      ),
    );
  }

  function removeFromCart(productId) {
    setCartItems((currentItems) =>
      currentItems.filter((item) => item.productId !== productId),
    );
  }

  function toggleWishlist(productId) {
    setWishlistItems((currentItems) =>
      currentItems.includes(productId)
        ? currentItems.filter((id) => id !== productId)
        : [...currentItems, productId],
    );
  }

  function removeFromWishlist(productId) {
    setWishlistItems((currentItems) =>
      currentItems.filter((id) => id !== productId),
    );
  }

  useEffect(() => {
    let cancelled = false;

    async function viewProducts() {
      try {
        const response = await axios.get("https://dummyjson.com/products");
        if (!Array.isArray(response.data.products)) {
          throw new Error("The products API returned an invalid response.");
        }

        const apiProducts = response.data.products.map((product) => ({
          id: product.id,
          name: product.title,
          image: product.thumbnail,
          images:
            Array.isArray(product.images) && product.images.length > 0
              ? product.images.filter(
                  (image) => typeof image === "string" && image.length > 0,
                )
              : [product.thumbnail],
          price: product.price,
          oldPrice:
            product.discountPercentage > 0 &&
            product.discountPercentage < 100
              ? Math.round(
                  product.price / (1 - product.discountPercentage / 100),
                )
              : undefined,
          rating: product.rating,
          reviews: Array.isArray(product.reviews) ? product.reviews.length : 0,
          category: product.category,
          color: product.color,
          description: product.description,
        }));

        if (!cancelled) {
          setData(apiProducts);
        }
      } catch (requestError) {
        console.error("Failed to load products from DummyJSON.", requestError);
        if (!cancelled) {
          setError("Unable to load products. Please try again later.");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    viewProducts();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <DataContext.Provider
      value={{
        data,
        loading,
        error,
        cartItems,
        addToCart,
        updateCartQuantity,
        removeFromCart,
        wishlistItems,
        toggleWishlist,
        removeFromWishlist,
      }}
    >
      {children}
    </DataContext.Provider>
  );
}
