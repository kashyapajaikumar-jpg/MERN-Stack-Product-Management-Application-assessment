import ProductCard from "./ProductCard";

function ProductList({
    products,
    source,
    onEdit,
    onDelete
}) {
    if (products.length === 0) {
        return (
            <div className="empty-products">

                <h3>No products found</h3>

                <p>
                    There are currently no products to display.
                </p>

            </div>
        );
    }

    return (
        <div className="product-list">

            {products.map((product) => (
                <ProductCard
                    key={product._id || product.id}
                    product={product}
                    source={source}
                    onEdit={onEdit}
                    onDelete={onDelete}
                />
            ))}

        </div>
    );
}

export default ProductList;