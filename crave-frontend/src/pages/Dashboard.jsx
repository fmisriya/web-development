import React, { useEffect, useState } from 'react';
import API from '../../services/api';
import RecipeCard from '../components/RecipeCard';
import { Link } from 'react-router-dom';

export default function Dashboard(){
  const [recipes, setRecipes] = useState([]);
  useEffect(()=> {
    API.get('/recipes').then(r => setRecipes(r.data)).catch(()=>{});
  }, []);
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-semibold">Latest Recipes</h2>
        <Link to="/new" className="px-4 py-2 rounded-full border">Add recipe</Link>
      </div>
      <div className="grid gap-4 grid-cols-1 md:grid-cols-2">
        {recipes.map(r => <RecipeCard key={r._id} recipe={r} />)}
      </div>
    </div>
  );
}
