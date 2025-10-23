import React from 'react';
import '../style/Agentsante.css'

const Agentsante = () => {
    return (
        <div className='root'>
            <div className="iconec">
                <img src="logo512.png" alt="clinique" />
                <h1>Epress Santé</h1>
            </div>
            <div className="corps">
                <div className="lateral">
                    <div className="icone ">
                        <img src="logo512.png" alt="clinique" />
                        <p>Acceuil</p>
                    </div>
                    <div className="icone ">
                        <img src="logo512.png" alt="clinique" />
                        <p>Patients</p>
                    </div>
                    <div className="icone ">
                        <img src="logo512.png" alt="clinique" />
                        <p>Rendez-Vous</p>
                    </div>
                    <div className="icone ">
                        <img src="logo512.png" alt="clinique" />
                        <p>Messagrie</p>
                    </div>
                    <div className="icone ">
                        <img src="logo512.png" alt="clinique" />
                        <p>Prescriptions</p>
                    </div>
                    <div className="icone ">
                        <img src="logo512.png" alt="clinique" />
                        <p>Statistiques</p>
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
                                <h2>Notification</h2>
                                <div className='noti'>
                                    <img src="logo512.png" alt="clinique" />
                                    <p>Votre prescription a été renouvelée</p>
                                </div>

                            </div>
                        </div>
                        <div className="suivi grid-item">
                            <h2>Suivi médical</h2>
                            <p>Résultat d' analyse</p>
                            <p>Historique</p>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default Agentsante;