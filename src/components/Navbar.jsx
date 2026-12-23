import {useState} from 'react';import {Menu,X} from 'lucide-react';import ThemeToggle from './ThemeToggle';
const links=['About','Skills','Internship','Projects','Education','Contact'];
export default function Navbar(){const [open,set]=useState(false);return <header className="nav"><nav className="wrap" aria-label="Main">
<a className="logo" href="#home">YP</a><ul className={open?'open':''}>{links.map(l=><li key={l}><a href={'#'+l.toLowerCase()} onClick={()=>set(false)}>{l}</a></li>)}</ul>
<div className="row"><ThemeToggle/><button className="icon burger" onClick={()=>set(!open)} aria-expanded={open} aria-label="Menu">{open?<X/>:<Menu/>}</button></div></nav></header>}
