import {useState} from 'react';import Section from './Section';import Social from './Social';
const email='patilyashashree076@gmail.com',endpoint=import.meta.env.VITE_FORM_ENDPOINT;
export default function Contact(){const [status,set]=useState('');
async function submit(e){e.preventDefault();const f=e.currentTarget,data=new FormData(f);
if([...data.values()].some(v=>!v.trim()))return set('Please fill in every field.');
if(!endpoint)return set(`Message not sent: the form service isn’t configured yet. Please email ${email}.`);
set('Sending…');try{const r=await fetch(endpoint,{method:'POST',body:data,headers:{Accept:'application/json'}});if(!r.ok)throw 0;f.reset();set('Message sent.')}catch{set(`Message not sent. Please email ${email}.`)}}
return <Section id="contact" title="Let’s Connect"><div className="split"><div><p><a className="text" href={'mailto:'+email}>{email}</a></p><Social/></div>
<form onSubmit={submit}>{['name','email','subject'].map(n=><label key={n}>{n[0].toUpperCase()+n.slice(1)}<input name={n} type={n==='email'?'email':'text'} required/></label>)}
<label>Message<textarea name="message" rows="5" required/></label><button className="btn">Send message</button><p role="status">{status}</p></form></div></Section>}
