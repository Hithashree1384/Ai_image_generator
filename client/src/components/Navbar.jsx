// import React, { useContext } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import { assets } from "../assets/assets";
// import { AppContext } from "../context/AppContext";

// const Navbar = () => {
//   const { user, setShowLogin, logout, setUser,credit,loadCreditsData, backendUrl, } = useContext(AppContext);
//   const navigate = useNavigate();



//   return (
//     <div className="flex items-center justify-between px-6 py-2 shadow-md bg-white">
//       {/* Logo */}
//       <Link to="/">
//         <img src={assets.logo} alt="logo" className="w-28 sm:w-32 lg:w-40" />
//       </Link>

//       {/* Right Side */}
//       <div>
//         {user ? (
//           <div className="flex items-center gap-3">
//             {/* Credits */}
//             <button
//               onClick={() => navigate("/buy")}
//               className="flex items-center gap-1 hover:opacity-80 transition"
//             >
//               <img className="w-5" src={assets.credit_star} alt="credits" />
//               <p className="text-xs sm:text-sm font-medium text-gray-600">
//                  Credits left : {credit}
//               </p>
//             </button>

//             {/* Greeting */}
//             <p className="text-gray-600 max-sm:hidden">Hi, {user.name}</p>
//             <button
//               onClick={logout}
//               className="px-3 py-1 text-sm bg-red-500 text-white rounded hover:bg-red-600"
//             >
//               Logout
//             </button>

//           </div>
//         ) : (
//           <div className="flex items-center gap-5">
//             {/* Guest: Buy Credits */}
//             <button
//               onClick={() => navigate("/buy")}
//               className="text-sm text-gray-600 hover:text-black"
//             >
//               Buy Credits
//             </button>

//             {/* Guest: Login */}
//             <button
//               onClick={() => setShowLogin(true)}
//               className="px-4 py-2 bg-blue-600 text-white text-sm rounded-md hover:bg-blue-700 transition"
//             >
//               Login
//             </button>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default Navbar;


import React, { useContext } from 'react'
import { assets } from '../assets/assets'
import { Link,  useNavigate } from 'react-router-dom'
import { AppContext } from '../context/AppContext'

const Navbar = () => {
  const {user,setShowLogin,logout,credit}=useContext(AppContext)


  const navigate=useNavigate()
  return (
    <div className='flex items-center justify-between py-4 px-6 max-w-8xl  '>
      <Link to="/"
      ><img src={assets.logo } className='w-28 sm:w-32 lg:w-40'/></Link>

      <div>
        {user ? 
        <div className='flex items-center gap-2 sm:gap-3'>
          <button onClick={()=>navigate('/buy')} className='flex items-center gap-2 bg-blue-200 px-4 sm:px-6 py-1.5 sm:py-3 rounded-full hover:scale-105 transition-all duration-700'>
            <img className='w-5' src={assets.credit_star} alt="" />
            <p className='text-xs sm:text-sm font-medium text-black'>Credits left: {credit}</p>
          </button>
          <p className='text-black max-sm:hidden pl-4'>Hi, {user.name}</p>
          <div className='relative group'>
            <img src={assets.profile_icon} className='w-10 drop-shadow'alt="" />
            <div className='absolute hidden group-hover:block top-0 right-0 z-10 text-black pt-12'>
              <ul className='list-none m-0 p-2 bg-white rounded-md border text-sm '>
                <li onClick={logout} className='py-1 px-2 cursor-pointer pr-10'>Logout</li>
              </ul>
            </div>
        </div>
        </div>
        :
        <div className='flex items-center gap-2 sm:gap-3'>
          <p onClick={()=>navigate('/buy')} className='cursor-pointer border px-5 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-800 transition'>Pricing</p>
          <button onClick={()=>setShowLogin(true)} className='px-5 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-800 transition'>Login</button>
        </div>
      }
      </div>
    </div>

  )
}

export default Navbar
