import { useQuery, useMutation } from "@tanstack/react-query";

import { useMemo, useCallback } from "react";

import ProductCard from "./ProductCard";

import { getProducts, addToCart } from "../api/productsApi";

import useProductFilters from "../hooks/useProductFilters";

function ProductGrid({ setCartCount }) {
  const {
    searchQuery,
    setSearchQuery,

    sortOption,
    setSortOption,
  } = useProductFilters();

  const { data, isLoading, isError } = useQuery({
    queryKey: ["products"],

    queryFn: getProducts,
  });

  const cartMutation = useMutation({
    mutationFn: addToCart,

    onMutate: async (product) => {
      setCartCount((previous) => previous + 1);
    },


    onError: (error, product) => {
      console.log("Cart Error", error);


      setCartCount((previous) => previous - 1);
    },
  });


  const handleAddCart = useCallback(
    (product) => {
      cartMutation.mutate(product);
    },
    [cartMutation],
  );


  const filteredProducts = useMemo(() => {
    if (!data) return [];

    let products = [...data.products];


    if (searchQuery) {
      products = products.filter((product) =>
        product.title.toLowerCase().includes(searchQuery.toLowerCase()),
      );
    }


    if (sortOption === "low") {
      products.sort((a, b) => a.price - b.price);
    }

    if (sortOption === "high") {
      products.sort((a, b) => b.price - a.price);
    }

    return products;
  }, [data, searchQuery, sortOption]);

  if (isLoading) {
    return <div className="spinner"></div>;
  }

  if (isError) {
    return <h2>Something went wrong!</h2>;
  }

  return (
    <div>

      <div className="controls">
        <input
          type="text"
          placeholder="Search products..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />

        <select
          value={sortOption}
          onChange={(e) => setSortOption(e.target.value)}
        >
          <option value="">Sort By Price</option>

          <option value="low">Price Low To High</option>

          <option value="high">Price High To Low</option>
        </select>
      </div>

      <div className="product-grid">
        {filteredProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            addToCart={handleAddCart}
          />
        ))}
      </div>
    </div>
  );
}

export default ProductGrid;
