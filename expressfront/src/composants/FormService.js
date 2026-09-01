import React from 'react';
import "../style/FormService.css"
const FormService = () => {
    return (
        <div className='form-root'> 
            
            <form action="?" method="post">
                <h2>Ajouter un service</h2>
                 <label htmlFor="?">Imange</label>
                <input type="file" placeholder='Choisir une imange comme icone du service'/>
                <label htmlFor="?">Nom</label>
                <input type="text" placeholder='Nom du service'/>
                <label htmlFor="?">Prix</label>
                <input type="number" placeholder='Prix du service'/>
                <label htmlFor="?">Description</label>
                <textarea name="Description" id="" rows='5'></textarea>
                <p><input type="submit" value='Ajouter' className='soumettre'  /></p>
                
            </form>
            
        </div>
    );
};

export default FormService;