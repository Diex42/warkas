import { Phone } from "lucide-react"
import CommonCTA from "../CommonCTA"
import HomeCorporate from "../home/HomeCorporate"
import HomeHero from "../home/HomeHero"
import HomeProduct from "../home/HomeProduct"
import HomeReferences from "../home/HomeReferences"
import HomeStats from "../home/HomeStats"
import { useLanguage } from "../../context/LanguageContext"


function Home() {
   const { t } = useLanguage();
  return (
    <div>
        <HomeHero/>
        <HomeStats/>
        <HomeProduct/>
        <HomeCorporate/>
        <HomeReferences/>
        <CommonCTA
          title={t.homeCta.title}
          description={t.homeCta.desc}
          secondBtnText={t.homeCta.btn2}
          secondBtnLink="/contact"
          SecondBtnIcon={Phone}
        />
      
    </div>
  )
}

export default Home
