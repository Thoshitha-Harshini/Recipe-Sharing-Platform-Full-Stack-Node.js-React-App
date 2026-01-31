import React, { useEffect, useState } from "react";
import API from "../services/api";
import "../styles/Recipes.css";

const Recipes = () => {
  const [recipes, setRecipes] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchRecipes = async () => {
      try {
        const res = await API.get("/recipes");
        setRecipes(res.data);
      } catch (err) {
        console.error(err);
        setError("Failed to load recipes");
      }
    };

    fetchRecipes();
  }, []);

  return (
    <div className="recipes-container">
    <h2 className="recipes-title">🍽 Recipes</h2>

    {error && <p style={{ color: "red" }}>{error}</p>}

    {recipes.length === 0 && <p>No recipes found</p>}

    {recipes.map((recipe) => (
      <div key={recipe._id} className="recipe-card">
        <h3>{recipe.title}</h3>
        <p>{recipe.description}</p>
        <p className="likes">❤️ Likes: {recipe.likes?.length || 0}</p>
      </div>
    ))}
  </div>
);
     
      
  
};

export default Recipes;