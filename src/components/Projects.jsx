import {motion} from 'framer-motion';import Section from './Section';import projects from '../data/projects';
export default function Projects(){return <Section id="projects" title="Things I’ve Been Building"><div className="projects">{projects.filter(p=>p.show).map((p,i)=><motion.article key={p.title} whileHover={{y:-6}}>
<div className={'art '+p.art} aria-hidden="true"><i/><i/><i/><i/></div><div className="body"><p className="muted">Project {String(i+1).padStart(2,'0')}</p><h3>{p.title}</h3><p>{p.text}</p><p className="tech">{p.tech}</p>
<div className="row">{p.repo&&<a className="text" href={p.repo}>GitHub code</a>}{p.demo&&<a className="text" href={p.demo}>Live demo</a>}</div></div></motion.article>)}</div></Section>}
