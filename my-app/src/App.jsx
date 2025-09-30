
import { useState } from 'react' 
import reactLogo from './assets/react.svg'
 import viteLogo from '/vite.svg'
  import  './App.css'
 import React from 'react'
  import Button from 'react-bootstrap/Button';
   import Home from './Component/Home/Home';
    import { BrowserRouter as Router, Routes, Route } from "react-router-dom"; 
    import BestFoods from './Component/Home/BestFoods/BestFoods' 
    import Drinks from './Component/Drinks/Drinks'
     import Sweet from './Component/Sweet/Sweet'
      import Information from './Component/Infromation/Infromation' 
      import Reviews from './Component/Reviews/Reviews' 
      import Login from './Component/Login/Login' 
      import Register from './Component/Register/Register'; 
      import Restaurants from './Component/Restaurants/Restaurants' 
      import Cart from './Component/Cart/Cart'
       import AboutDeveloper from './Component/AboutDeveloper/AboutDeveloper' 
       function App() { const [count, setCount] = useState(0)
         return ( 
         <> 
         <Router>
           <Routes>
       <Route path="/" element={<Home />} /> 
        <Route path="/Restaurants" element={<Restaurants />} /> 
             <Route path="/BestFoods" element={<BestFoods />} />
              <Route path="/Drinks" element={<Drinks />} />
               <Route path="/Sweet" element={<Sweet />} /> 
               <Route path="/Infromation" element={<Information />} /> 
               <Route path="/Reviews" element={<Reviews />} />
                <Route path="/Login" element={<Login />} /> 
                <Route path="/Register" element={<Register />} />
                 <Route path="/Cart" element={<Cart />} />
                  <Route path="/AboutDeveloper" element={<AboutDeveloper />} />
                   </Routes>
                    </Router> 
                    </> 
      )
   } 
export default App