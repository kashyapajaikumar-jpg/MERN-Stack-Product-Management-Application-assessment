import { useEffect, useState } from "react";

function ProductForm({
    onSubmit,
    onCancel,
    editProduct
}) {
    const [form, setForm] = useState({
        title: "",
        price: "",
        image: "",
        rating: ""
    });

    const [errors, setErrors] = useState({});
    const [imageError, setImageError] = useState(false);

    useEffect(() => {
        if (editProduct) {
            setForm({
                title: editProduct.title || "",
                price: editProduct.price || "",
                image: editProduct.image || "",
                rating: editProduct.rating ?? ""
            });
        } else {
            setForm({
                title: "",
                price: "",
                image: "",
                rating: ""
            });
        }

        setErrors({});
        setImageError(false);
    }, [editProduct]);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setForm({
            ...form,
            [name]: value
        });

        setErrors({
            ...errors,
            [name]: ""
        });

        if (name === "image") {
            setImageError(false);
        }
    };

    const validate = () => {
        const newErrors = {};

        if (!form.title.trim()) {
            newErrors.title = "Product name is required";
        } else if (form.title.trim().length < 5) {
            newErrors.title =
                "Product name must be at least 5 characters";
        } else if (form.title.trim().length > 100) {
            newErrors.title =
                "Product name cannot exceed 100 characters";
        }

        if (form.price === "") {
            newErrors.price = "Price is required";
        } else if (Number(form.price) <= 0) {
            newErrors.price =
                "Price must be greater than 0";
        }

        if (!form.image.trim()) {
            newErrors.image =
                "Product image URL is required";
        } else {
            try {
                const url = new URL(form.image);

                if (
                    url.protocol !== "http:" &&
                    url.protocol !== "https:"
                ) {
                    newErrors.image =
                        "Please enter a valid image URL";
                }
            } catch {
                newErrors.image =
                    "Please enter a valid image URL";
            }
        }

        if (form.rating === "") {
            newErrors.rating =
                "Rating is required";
        } else if (
            Number(form.rating) < 0 ||
            Number(form.rating) > 5
        ) {
            newErrors.rating =
                "Rating must be between 0 and 5";
        }

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!validate()) {
            return;
        }

        const product = {
            title: form.title.trim(),
            price: Number(form.price),
            image: form.image.trim(),
            rating: Number(form.rating)
        };

        onSubmit(product);
    };

    return (
        <div className="form-container">

            <div className="form-heading">

                <div>
                    <h2>
                        {editProduct
                            ? "Edit Product"
                            : "Add Product"}
                    </h2>

                    <p>
                        {editProduct
                            ? "Update the product information."
                            : "Add a new product to your collection."}
                    </p>
                </div>

                <button
                    type="button"
                    className="close-button"
                    onClick={onCancel}
                >
                    ×
                </button>

            </div>

            <form onSubmit={handleSubmit}>

                <div className="form-grid">

                    <div className="form-group">

                        <label>
                            Product Name
                        </label>

                        <input
                            type="text"
                            name="title"
                            value={form.title}
                            onChange={handleChange}
                            placeholder="e.g. Wireless Keyboard"
                        />

                        {errors.title && (
                            <span className="error">
                                {errors.title}
                            </span>
                        )}

                    </div>

                    <div className="form-group">

                        <label>
                            Price (₹)
                        </label>

                        <input
                            type="number"
                            name="price"
                            value={form.price}
                            onChange={handleChange}
                            placeholder="e.g. 1499"
                            min="0.01"
                            step="0.01"
                        />

                        {errors.price && (
                            <span className="error">
                                {errors.price}
                            </span>
                        )}

                    </div>

                    <div className="form-group full-width">

                        <label>
                            Product Image URL
                        </label>

                        <input
                            type="url"
                            name="image"
                            value={form.image}
                            onChange={handleChange}
                            placeholder="https://example.com/product.jpg"
                        />

                        {errors.image && (
                            <span className="error">
                                {errors.image}
                            </span>
                        )}

                        {form.image && !errors.image && (
                            <div className="image-preview">

                                {!imageError ? (
                                    <img
                                        src={form.image}
                                        alt="Preview"
                                        onError={() =>
                                            setImageError(true)
                                        }
                                    />
                                ) : (
                                    <span>
                                        Image could not be loaded
                                    </span>
                                )}

                            </div>
                        )}

                    </div>

                    <div className="form-group">

                        <label>
                            Rating
                        </label>

                        <input
                            type="number"
                            name="rating"
                            value={form.rating}
                            onChange={handleChange}
                            placeholder="0 - 5"
                            min="0"
                            max="5"
                            step="0.1"
                        />

                        {errors.rating && (
                            <span className="error">
                                {errors.rating}
                            </span>
                        )}

                    </div>

                </div>

                <div className="form-buttons">

                    <button
                        type="button"
                        className="cancel-button"
                        onClick={onCancel}
                    >
                        Cancel
                    </button>

                    <button
                        type="submit"
                        className="save-button"
                    >
                        {editProduct
                            ? "Save Changes"
                            : "Add Product"}
                    </button>

                </div>

            </form>

        </div>
    );
}

export default ProductForm;