

import { Routes, Route } from "react-router-dom";
import Home from './Pages/Home.jsx'
 import Provider from './Provider.jsx';
import Description from './Components/Description.jsx';
import TheatreList from "./Components/TheatreList.jsx";
import Timing from "./Components/Timing.jsx";
import ElevenAm from "./Seats Page/ElevenAm.jsx";
import SixPm from "./Seats Page/SixPm.jsx";
import TwoPm from "./Seats Page/TwoPm.jsx";
import TenPm from './Seats Page/TenPm.jsx'
import SaveCard from "./Components/SaveCard.jsx";
import StoreCard from "./Components/StoreCard.jsx";
import Login from "./Pages/Login.jsx"
 import {Link} from "react-router-dom"
import PrivateRoute from "./PrivateRoute.jsx";
import PaymentPage from './Components/PaymentPage.jsx'


function App() {
  return (
      <Provider>
        <Routes>
          <Route path='/login' element = {<Login/>}/>
          <Route path ='/' element={<Home/>}/>
          <Route path = '/desc/:id' element={<Description/>}/>
          <Route path = '/theatres/:id' element = {<PrivateRoute><TheatreList/></PrivateRoute>}/>
          <Route path = '/timing/:id' element = {<Timing/>}/>
          <Route path= '/eleven/:id' element = {
            <ElevenAm/>}/>
          <Route path= '/six/:id' element = {<SixPm/>}/>
          <Route path= '/ten/:id' element = {<TenPm/>}/>
          <Route path= '/two/:id' element = {<TwoPm/>}/>
          <Route path='/savecard/:id' element = {<SaveCard/>}/>
          <Route path="/storecard/" element = {<PrivateRoute><StoreCard/></PrivateRoute>}/>
          <Route path = "/payment/" element = {<PrivateRoute><PaymentPage/></PrivateRoute>}/>
        </Routes>
      </Provider>  
   
  );
}

export default App;
