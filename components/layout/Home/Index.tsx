import Bannerfirst from "./Bannerfirst";
import Buttondata from "./Buttondata";
import Cardfeature from "./Cardfeature";
import Experience from "./Experience";
import Faq from "./Faq";
import Latestnews from "./Latestnews";
import Productcard from "./Productcard";
import Productdesvideo from "./Productdesvideo";
import Sleeker from "./Sleeker";








export default function Index() {
  return (
    <div>
    <Bannerfirst/>
             <Sleeker/>
             <Productcard/>
             <Productdesvideo/>
             <Cardfeature/>
              <Experience/>
             <Buttondata/>
             <Latestnews/>
             <Faq/>
             
    </div>
  );
}