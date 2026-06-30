import {Cog} from 'lucide-react'
import AboutArge from '../about/AboutArge'
import AboutHero from '../about/AboutHero'
import AboutStory from '../about/AboutStory'
import AboutTimeline from '../about/AboutTimeline'
import CommonCTA from '../CommonCTA'
import { useLanguage } from '../../context/LanguageContext';


function About() {
  const { t } = useLanguage();
  return (
    <div>
        <AboutHero/>
        <AboutStory/>
        <AboutArge/>
        <AboutTimeline/>
        <CommonCTA 
          title={t.aboutCta.title}
          description={t.aboutCta.desc} 
          secondBtnText={t.aboutCta.btn}
          secondBtnLink="/product"
          SecondBtnIcon={Cog} 
        />
      
    </div>
  )
}

export default About
