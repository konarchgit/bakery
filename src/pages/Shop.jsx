import React, { useState } from 'react';
import { FaSearch, FaChevronRight, FaShoppingCart, FaHeart, FaEye } from 'react-icons/fa';
import { BsGridFill, BsListUl } from 'react-icons/bs';
import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import { useCart } from '../context/CartContext';
import prod1 from '../assets/prod_1.png';
import prod2 from '../assets/prod_2.png';
import prod3 from '../assets/prod_3.png';
import prod4 from '../assets/prod_4.png';
import prod5 from '../assets/prod_5.png';
import prod6 from '../assets/prod_6.png';
import './Shop.css';

const categories = [
    { name: "Bakery", count: 12 },
    { name: "Bread", count: 8 },
    { name: "Cupcakes", count: 15 },
    { name: "Donuts", count: 6 },
    { name: "Cookies", count: 10 },
    { name: "Pastries", count: 9 },
];

const products = [
    { id: 1, name: "Sourdough Loaf", price: 12.00, img: prod1, category: "Bread" },
    { id: 2, name: "Chocolate Cookie", price: 5.50, img: prod2, category: "Cookies" },
    { id: 3, name: "Berry Danish", price: 8.00, img: prod3, category: "Pastries" },
    { id: 4, name: "glazed Donut", price: 3.50, img: prod4, category: "Donuts" },
    { id: 5, name: "Vanilla Cupcake", price: 4.00, img: prod5, category: "Cupcakes" },
    { id: 6, name: "Croissant", price: 6.00, img: prod6, category: "Bakery" },
    { id: 7, name: "Rye Bread", price: 14.00, img: prod1, category: "Bread" },
    { id: 8, name: "Macarons", price: 18.00, img: prod2, category: "Cookies" }, // Using placeholders
    { id: 9, name: "Bagel", price: 3.00, img: prod3, category: "Bread" },
];

const Shop = () => {
    const { addToCart } = useCart();
    const [viewMode, setViewMode] = useState('grid');
    const [priceRange, setPriceRange] = useState(50);

    return (
        <>
            <PageHeader title="Our Shop" breadcrumb="Shop" />

            <section className="shop-section">
                <div className="container-wide shop-container">

                    {/* Sidebar */}
                    <aside className="shop-sidebar">
                        {/* Search */}
                        <div className="sidebar-widget search-widget">
                            <h4 className="widget-title">Search</h4>
                            <div className="search-box">
                                <input type="text" placeholder="Search products..." />
                                <button><FaSearch /></button>
                            </div>
                        </div>

                        {/* Categories */}
                        <div className="sidebar-widget category-widget">
                            <h4 className="widget-title">Categories</h4>
                            <ul>
                                {categories.map((cat, idx) => (
                                    <li key={idx}>
                                        <a href="#">
                                            <span className="cat-name"><FaChevronRight className="cat-icon" /> {cat.name}</span>
                                            <span className="cat-count">({cat.count})</span>
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Price Filter */}
                        <div className="sidebar-widget price-widget">
                            <h4 className="widget-title">Filter by Price</h4>
                            <div className="price-slider-io">
                                <input
                                    type="range"
                                    min="0"
                                    max="100"
                                    value={priceRange}
                                    onChange={(e) => setPriceRange(e.target.value)}
                                />
                                <div className="price-label">
                                    Price: $0 - ${priceRange}
                                </div>
                            </div>
                            <button className="btn-filter">Filter</button>
                        </div>

                        {/* Popular Tags */}
                        <div className="sidebar-widget display-tags">
                            <h4 className="widget-title">Popular Tags</h4>
                            <div className="tag-cloud">
                                <span>Sweet</span><span>Organic</span><span>Vegan</span>
                                <span>Tasty</span><span>Bread</span><span>Cakes</span>
                            </div>
                        </div>
                    </aside>

                    {/* Main Content */}
                    <main className="shop-content">

                        {/* Toolbar */}
                        <div className="shop-toolbar">
                            <p className="results-count">Showing 1–9 of 12 results</p>
                            <div className="toolbar-actions">
                                <select className="sort-select">
                                    <option>Default Sorting</option>
                                    <option>Price: Low to High</option>
                                    <option>Price: High to Low</option>
                                    <option>Newest First</option>
                                </select>
                                <div className="view-toggles">
                                    <button
                                        className={viewMode === 'grid' ? 'active' : ''}
                                        onClick={() => setViewMode('grid')}
                                    ><BsGridFill /></button>
                                    <button
                                        className={viewMode === 'list' ? 'active' : ''}
                                        onClick={() => setViewMode('list')}
                                    ><BsListUl /></button>
                                </div>
                            </div>
                        </div>

                        {/* Products Grid */}
                        <div className={`products-grid-shop ${viewMode === 'list' ? 'list-view' : ''}`}>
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
                                        {viewMode === 'list' && <p className="prod-desc">Freshly baked with organic ingredients and love. Perfect for your morning coffee or tea.</p>}
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Pagination */}
                        <div className="pagination">
                            <span className="page-num active">1</span>
                            <span className="page-num">2</span>
                            <span className="page-num"><FaChevronRight /></span>
                        </div>

                    </main>

                </div>
            </section>
        </>
    );
};

export default Shop;
