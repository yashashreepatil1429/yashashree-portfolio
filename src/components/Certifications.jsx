import {Award} from 'lucide-react';import Section from './Section';
export default function Certifications(){return <Section id="certifications" title="Learning & Certifications"><ul className="certs">{['Full Stack Development','UI/UX Design','Python and Machine Learning'].map(c=><li key={c}><Award/>Certification course in {c}</li>)}</ul></Section>}
