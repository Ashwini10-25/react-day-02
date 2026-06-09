import Box from "./box";
import Data from "./data";
import Footer from "./footer";
import Header from "./header";

let App=()=>{
  return(
<>
<h1>hello this from app</h1>
<Header/>  <hr  color="maroon" size="4"/>  
<Data/>  <hr  color="maroon" size="4"/>  
<Footer/>    <hr  color="maroon" size="4"/>  

<br/>
<br/>

<Box/>

</>
  )
}
export default App;