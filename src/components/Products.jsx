import React from 'react';
import { Link } from 'react-router-dom';
import { FaShoppingCart, FaHeart, FaEye } from 'react-icons/fa';
import { useCart } from '../context/CartContext';
import prod1 from '../assets/prod_1.png';
import prod2 from '../assets/prod_2.png';
import prod3 from '../assets/prod_3.png';
import prod4 from '../assets/prod_4.png';
import prod5 from '../assets/prod_5.png';
import prod6 from '../assets/prod_6.png';
import '../pages/Shop.css'; // Reuse Shop styles
import './Products.css'; // Keep original for section padding etc.

const products = [
    { id: 1, name: "Sourdough Loaf", price: 12.00, img: prod1, category: "Bread" },
    { id: 2, name: "Chocolate Cookie", price: 5.50, img: prod2, category: "Cookies" },
    { id: 3, name: "Berry Danish", price: 8.00, img: prod3, category: "Pastries" },
    { id: 4, name: "glazed Donut", price: 3.50, img: prod4, category: "Donuts" },
    { id: 5, name: "Vanilla Cupcake", price: 4.00, img: prod5, category: "Cupcakes" },
    { id: 6, name: "Croissant", price: 6.00, img: prod6, category: "Bakery" },
];

const Products = () => {
    const { addToCart } = useCart();

    return (
        <section id="products" className="section-padding products-section">
            <div className="container">
                <div className="text-center mb-lg">
                    <h4 className="section-subtitle">Our Menu</h4>
                    <h2 className="section-title">Fresh from the Bakery</h2>
                </div>

                <div className="products-grid-shop" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
                    {products.map(product => (
                        <div key={product.id} className="shop-product-card">
                            <div className="prod-img-box">
                                <Link to={`/shop/${product.id}`}>
                                    <img src={product.img} alt={product.name} />
                                </Link>
                                <div className="prod-actions-overlay">
                                    <button title="Add to Cart" onClick={() => {
                                        addToCart({
                                            id: product.id,
                                            name: product.name,
                                            price: product.price,
                                            img: product.img,
                                            desc: "Delicious bakery item."
                                        });
                                        alert("Added to cart!");
                                    }}><FaShoppingCart /></button>
                                    <button title="Wishlist"><FaHeart /></button>
                                    <button title="Quick View"><FaEye /></button>
                                </div>
                                {product.id % 3 === 0 && <span className="badge-sale">Sale!</span>}
                            </div>
                            <div className="prod-info-box">
                                <span className="prod-cat">{product.category}</span>
                                <Link to={`/shop/${product.id}`}>
                                    <h3>{product.name}</h3>
                                </Link>
                                <div className="prod-price">${product.price.toFixed(2)}</div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="text-center" style={{ marginTop: '4rem' }}>
                    <Link to="/shop" className="btn btn-outline">View Full Menu</Link>
                </div>
            </div>
        </section>
    );
};

export default Products;
