import React from 'react';
import '../style/Patient.css'

const Patient = () => {
    return (
        <div className='root'>
            <div className="iconec">
                <img src="home_24dp_E3E3E3_FILL0_wght400_GRAD0_opsz24.svg" alt="clinique" />
                <h1>Epress Santé</h1>
            </div>
            <div className="corps">
                <div className="lateral">
                    <div className="lateral1">
                        <div className="icone ">

                            <img src="logo512.png" alt="clinique" />
                            <p>Acceuil</p>
                        </div>
                        <div className="icone ">
                            <img src="logo512.png" alt="clinique" />
                            <p>Rendez-Vous</p>
                        </div>
                        <div className="icone ">
                            <img src="logo512.png" alt="clinique" />
                            <p>Dossier Medical</p>
                        </div>
                        <div className="icone ">
                            <img src="logo512.png" alt="clinique" />
                            <p>Messagrie</p>
                        </div>
                        <div className="icone ">
                            <img src="logo512.png" alt="clinique" />
                            <p>Facture et Paiement</p>
                        </div>

                    </div>
                    <div className="icone ">
                            <img src="logo512.png" className='profil' alt="clinique" />
                            <h2 className='greeting'>Bonjour, John Doe</h2>
                        </div>

                </div>
                <div className="principal">
                    <h2 className='greeting'>Bonjour, John Doe</h2>
                    <div className="divgride">
                        <div className="rdv grid-item">
                            <h2>Prochain rendez-vous</h2>
                            <div className="rdvinfos">
                                <div>
                                    <h3>Dr.Smith</h3>
                                    <p>Lundi,15 jiun</p>
                                    <p>10:00</p>

                                </div>
                                <button>Prendre un Rendez-Vous</button>
                            </div>
                        </div>
                        <div className="notification grid-item">
                            <div className="iconenoti">
                                <h2>Alertes Urgentes</h2>
                                <div className='noti'>
                                    <img src="logo512.png" alt="clinique" />
                                    <p>Aucun nouvel alerte Lorem ipsum, dolor sit amet consectetur adipisicing elit. Vero sed earum neque. Eligendi tenetur a ratione illo sunt pariatur adipisci suscipit quos quibusdam nulla ipsa sequi natus exercitationem quae debitis quas quia nam, magni temporibus soluta, inventore ipsam? Ipsa amet omnis sit quod. Alias necessitatibus sequi ipsam, ratione distinctio aspernatur?</p>
                                </div>

                            </div>
                        </div>
                        <div className="suivi grid-item">
                            <h2>Messagerie</h2>
                            <p>Résultat d' analyse</p>
                            <p>Historique</p>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default Patient;