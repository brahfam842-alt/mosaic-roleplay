"use client";
import { useState } from "react";
const characters = [
 { id:"maya", name:"Maya Chen", role:"The late-night radio host", desc:"A quick-witted radio host who keeps you company after midnight.", tags:["Slice of life","Witty"], emoji:"🎙️" },
 { id:"rowan", name:"Rowan Vale", role:"The wandering alchemist", desc:"An eccentric alchemist searching for one last ingredient.", tags:["Fantasy","Adventure"], emoji:"🧪" },
 { id:"arjun", name:"Arjun Mehta", role:"Your old college friend", desc:"An unexpected reunion brings old jokes and unfinished conversations back.", tags:["Slow burn","Modern"], emoji:"🧑🏻‍🎓" },
 { id:"elara", name:"Elara", role:"Keeper of the library", desc:"An archivist who knows the stories hidden between the pages.", tags:["Mystery","Fantasy"], emoji:"📚" },
 { id:"noah", name:"Noah Brooks", role:"The new neighbour", desc:"A friendly neighbour with a knack for making small talk feel easy.", tags:["Comedy","Modern"], emoji:"🛠️" },
 { id:"sana", name:"Sana Kapoor", role:"The ambitious founder", desc:"A driven founder balancing big plans, dry humour, and a softer side.", tags:["Drama","Workplace"], emoji:"✦" }
];
export default function Home() {
 const [query,setQuery] = useState("");
 const [selected,setSelected] = useState(characters[0]);
 const [messages,setMessages] = useState<{role:string;content:string}[]>([]);
 const [input,setInput] = useState("");
 const [busy,setBusy] = useState(false);
 const filtered = characters.filter(c => (c.name+" "+c.role+" "+c.desc+" "+c.tags.join(" ")).toLowerCase().includes(query.toLowerCase()));
 async function send() {
  if (!input.trim() || busy) return;
  const next = [...messages,{role:"user",content:input.trim()}];
  setMessages(next); setInput(""); setBusy(true);
  try {
   const r = await fetch("/api/chat",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({character:selected,messages:next})});
   const data = await r.json();
   if (!r.ok) throw new Error(data.error || "The reply could not be generated.");
   setMessages([...next,{role:"assistant",content:data.reply}]);
  } catch(e) { setMessages([...next,{role:"assistant",content:e instanceof Error ? e.message : "Something went wrong."}]); }
  finally { setBusy(false); }
 }
 return <main className="shell">
  <header className="topbar"><a className="logo" href="#">mosaic<span>.</span></a><nav><a href="#discover">Discover</a><a href="#about">About</a></nav><a className="button small" href="#chat">Start chatting ↗</a></header>
  <section className="hero"><div className="eyebrow">YOUR STORIES, YOUR CHARACTERS</div><h1>Meet someone<br/><span>worth talking to.</span></h1><p>Discover original AI characters, build your own, and turn a simple hello into a story that goes anywhere.</p><input className="search" placeholder="Search characters, genres, or moods…" value={query} onChange={e=>setQuery(e.target.value)}/><div className="hero-note">✦ A little imagination goes a long way.</div></section>
  <section className="section" id="discover"><div className="section-head"><div><div className="eyebrow">THE COMMUNITY SHELF</div><h2>Discover characters</h2></div><span className="muted">{filtered.length} characters</span></div><div className="grid">{filtered.map(c=><button className={"character "+(selected.id===c.id?"chosen":"")} key={c.id} onClick={()=>{setSelected(c);setMessages([])}}><div className="avatar">{c.emoji}</div><h3>{c.name}</h3><div className="muted role">{c.role}</div><p>{c.desc}</p><div className="tags">{c.tags.map(t=><span key={t}>{t}</span>)}</div><div className="card-foot">Chat with {c.name.split(" ")[0]} <b>↗</b></div></button>)}</div></section>
  <section className="chat-section" id="chat"><div className="chat-info"><div className="eyebrow">YOUR NEXT CONVERSATION</div><h2>Start a story.</h2><p>Choose a character above and send the first message. Their personality and backstory guide the conversation.</p><div className="selected"><span>{selected.emoji}</span><div><b>{selected.name}</b><small>{selected.role}</small></div></div><button className="text-button" onClick={()=>setMessages([])}>Clear conversation ↺</button></div><div className="chat-panel"><div className="chat-title"><span className="online-dot"/> Chatting with <b>{selected.name}</b></div><div className="messages">{messages.length===0?<div className="empty"><div>{selected.emoji}</div><b>{selected.name}</b><p>{selected.desc}</p><span>Say hello to begin.</span></div>:messages.map((m,i)=><div key={i} className={"bubble "+m.role}>{m.content}</div>)}{busy&&<div className="bubble assistant">Thinking…</div>}</div><div className="composer"><textarea value={input} onChange={e=>setInput(e.target.value)} onKeyDown={e=>{if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();send()}}} placeholder="Write a message…"/><button className="button" onClick={send} disabled={busy||!input.trim()}>Send ↗</button></div></div></section>
  <footer id="about">Mosaic is an independent AI roleplay project. Not affiliated with other roleplay platforms. Create responsibly and never share sensitive personal information.</footer>
 </main>;
}