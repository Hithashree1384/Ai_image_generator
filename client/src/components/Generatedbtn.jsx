import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { assets } from "../assets/assets";
import { AppContext } from "../context/AppContext";

const Generatedbtn = () => {
  const {user,setShowLogin}=useContext(AppContext)
  const navigate = useNavigate();

     const onClickHandler=()=>{
     if(user){
       navigate('/result')
     }else{
       setShowLogin(true)
     }
   }
  return (
    <div className="text-center">
      <h1 className="text-xl md:text-3xl lg:text-4xl mt-4 font-semibold text-neutral-800 py-6 md:py-16">
        Try now
      </h1>
      <button
        onClick={onClickHandler}
        className="inline-flex items-center gap-2 px-12 py-3 rounded-full bg-white text-black font-medium m-auto hover:scale-105 transition-all duration-500"
      >
        Subscription
        <img src={assets.star_group} alt="star" className="w-5 h-6" />
      </button>
    </div>
  );
};

export default Generatedbtn;
