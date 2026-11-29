import React, { useState } from "react";
import { apiFetch } from "../utils/api";

const AddBlog = () => {
  const [titre, setTitre] = useState("");
  const [description, setDescription] = useState("");
  const Ajouter = async (e) => {
    e.preventDefault();
    const response = await apiFetch("http://localhost:8081/express/blog", {
      method: "POST",
      body: JSON.stringify({
        titre,
        description,
      }),
    })
    if (!response.ok) {
      console.error("Erreur lors de la création de l’article :", response.status);
    }
  };

  return (
    <div className="form-root">
      <form onSubmit={Ajouter}>
        <h2>Ajouter un blog</h2>

        <label htmlFor="?">Titre</label>
        <input
          type="text"
          placeholder="Nom du service"
          value={titre}
          onChange={(event) => {
            setTitre(event.target.value);
          }}
        />

        <label htmlFor="?">Description</label>
        <textarea
          name="Description"
          id=""
          rows="5"
          value={description}
          onChange={(event) => {
            setDescription(event.target.value);
          }}
        ></textarea>
        <p>
          <input type="submit" value="Ajouter" className="soumettre" />
        </p>
      </form>
    </div>
  );
};

export default AddBlog;
