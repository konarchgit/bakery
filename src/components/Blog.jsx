import React from 'react';
import { BsStars } from 'react-icons/bs';
import { FaArrowRight } from 'react-icons/fa';
import blog1 from '../assets/blog_1.png';
import blog2 from '../assets/blog_2.png';
import blog3 from '../assets/blog_3.png';
import './Blog.css';

const blogPosts = [
    {
        id: 1,
        image: blog1,
        title: "Why We Only Bake With Real Butter – And You Should Too",
        link: "#"
    },
    {
        id: 2,
        image: blog2,
        title: "Behind the Scenes: A Full Day in the Life of a Small Artisan Bakery",
        link: "#"
    },
    {
        id: 3,
        image: blog3,
        title: "Seasonal Baking Favorites You'll Only Find in Shop This Time of Year",
        link: "#"
    }
];

const Blog = () => {
    return (
        <section className="section-padding blog-section">
            <div className="container-wide">

                {/* Header */}
                <div className="text-center mb-5">
                    <span className="sub-tag-center"><BsStars className="sparkle-icon" /> Latest blog</span>
                    <h2 className="section-title-large">
                        Inspiration, recipes, and behind the<br />
                        <em>scenes moments</em>
                    </h2>
                </div>

                {/* Blog Grid */}
                <div className="blog-grid">
                    {blogPosts.map(post => (
                        <div key={post.id} className="blog-card">
                            <div className="blog-image-wrapper">
                                <img src={post.image} alt={post.title} />
                            </div>
                            <div className="blog-content">
                                <h3 className="blog-title">{post.title}</h3>
                                <a href={post.link} className="blog-read-more">
                                    Read More <span className="arrow-icon">↗</span>
                                </a>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
};

export default Blog;
