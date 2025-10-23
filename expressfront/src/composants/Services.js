import React from 'react';
import "../style/Services.css"

const Services = () => {
    return (
        <div className='services-root'>
            <h1>Services</h1>
            <div className="top-img"></div>
            <div className="services-containner">
                <div className="contain">
                    <img src="soins.png" alt=""className='service-logo' />

                    <h2>Services-title</h2>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Aut repellendus nostrum distinctio aliquam est, debitis, quas, alias excepturi voluptas voluptatibus expedita illo placeat reiciendis reprehenderit? A quis maxime repudiandae eos vero dolorem excepturi maiores voluptate sint suscipit quos, corporis vel molestiae cum ipsum explicabo fugit velit! Voluptate sunt eligendi quam.</p>                    <button>Reserver</button>
                </div>
                <div className="contain">
                    <img src="injection.png" alt="" />
                    <h2>Services-title</h2>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Aut repellendus nostrum distinctio aliquam est, debitis, quas, alias excepturi voluptas voluptatibus expedita illo placeat reiciendis reprehenderit? A quis maxime repudiandae eos vero dolorem excepturi maiores voluptate sint suscipit quos, corporis vel molestiae cum ipsum explicabo fugit velit! Voluptate sunt eligendi quam.</p>                    <button>Reserver</button>
                </div>
                <div className="contain">
                    <img src="ambulance.png" alt="" />
                    <h2>Services-title</h2>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Aut repellendus nostrum distinctio aliquam est, debitis, quas, alias excepturi voluptas voluptatibus expedita illo placeat reiciendis reprehenderit? A quis maxime repudiandae eos vero dolorem excepturi maiores voluptate sint suscipit quos, corporis vel molestiae cum ipsum explicabo fugit velit! Voluptate sunt eligendi quam.</p>                    <button>Reserver</button>
                </div>
            </div>
        </div>
    );
};

export default Services;