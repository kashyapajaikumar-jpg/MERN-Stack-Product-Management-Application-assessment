import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "./components/Navbar";
import ProductList from "./components/ProductList";
import ProductForm from "./components/ProductForm";
import "./App.css";

function App() {
    const [products, setProducts] = useState([]);
    const [source, setSource] = useState("ours");
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);
    const [editProduct, setEditProduct] = useState(null);

    const getProducts = () => {
        setLoading(true);

        let url;

        if (source === "ours") {
            url = "http://localhost:3000/products";
        } else {
            url = "https://fakestoreapi.com/products";
        }

        axios.get(url)
            .then((res) => {
                setProducts(res.data);
                setLoading(false);
            })
            .catch((err) => {
                console.log(err);
                setProducts([]);
                setLoading(false);
            });
    };

    useEffect(() => {
        getProducts();
    }, [source]);

    const addProduct = (product) => {
        axios.post("http://localhost:3000/products", product)
            .then(() => {
                setShowForm(false);
                getProducts();
            })
            .catch((err) => {
                console.log(err);
                alert(
                    err.response?.data?.message ||
                    "Could not add product"
                );
            });
    };

    const updateProduct = (product) => {
        axios.put(
            `http://localhost:3000/products/${editProduct._id}`,
            product
        )
            .then(() => {
                setEditProduct(null);
                setShowForm(false);
                getProducts();
            })
            .catch((err) => {
                console.log(err);
                alert(
                    err.response?.data?.message ||
                    "Could not update product"
                );
            });
    };

    const deleteProduct = (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this product?"
        );

        if (!confirmDelete) {
            return;
        }

        axios.delete(`http://localhost:3000/products/${id}`)
            .then(() => {
                getProducts();
            })
            .catch((err) => {
                console.log(err);
                alert("Could not delete product");
            });
    };

    const openAddForm = () => {
        setEditProduct(null);
        setShowForm(true);

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    };

    const openEditForm = (product) => {
        setEditProduct(product);
        setShowForm(true);

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    };

    const closeForm = () => {
        setShowForm(false);
        setEditProduct(null);
    };

    return (
        <div>
            <Navbar />

            <main className="container">

                <div className="heading">
                    <div>
                        <h1>Products</h1>
                        <p>
                            Manage your products and browse products
                            from the store.
                        </p>
                    </div>

                    {source === "ours" && (
                        <button
                            className="add-button"
                            onClick={openAddForm}
                        >
                            + Add Product
                        </button>
                    )}
                </div>

                <div className="toolbar">

                    <div className="source-buttons">

                        <button
                            className={
                                source === "ours"
                                    ? "active"
                                    : ""
                            }
                            onClick={() => {
                                setSource("ours");
                                closeForm();
                            }}
                        >
                            Our Products
                        </button>

                        <button
                            className={
                                source === "store"
                                    ? "active"
                                    : ""
                            }
                            onClick={() => {
                                setSource("store");
                                closeForm();
                            }}
                        >
                            Store Products
                        </button>

                    </div>

                    <span className="product-count">
                        {products.length} Products
                    </span>

                </div>

                {showForm && source === "ours" && (
                    <ProductForm
                        onSubmit={
                            editProduct
                                ? updateProduct
                                : addProduct
                        }
                        onCancel={closeForm}
                        editProduct={editProduct}
                    />
                )}

                {loading ? (
                    <p className="message">
                        Loading products...
                    </p>
                ) : (
                    <ProductList
                        products={products}
                        source={source}
                        onEdit={openEditForm}
                        onDelete={deleteProduct}
                    />
                )}

            </main>
        </div>
    );
}

export default App;