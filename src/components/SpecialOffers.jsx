import React from 'react';
import { BsStars } from 'react-icons/bs';
import { FaShoppingCart } from 'react-icons/fa';
import basketImg from '../assets/offer_basket.png';
import thumbImg from '../assets/offer_thumb.png';
import { useCart } from '../context/CartContext';
import './SpecialOffers.css';
import { Link } from 'react-router-dom';

const leftItems = [
    { id: 101, name: "Cupcake", desc: "Delightfully moist and perfectly portioned.", price: 24.95 },
    { id: 102, name: "Multigrain Loaf", desc: "A wholesome blend of grains and seeds.", price: 55.00 },
    { id: 103, name: "Cinnamon Roll", desc: "Soft, fluffy rolls swirled with cinnamon.", price: 39.95 },
];

const rightItems = [
    { id: 104, name: "Cheesecake", desc: "Creamy smooth cheesecake on butter crust.", price: 50.00 },
    { id: 105, name: "Red Velvet", desc: "Moist & vibrant red velvet cake.", price: 70.50 },
    { id: 106, name: "Cheese Scone", desc: "Buttery, crumbly scones baked with cheddar.", price: 60.00 },
];

const SpecialOffers = () => {
    const { addToCart } = useCart();

    const handleAdd = (item) => {
        addToCart({
            id: item.id,
            name: item.name,
            price: item.price,
            img: thumbImg,
            desc: item.desc
        });
        alert('Added to cart!');
    };

    return (
        <section className="section-padding special-offers-section">
            <div className="container-wide">

                {/* Header */}
                <div className="text-center mb-5">
                    <span className="sub-tag-center"><BsStars className="sparkle-icon" /> Special offers</span>
                    <h2 className="section-title-large">
                        Sweet savings and limited-time<br />
                        treats you <em>don't want to miss</em>
                    </h2>
                </div>

                {/* Main Grid */}
                <div className="offers-grid">

                    {/* Left Column */}
                    <div className="offers-col">
                        {leftItems.map(item => (
                            <div key={item.id} className="offer-item">
                                <div className="offer-thumb">
                                    <img src={thumbImg} alt={item.name} />
                                </div>
                                <div className="offer-details">
                                    <h3>{item.name}</h3>
                                    <p>{item.desc}</p>
                                    <span className="offer-price">Price: ${item.price.toFixed(2)}</span>
                                </div>
                                <button className="offer-add-btn" onClick={() => handleAdd(item)}><FaShoppingCart /></button>
                            </div>
                        ))}
                    </div>

                    {/* Center Column - Arch Card */}
                    <div className="offers-center-col">
                        <div className="arch-card">
                            <div className="arch-content">
                                <h3>Best offers</h3>
                                <p>A Little Thank You, from Us to You!</p>
                                <Link to="/shop" className="view-all-link">
                                    View All Offers <span>↗</span>
                                </Link>
                            </div>
                            <div className="arch-image-container">
                                <img src={basketImg} alt="Bread Basket" className="basket-img" />
                            </div>
                        </div>
                    </div>

                    {/* Right Column */}
                    <div className="offers-col">
                        {rightItems.map(item => (
                            <div key={item.id} className="offer-item">
                                <div className="offer-thumb">
                                    <img src={thumbImg} alt={item.name} />
                                </div>
                                <div className="offer-details">
                                    <h3>{item.name}</h3>
                                    <p>{item.desc}</p>
                                    <span className="offer-price">Price: ${item.price.toFixed(2)}</span>
                                </div>
                                <button className="offer-add-btn" onClick={() => handleAdd(item)}><FaShoppingCart /></button>
                            </div>
                        ))}
                    </div>

                </div>

            </div>
        </section>
    );
};

export default SpecialOffers;
