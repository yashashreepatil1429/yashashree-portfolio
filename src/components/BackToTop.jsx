import {useEffect,useState} from 'react';import {ArrowUp} from 'lucide-react';
export default function BackToTop(){const [show,set]=useState(false);useEffect(()=>{const f=()=>set(scrollY>600);addEventListener('scroll',f,{passive:true});return()=>removeEventListener('scroll',f)},[]);
return show?<button className="icon top" onClick={()=>scrollTo({top:0})} aria-label="Back to top"><ArrowUp/></button>:null}
