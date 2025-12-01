export const fetchProducts = async () => { 
    const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/v1/products`,
    );
    if (!response.ok) {
        throw new Error("Failed to fetch products");
    }
    return response.json();
};