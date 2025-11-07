import React, { useState } from 'react';
import API from '../../services/api';
import { useNavigate } from 'react-router-dom';

export default function NewRecipe(){
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [ingredients, setIngredients] = useState('');
  const [steps, setSteps] = useState('');
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    const payload = {
      title,
      description,
      ingredients: ingredients.split('\n').map(s => s.trim()).filter(Boolean),
      steps: steps.split('\n').map(s => s.trim()).filter(Boolean)
    };
    try {
      await API.post('/recipes', payload);
      navigate('/dashboard');
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to create');
    }
  };

  return (
    <div className="max-w-2xl mx-auto card">
      <h2 className="text-2xl font-semibold mb-4">New Recipe</h2>
      <form onSubmit={submit} className="space-y-4">
        <input value={title} onChange={e=>setTitle(e.target.value)} placeholder="Title" className="w-full p-3 rounded-lg border" />
        <textarea value={description} onChange={e=>setDescription(e.target.value)} placeholder="Short description" className="w-full p-3 rounded-lg border" rows="3" />
        <textarea value={ingredients} onChange={e=>setIngredients(e.target.value)} placeholder="Ingredients (one per line)" className="w-full p-3 rounded-lg border" rows="4" />
        <textarea value={steps} onChange={e=>setSteps(e.target.value)} placeholder="Steps (one per line)" className="w-full p-3 rounded-lg border" rows="4" />
        <div className="flex gap-3">
          <button className="px-5 py-3 rounded-full bg-primary text-white">Create</button>
          <button type="button" onClick={()=>navigate(-1)} className="px-5 py-3 rounded-full border">Cancel</button>
        </div>
      </form>
    </div>
  );
}
