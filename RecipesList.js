import React, { useEffect, useState } from "react";
import API from "../services/api";

const RecipesList = () => {
  const [recipes, setRecipes] = useState([]);

  useEffect(() => {
    const fetchRecipes = async () => {
      try {
        const res = await API.get("/recipes"); // fetch from backend
        setRecipes(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchRecipes();
  }, []);

  return (
    <div>
      {recipes.map(recipe => (
        <div key={recipe._id} style={{border: "1px solid #ccc", margin: "10px", padding: "10px"}}>
          <h2>{recipe.title}</h2>
          <p>{recipe.description}</p>
          <p>❤️ Likes: {recipe.likes?.length || 0}</p>
          <h4>Comments:</h4>
          {recipe.comments.length > 0 ? (
            recipe.comments.map((c,i) => <p key={i}>💬{c.text}</p>)
          ) : (
            <p>No comments yet.</p>
          )}


          {/* Ingredients */}
          <h3>Ingredients:</h3>
          <ul>
            {recipe.ingredients?.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>

          {/* Steps / Process */}
          <h3>Process:</h3>
          <ol>
            {recipe.steps?.map((step, index) => (
              <li key={index}>{step}</li>
            ))}
          </ol>
        </div>
      ))}
    </div>
  );
};

export default RecipesList;