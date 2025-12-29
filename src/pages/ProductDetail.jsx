import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FaStar, FaHeart, FaFacebookF, FaTwitter, FaPinterestP, FaInstagram, FaShoppingCart } from 'react-icons/fa';
import PageHeader from '../components/PageHeader';
import { useCart } from '../context/CartContext';
import detailImg from '../assets/prod_detail_1.png'; // Placeholder
import './ProductDetail.css';

const ProductDetail = () => {
    const { id } = useParams();
    const [quantity, setQuantity] = useState(1);
    const [activeTab, setActiveTab] = useState('desc');

    // Static data for demo
    const product = {
        id: id,
        name: "Chocolate Cake",
        price: 35.00,
        rating: 5,
        reviews: 2,
        desc: "Indulge in our rich, moist chocolate cake made with premium cocoa and layered with velvety ganache. Perfect for celebrations or a decadent treat.",
        sku: "CK-1025",
        category: "Cakes",
        tags: ["Sweet", "Dessert", "Chocolate"],
        images: [detailImg, detailImg, detailImg]
    };

    const { addToCart } = useCart();

    const handleQtyChange = (val) => {
        if (quantity + val >= 1) setQuantity(quantity + val);
    };

    const handleAddToCart = () => {
        const cartProduct = {
            id: product.id,
            name: product.name,
            price: product.price,
            img: product.images[0],
            desc: product.desc
        };
        addToCart(cartProduct, quantity);
        alert('Added to cart!');
    };

    return (
        <>
            <PageHeader title="Shop Single" breadcrumb="Chocalate Cake" />

            <section className="product-detail-section">
                <div className="container-wide">

                    {/* Top Product Hero */}
                    <div className="product-hero-grid">
                        {/* Left: Images */}
                        <div className="product-gallery">
                            <div className="main-image">
                                <img src={product.images[0]} alt={product.name} />
                            </div>
                            <div className="thumbnail-row">
                                {product.images.map((img, i) => (
                                    <div key={i} className="thumb-item active">
                                        <img src={img} alt="thumb" />
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Right: Info */}
                        <div className="product-summary">
                            <h2 className="p-title">{product.name}</h2>

                            <div className="p-meta-rating">
                                <div className="p-stars">
                                    {[...Array(5)].map((_, i) => <FaStar key={i} />)}
                                </div>
                                <span className="p-review-count">({product.reviews} Customer Reviews)</span>
                            </div>

                            <div className="p-price">${product.price.toFixed(2)}</div>

                            <p className="p-desc-short">{product.desc}</p>

                            <div className="p-add-form">
                                <div className="qty-control">
                                    <button onClick={() => handleQtyChange(-1)}>-</button>
                                    <input type="text" value={quantity} readOnly />
                                    <button onClick={() => handleQtyChange(1)}>+</button>
                                </div>
                                <button className="btn-add-cart" onClick={handleAddToCart}>Add to Cart</button>
                                <button className="btn-wishlist"><FaHeart /></button>
                            </div>

                            <div className="p-meta-info">
                                <p><strong>SKU:</strong> {product.sku}</p>
                                <p><strong>Category:</strong> {product.category}</p>
                                <p><strong>Tags:</strong> {product.tags.join(', ')}</p>
                            </div>

                            <div className="p-share">
                                <span>Share:</span>
                                <div className="share-icons">
                                    <a href="#"><FaFacebookF /></a>
                                    <a href="#"><FaTwitter /></a>
                                    <a href="#"><FaPinterestP /></a>
                                    <a href="#"><FaInstagram /></a>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Tabs Section */}
                    <div className="product-tabs-wrapper">
                        <div className="tabs-header">
                            <button
                                className={activeTab === 'desc' ? 'active' : ''}
                                onClick={() => setActiveTab('desc')}
                            >Description</button>
                            <button
                                className={activeTab === 'info' ? 'active' : ''}
                                onClick={() => setActiveTab('info')}
                            >Additional Info</button>
                            <button
                                className={activeTab === 'reviews' ? 'active' : ''}
                                onClick={() => setActiveTab('reviews')}
                            >Reviews ({product.reviews})</button>
                        </div>

                        <div className="tabs-content">
                            {activeTab === 'desc' && (
                                <div className="tab-pane fade-in">
                                    <p>Experience the ultimate chocolate delight with our signature Chocolate Cake. We start with high-quality dark chocolate sourced from sustainable farms, blending it into a batter that bakes up incredibly moist and fluffy.</p>
                                    <p>Inside, you'll find layers of smooth, rich chocolate buttercream that melts in your mouth. Finished with a glossy ganache drip and hand-piped rosettes, this cake is as beautiful as it is delicious.</p>
                                </div>
                            )}
                            {activeTab === 'info' && (
                                <div className="tab-pane fade-in">
                                    <table className="info-table">
                                        <tbody>
                                            <tr>
                                                <th>Weight</th>
                                                <td>1.5 kg</td>
                                            </tr>
                                            <tr>
                                                <th>Dimensions</th>
                                                <td>20 x 20 x 15 cm</td>
                                            </tr>
                                            <tr>
                                                <th>Allergens</th>
                                                <td>Eggs, Milk, Wheat, Soy</td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>
                            )}
                            {activeTab === 'reviews' && (
                                <div className="tab-pane fade-in">
                                    <p><strong>Reviewer 1:</strong> Absolutely delicious! Best cake I've ever had.</p>
                                    <p><strong>Reviewer 2:</strong> Perfect balance of sweetness.</p>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Related Products placeholder */}
                    <div className="related-products">
                        <h3 className="section-title-md">Related Products</h3>
                        <div className="related-grid">
                            {/* Reuse existing Shop Card style or simplify */}
                            <div className="simple-prod-card">
                                <div className="s-img" style={{ backgroundImage: `url(${detailImg})` }}></div>
                                <h4>Glazed Donut</h4>
                                <span>$3.50</span>
                            </div>
                            <div className="simple-prod-card">
                                <div className="s-img" style={{ backgroundImage: `url(${detailImg})` }}></div>
                                <h4>Vanilla Cupcake</h4>
                                <span>$4.00</span>
                            </div>
                            <div className="simple-prod-card">
                                <div className="s-img" style={{ backgroundImage: `url(${detailImg})` }}></div>
                                <h4>Berry Danish</h4>
                                <span>$8.00</span>
                            </div>
                        </div>
                    </div>

                </div>
            </section>
        </>
    );
};

export default ProductDetail;
