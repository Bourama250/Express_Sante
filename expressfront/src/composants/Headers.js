import React from 'react';
import "../style/Headers.css"
import { Link } from 'react-router-dom';

const Headers = () => {
    return (
        <div className='header-root'>
            <header>
                <div className="icon">
                    <img src="express-logo.jpg" alt="" />
                </div>
                <nav>
                    <ul>
                        <li><Link to="patient">Accueil</Link></li>
                        <li className='ul-conteiner'>
                            <Link to="patient">Planifications</Link>
                            <div className="survol">
                                <ul>
                                    <li><Link to="programme">Programmes</Link></li>
                                    <li><Link to="consultations">Consultations</Link></li>
                                </ul>
                            </div>

                        </li>
                        <li className='ul-conteiner'>
                            <Link to="patient" >Patient</Link>
                            <div className="survol">
                                <ul>
                                    <li><Link to="ajoutpatient">Ajouter</Link></li>
                                    <li><Link to="listerpatient">Lister</Link></li>
                                </ul>
                            </div>

                        </li>
                        <li className='ul-conteiner'>
                            <Link to="patient">Dossier medical</Link>
                            <div className="survol">
                                <ul>
                                    <li><Link to="nouvdossier">Nouveau</Link></li>
                                    <li><Link to="consultations">Consultations</Link></li>
                                </ul>
                            </div>

                        </li>
                        <li><Link to="comptabilite">comptabilite</Link></li>
                        <li><Link to="messagerie">Messageries</Link></li>
                        <li className='ul-conteiner'>
                            <Link to="patient">Operations</Link>
                            <div className="survol">
                                <ul>
                                    <li><Link to="intervention">Interventions</Link></li>
                                    <li><Link to="examen">Examen</Link></li>
                                    <li><Link to="ordonnance">Ordonnances</Link></li>
                                </ul>
                            </div>

                        </li>
                        <li><Link to="service">Services</Link></li>
                        <li><Link to="agences">Agences</Link></li>
                        <li><Link to="blog">Blog</Link></li>
                        <li><Link to="reservation">Reservations</Link></li>



                    </ul>
                </nav>
            </header>


        </div>
    );
};

export default Headers;