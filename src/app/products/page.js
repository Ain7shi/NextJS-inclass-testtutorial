"use client";
import { fetchProducts } from '@/lib/api/products';
import React, { useEffect, useState } from 'react';

export default function(){
    const [products, setProducts] = useState([]);
    // const [isLoading ,setIsLoading] = useState(true);
    const loadProducts = async () => {
        try {
            const data = await fetchProducts();
            setProducts(data?.data || []);
        } catch (err) {
            console.error("Failed to load products:", err);
        } finally {
            //  setIsLoading(false);
        }
    };

    useEffect(() => {
        loadProducts();
    }, []);

    return(
        <div className="mt-6 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 xl:gap-x-8">
            {products.map((product)=>(
                <div key={product.id} className="group relative">
                <img
                    alt={product.product_name}
                    src={product.img_url}
                    className="aspect-square w-full rounded-md bg-gray-200 object-cover group-
                    hover:opacity-75 lg:aspect-auto lg:h-80"
                />
                <div className="mt-4 flex justify-between">
                    <div>
                        <h3 className="text-sm text-gray-700">
                        {product.product_name}
                        </h3>
                        <p className="mt-1 text-sm text-gray-500">
                            {product.description}
                        </p>
                    </div>
                    <p className="text-sm font-medium text-gray-900">
                        ${product.price}
                    </p>
                    </div>
                </div>
            ))}
        </div>
    )
}