import './index.css';
import {Routes,Route} from 'react-router-dom'
import  Navbar from './components/Navbar'

import Footer from './components/Footer';
import Home from './pages/Home';
import Result from './pages/Result';
import Buycredit from './pages/Buycredit';
import { useContext } from "react";
import { AppContext } from "./context/AppContext";
import Login from './components/Login';
import { ToastContainer } from 'react-toastify';
import "react-toastify/dist/ReactToastify.css"

function App() {
  const {showLogin}=useContext(AppContext)
  return (
    <div className="min-h-screen  flex flex-col justify-center bg-gradient-to-r from-blue-300 to-purple-100">
     
     
      <ToastContainer/>
      <Navbar /> 
      {showLogin && <Login/> }
      <Routes>
      {/* <Route path='/login' element={<Login/>}/> */}
      <Route path='/' element={<Home/>}/>
      <Route path='/result' element={<Result/>}/>
      <Route path='/buy' element={<Buycredit/>}/>

     </Routes>
     <Footer/>
    </div>
  );
}

export default App;
