import React from 'react';
import "../style/Footers.css"
import { Link } from 'react-router-dom';

const Footers = () => {
    return (
        <div className='root-footer'>
            <div className="footer-top">
                <div className="div-img"><img src="express-logo.jpg" alt="" /></div>
                <div className="top-right">
                    <div className="div1">
                        <h2>Menu</h2>
                        <ul>
                            <li><Link to="patient">instagram</Link></li>
                            <li><Link to="patient">instagram</Link></li>
                            <li><Link to="patient">instagram</Link></li>
                            <li><Link to="patient">instagram</Link></li>
                            <li><Link to="patient">instagram</Link></li>
                            <li><Link to="patient">instagram</Link></li>
                        </ul>


                    </div>
                    <div className="div2">
                        <h2>Apropos</h2>
                        <ul>
                            <li><Link to="patient">instagram</Link></li>
                            <li><Link to="patient">instagram</Link></li>
                            <li><Link to="patient">instagram</Link></li>
                            <li><Link to="patient">instagram</Link></li>
                            <li><Link to="patient">instagram</Link></li>
                            <li><Link to="patient">instagram</Link></li>
                        </ul>

                    </div>
                    <div className="div3">
                        <h2>Blog</h2>
                        <ul>
                            <li><Link to="patient">instagram</Link></li>
                            <li><Link to="patient">instagram</Link></li>
                            <li><Link to="patient">instagram</Link></li>
                            <li><Link to="patient">instagram</Link></li>
                            <li><Link to="patient">instagram</Link></li>
                            <li><Link to="patient">instagram</Link></li>
                        </ul>

                    </div>
                    <div className="div4">
                        <h2>Contacts</h2>
                        <ul>
                            <li><Link to="patient">instagram</Link></li>
                            <li><Link to="patient">instagram</Link></li>
                            <li><Link to="patient">instagram</Link></li>
                            <li><Link to="patient">instagram</Link></li>
                            <li><Link to="patient">instagram</Link></li>
                            <li><Link to="patient">instagram</Link></li>
                        </ul>

                    </div>
                </div>
            </div>

            <div className="footer-bottom">
                <div className="droit">Copyrigth by express sante 2025 .All rights reserved</div>
                <hr />
                <div className="autre">
                    <ul>
                        <li><Link to="patient"><img src="express-logo.jpg" alt="" /></Link></li>
                        <li><Link to="patient"><img src="express-logo.jpg" alt="" /></Link></li>
                        <li><Link to="patient"><img src="express-logo.jpg" alt="" /></Link></li>
                        <li><Link to="patient"><img src="express-logo.jpg" alt="" /></Link></li>
                        <li><Link to="patient"><img src="express-logo.jpg" alt="" /></Link></li>
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default Footers;