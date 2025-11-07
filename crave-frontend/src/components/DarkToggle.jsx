import React, { useEffect, useState } from 'react';
export default function DarkToggle(){
  const [dark, setDark] = useState(localStorage.getItem('dark') === '1');
  useEffect(()=> {
    document.documentElement.classList.toggle('dark', dark);
    localStorage.setItem('dark', dark ? '1' : '0');
  }, [dark]);
  return (
    <button onClick={()=>setDark(!dark)} className="p-2 rounded-lg border">
      {dark ? '🌙' : '☀️'}
    </button>
  );
}
