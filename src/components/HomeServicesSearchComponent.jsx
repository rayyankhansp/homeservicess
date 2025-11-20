import React, { useState, useEffect, useRef } from 'react';

const DEFAULT_MOCK_DATA = [
  { id:1, title:'Ravi Kumar — Plumber / रवि कुमार — प्लंबर', type:'Plumber', phone:'+91-98765-43210', location:'Jaipur', image:'https://images.unsplash.com/photo-1581092795364-1a6ff5a9e6a3?w=600&q=60', excerpt:'Pipe repair, leak fixing', isOnline:true, url:'/providers/ravi-kumar' },
  { id:2, title:'Suman Electric — Electrician', type:'Electrician', phone:'+91-91234-56789', location:'Jaipur', image:'https://images.unsplash.com/photo-1581091012184-7b6d29b5f2d4?w=600&q=60', excerpt:'Wiring, AC service', isOnline:false, url:'/providers/suman-electric' }
];

function readJSON(k,f){ try{ const r=localStorage.getItem(k); return r?JSON.parse(r):f;}catch{return f;} }

function loadProviders(){ const stored = readJSON('hs_providers', []); return [...stored, ...DEFAULT_MOCK_DATA]; }

function debounce(fn, wait){ let t; return (...a)=>{ clearTimeout(t); t=setTimeout(()=>fn(...a), wait); }; }

export default function HomeServicesSearch({ wpBase='mock' }){
  const [q,setQ]=useState(''); const [suggestions,setSuggestions]=useState([]); const [open,setOpen]=useState(false); const [providers,setProviders]=useState(loadProviders());
  const containerRef = useRef(null);

  useEffect(()=>{
    function onUpdate(){ setProviders(loadProviders()); if(q) fetchDebounced(q); }
    window.addEventListener('hs:providers:updated', onUpdate); return ()=>window.removeEventListener('hs:providers:updated', onUpdate);
  },[q]);

  function searchMock(t){ const s=t.trim().toLowerCase(); if(!s) return []; return providers.filter(p=> (p.title||'').toLowerCase().includes(s) || (p.type||'').toLowerCase().includes(s)).slice(0,6); }

  const fetchDebounced = debounce((term)=>{ if(!term||!term.trim()){ setSuggestions([]); setOpen(false); return;} setSuggestions(searchMock(term)); setOpen(true); }, 200);

  useEffect(()=>{ fetchDebounced(q); },[q,providers]);

  useEffect(()=>{ function onDoc(e){ if(containerRef.current && !containerRef.current.contains(e.target)) setOpen(false);} document.addEventListener('click', onDoc); return ()=>document.removeEventListener('click', onDoc); },[]);

  return (
    <div className="w-full flex justify-center px-4" ref={containerRef}>
      <div className="max-w-3xl w-full">
        <div className="text-center mb-6">
          <h1 className="text-3xl font-extrabold leading-tight">
            <span className="inline-flex items-center gap-0"><span className="text-red-500">H</span><span className="text-yellow-500">o</span><span className="text-green-600">m</span><span className="text-blue-500">e</span> <span className="text-red-500">S</span><span className="text-yellow-500">e</span><span className="text-green-600">r</span><span className="text-blue-500">v</span><span className="text-indigo-500">i</span><span className="text-pink-500">c</span><span className="text-red-400">e</span><span className="text-yellow-400">s</span></span>
          </h1>
          <p className="mt-1 text-sm text-gray-600">Find local service providers</p>
        </div>

        <div className="relative">
          <div className="flex items-center w-full border rounded-full shadow-sm focus-within:ring-2 focus-within:ring-teal-200">
            <span className="pl-4 pr-2 text-xl opacity-80">🔎</span>
            <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search services... / सेवाएं खोजें..." className="flex-1 bg-white py-3 pr-4 text-lg outline-none rounded-r-full" />
            <div className="pr-3"><button onClick={()=>{ setOpen(false); }} className="ml-1 px-4 py-2 rounded-full text-white text-sm shadow bg-teal-500">Search</button></div>
          </div>

          {open && suggestions.length>0 && (
            <ul className="mt-2 bg-white rounded-lg shadow-lg overflow-auto max-h-72">
              {suggestions.map(it=>(
                <li key={it.id} className="px-4 py-3 flex gap-3 items-center">
                  <div className="w-14 h-14 rounded-md overflow-hidden bg-gray-100">{it.image? <img src={it.image} alt="" className="w-full h-full object-cover"/> : null}</div>
                  <div className="flex-1">
                    <div className="font-medium text-sm">{it.title}</div>
                    <div className="text-xs text-gray-500 mt-1 truncate">{it.type} • {it.location} • <a href={`tel:${it.phone}`} className="text-blue-600">{it.phone}</a></div>
                  </div>
                </li>
              ))}
            </ul>
          )}

        </div>
      </div>
    </div>
  );
}
