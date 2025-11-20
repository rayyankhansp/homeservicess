import React, { useState, useEffect } from 'react';

const emptyForm = { title:'', type:'', phone:'', location:'', image:'', excerpt:'', isOnline:true };

function readJSON(k,f){ try{ const r=localStorage.getItem(k); return r?JSON.parse(r):f;}catch{return f;} }

export default function ProviderPanel(){
  const [mode,setMode]=useState('login');
  const [email,setEmail]=useState(''); const [pass,setPass]=useState('');
  const [currentUser,setCurrentUser]=useState(null);
  const [form,setForm]=useState(emptyForm);

  useEffect(()=>{ const u = readJSON('hs_current_user', null); if(u) setCurrentUser(u); },[]);

  const saveUser=(user)=>{ const users = readJSON('hs_users', []); users.push(user); localStorage.setItem('hs_users', JSON.stringify(users)); localStorage.setItem('hs_current_user', JSON.stringify({email:user.email})); setCurrentUser({email:user.email}); }

  const handleSignup=(e)=>{ e.preventDefault(); if(!email||!pass) return alert('Email & password required'); const users=readJSON('hs_users',[]); if(users.some(u=>u.email===email)) return alert('User exists'); saveUser({email,password:pass}); setEmail(''); setPass(''); alert('Signed up'); }

  const handleLogin=(e)=>{ e.preventDefault(); const users=readJSON('hs_users',[]); const found = users.find(u=>u.email===email && u.password===pass); if(!found) return alert('Invalid (demo)'); localStorage.setItem('hs_current_user', JSON.stringify({email})); setCurrentUser({email}); setEmail(''); setPass(''); alert('Logged in'); }

  const handleLogout=()=>{ localStorage.removeItem('hs_current_user'); setCurrentUser(null); }

  const saveProvider=(p)=>{ const providers = readJSON('hs_providers', []); const id = Date.now(); providers.unshift({id, ...p}); localStorage.setItem('hs_providers', JSON.stringify(providers)); window.dispatchEvent(new CustomEvent('hs:providers:updated',{detail:providers})); }

  const handleSubmit=(e)=>{ e&&e.preventDefault(); if(!form.title||!form.type||!form.phone) return alert('Enter name, type, phone'); saveProvider(form); setForm(emptyForm); alert('Added'); }

  if(!currentUser){
    return (<div className="max-w-md w-full bg-white p-4 rounded-md shadow-md">
      <div className="flex justify-between items-center mb-3"><h3 className="font-semibold">Provider Portal</h3><div className="text-xs text-gray-500">Demo auth (local)</div></div>
      {mode==='signup'?(
        <form onSubmit={handleSignup} className="space-y-3">
          <input className="w-full p-2 border rounded" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
          <input className="w-full p-2 border rounded" placeholder="Password" type="password" value={pass} onChange={e=>setPass(e.target.value)} />
          <div className="flex gap-2"><button className="px-3 py-2 bg-blue-600 text-white rounded">Sign up</button><button type="button" onClick={()=>setMode('login')} className="px-3 py-2 border rounded">Have account? Login</button></div>
        </form>
      ):(
        <form onSubmit={handleLogin} className="space-y-3">
          <input className="w-full p-2 border rounded" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
          <input className="w-full p-2 border rounded" placeholder="Password" type="password" value={pass} onChange={e=>setPass(e.target.value)} />
          <div className="flex gap-2"><button className="px-3 py-2 bg-green-600 text-white rounded">Login</button><button type="button" onClick={()=>setMode('signup')} className="px-3 py-2 border rounded">Create account</button></div>
        </form>
      )}
    </div>);
  }

  return (
    <div className="max-w-md w-full bg-white p-4 rounded-md shadow-md">
      <div className="flex justify-between items-center mb-3">
        <div><div className="font-semibold">Hello, {currentUser.email}</div><div className="text-xs text-gray-500">Add your service listing</div></div>
        <div><button onClick={handleLogout} className="px-3 py-1 rounded border text-sm">Logout</button></div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-2">
        <input className="w-full p-2 border rounded" placeholder="Full name (e.g. Ravi Kumar — Plumber)" value={form.title} onChange={e=>setForm({...form, title:e.target.value})} />
        <input className="w-full p-2 border rounded" placeholder="Service type (Plumber / Electrician...)" value={form.type} onChange={e=>setForm({...form, type:e.target.value})} />
        <input className="w-full p-2 border rounded" placeholder="Phone (+91-...)" value={form.phone} onChange={e=>setForm({...form, phone:e.target.value})} />
        <input className="w-full p-2 border rounded" placeholder="Location (city)" value={form.location} onChange={e=>setForm({...form, location:e.target.value})} />
        <input className="w-full p-2 border rounded" placeholder="Image URL (optional)" value={form.image} onChange={e=>setForm({...form, image:e.target.value})} />
        <textarea className="w-full p-2 border rounded" placeholder="Short excerpt" value={form.excerpt} onChange={e=>setForm({...form, excerpt:e.target.value})} />
        <div className="flex items-center gap-2">
          <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={form.isOnline} onChange={e=>setForm({...form, isOnline:e.target.checked})} /> Online now</label>
          <div className="flex-1" />
          <button type="submit" className="px-3 py-2 rounded bg-teal-600 text-white">Add listing</button>
        </div>
      </form>

      <div className="mt-3 text-xs text-gray-500">Your listing is saved locally for demo purposes and instantly appears in the search suggestions.</div>
    </div>
  );
}
