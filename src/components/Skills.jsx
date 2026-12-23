import {Code2,Monitor,Server,Database,Wrench,Lightbulb} from 'lucide-react';import Section from './Section';import skills from '../data/skills';
const icons=[Code2,Monitor,Server,Database,Wrench,Lightbulb];
export default function Skills(){return <Section id="skills" title="Technologies I Work With"><dl>{skills.map(([name,list],i)=>{const I=icons[i];return <div className="skill" key={name}><dt><I size={20}/>{name}</dt><dd>{list.split(', ').map(s=><span key={s}>{s}</span>)}</dd></div>})}</dl></Section>}
