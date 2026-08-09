function ProductCard({
    product,
    source,
    onEdit,
    onDelete
}) {
    const rating =
        product.rating?.rate ?? product.rating;

    const isOurProduct = source === "ours";

    return (
        <div className="product-card">

            <div className="image-box">

                <img
                    src={product.image}
                    alt={product.title}
                />

            </div>

            <div className="product-info">

                <h3>{product.title}</h3>

                <div className="product-bottom">

                    <p className="price">
                        {isOurProduct ? "₹" : "$"}
                        {Number(product.price).toFixed(2)}
                    </p>

                    <p className="rating">
                        ★ {Number(rating).toFixed(1)}
                    </p>

                </div>

                {isOurProduct && (
                    <div className="card-buttons">

                        <button
                            className="edit-button"
                            onClick={() => onEdit(product)}
                        >
                            Edit
                        </button>

                        <button
                            className="delete-button"
                            onClick={() =>
                                onDelete(product._id)
                            }
                        >
                            Delete
                        </button>

                    </div>
                )}

            </div>

        </div>
    );
}

export default ProductCard;