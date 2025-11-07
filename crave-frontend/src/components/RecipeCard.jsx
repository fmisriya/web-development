import React from 'react';
import { Link } from 'react-router-dom';

export default function RecipeCard({ recipe }){
  return (
    <div className="card">
      <div className="flex items-start gap-4">
        <div className="w-28 h-20 rounded-lg overflow-hidden bg-gray-100 flex-none">
          {recipe.image ? <img src={recipe.image} alt={recipe.title} className="w-full h-full object-cover" /> : <div className="flex items-center justify-center h-full text-gray-400">No Image</div>}
        </div>
        <div className="flex-1">
          <h3 className="text-lg font-semibold">{recipe.title}</h3>
          <p className="text-sm text-gray-600 mt-1 truncate">{recipe.description}</p>
          <div className="mt-3 flex items-center justify-between">
            <small className="text-xs text-gray-500">By {recipe.author?.name || 'Unknown'}</small>
            <Link to={`/recipe/${recipe._id}`} className="text-primary text-sm">View</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
