import {Moon,Sun} from 'lucide-react';import useTheme from '../hooks/useTheme';
export default function ThemeToggle(){const [t,toggle]=useTheme();return <button className="icon" onClick={toggle} aria-label={`Switch to ${t==='dark'?'light':'dark'} theme`}>{t==='dark'?<Sun/>:<Moon/>}</button>}
