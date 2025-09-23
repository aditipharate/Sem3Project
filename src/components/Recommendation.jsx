import React, { useState } from "react";
import { ShoppingCart, Star } from "lucide-react";
import { useAppContext } from "../context/AppContext";
import ProductCard from "./ProductCard";

function Recommendation() {
    // Sample data matching your backend structure

    const { recommendationProducts } = useAppContext();
    console.log("Recommendation Products:", recommendationProducts);

    const renderStars = (rating) => {
        return Array.from({ length: 5 }, (_, index) => (
            <Star
                key={index}
                size={14}
                className={
                    index < rating
                        ? "fill-green-500 text-green-500"
                        : "text-gray-300"
                }
            />
        ));
    };

    return (
        <div className="max-w-7xl mx-auto px-4 py-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-8">
                Recommendations for You
            </h2>

            <div className="flex gap-4 overflow-x-auto pb-4">
                {recommendationProducts.map((product, index) => (
                    <ProductCard key={index} product={product} />
                ))}
            </div>
        </div>
    );
}

export default Recommendation;
