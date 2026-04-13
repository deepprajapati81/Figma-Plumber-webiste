import { Navbar } from "./component/Header/Navbar"
import Body from "./component/Body/Body"
import ServiceComponent from './component/service/ServiceComponent'
import About from "./component/About/About"
import Pricing from "./component/Price section/Pricing"
import Work from "./component/RecentWork/Work"
import ServiceYear from "./component/RecentWork/ServiceYear"
import Review from './component/Client/Review'
import PartnerPage from "./component/Partners/PartnerPage"
import BlogSection from "./component/Blog/BlogSection"
import Footer from "./component/Footer/Footer"
function App() {


  return (
 
     <div >
       <Navbar />
       <Body />
       <ServiceComponent />
       <About />
       <Pricing />
       <Work />
       <ServiceYear />
       <Review />
       <PartnerPage />
       <BlogSection />
  
       <Footer /> 
     </div>
  )
}

export default App
