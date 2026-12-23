import {useState} from 'react';import {motion} from 'framer-motion';import {Download} from 'lucide-react';import Social from './Social';
const base=import.meta.env.BASE_URL;
export default function Hero(){const [bad,setBad]=useState(false);return <section id="home"><div className="wrap hero">
<motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}}>
<h1>Yashashree Patil</h1><p className="role">BCA Student | Full Stack Development Intern | Aspiring Full Stack Developer</p>
<p className="tag">“Learning, Building and Growing Through Technology.”</p>
<p>Hello! I’m a final-year BCA student and Full Stack Development Intern at Nighan2 Labs Pvt. Ltd. I enjoy building responsive web applications and improving my frontend and backend skills.</p>
<div className="row"><a className="btn" href={base+'resume/yashashree-resume.pdf'} download><Download size={18}/>Download resume</a><a className="btn ghost" href="#projects">View projects</a><a className="btn ghost" href="#contact">Contact me</a></div><Social/></motion.div>
<div className="portrait">{bad?<span role="img" aria-label="Yashashree Patil">YP</span>:<img src={base+'images/yashashree-profile.jpg'} width="864" height="717" alt="Yashashree Patil in a navy blazer" onError={()=>setBad(true)}/>}</div></div></section>}
