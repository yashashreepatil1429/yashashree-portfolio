import {motion} from 'framer-motion';
export default function Section({id,title,children}){return <section id={id}><motion.div className="wrap" initial={{opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.1}}><h2>{title}</h2>{children}</motion.div></section>}
