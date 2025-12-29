import React from 'react';
import { FaInstagram, FaFacebookF, FaDribbble } from 'react-icons/fa';
import team1 from '../assets/team_1.png';
import team2 from '../assets/team_2.png';
import team3 from '../assets/team_3.png';
import './Team.css';

const teamMembers = [
    { id: 1, name: "Rosalina D. William", role: "Founder", img: team1 },
    { id: 2, name: "Kelian M. Anderson", role: "Head Chef", img: team2 },
    { id: 3, name: "Miranda H. Halim", role: "Pastry Chef", img: team3 },
    { id: 4, name: "Rosalina D. William", role: "Founder", img: team1 },
];

const Team = () => {
    return (
        <section className="section-padding team-section">
            <div className="container text-center">
                <span className="sub-tag-center" style={{ marginTop: '0' }}>Our Team</span>
                <h2 className="section-title-large mb-5">
                    Meet our <em>expert bakers</em>
                </h2>

                <div className="team-grid">
                    {teamMembers.map(member => (
                        <div key={member.id} className="team-card">
                            <div className="team-img-wrapper">
                                <img src={member.img} alt={member.name} />
                                <div className="team-social-overlay">
                                    <a href="#"><FaInstagram /></a>
                                    <a href="#"><FaFacebookF /></a>
                                    <a href="#"><FaDribbble /></a>
                                </div>
                            </div>
                            <div className="team-info">
                                <h3>{member.name}</h3>
                                <span>{member.role}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Team;
