import React from 'react';
import { BsArrowRight } from 'react-icons/bs';
import './PageHeader.css';

const PageHeader = ({ title, breadcrumb }) => {
    return (
        <section className="page-header">
            <div className="container text-center">
                <h1 className="page-title">{title}</h1>
                <div className="breadcrumb">
                    <span>Home</span>
                    <BsArrowRight className="sep-icon" />
                    <span className="current">{breadcrumb}</span>
                </div>
            </div>
        </section>
    );
};

export default PageHeader;
