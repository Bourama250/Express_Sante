import React, { useState } from "react";

const AddBlog = () => {
  const [titre, setTitre] = useState("");
  const [description, setDescription] = useState("");
  const Ajouter = async (e) => {
    fetch("http://localhost:8081/express/blog", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        title: "Mon article",
        content: "Contenu de test",
      }),
    })
      .then((res) => res.text())
      .then((data) => console.log(data))
      .catch((err) => console.error(err));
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
