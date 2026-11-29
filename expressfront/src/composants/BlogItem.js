import { useEffect, useState } from "react";
import { apiFetch } from "../utils/api";

function BlogItem() {
  const [message, setMessage] = useState("");

  useEffect(() => {
    apiFetch("http://localhost:8081/express/blog")
      .then(res => res.json())
      .then(data => console.log(data))
      .catch(err => console.error("FETCH ERROR:", err));
  }, []);


  return (
    <div>
      <h1>Test connexion</h1>
      <p>{message}</p>
    </div>
  );
}

export default BlogItem;
