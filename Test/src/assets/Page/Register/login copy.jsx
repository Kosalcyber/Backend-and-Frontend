import googlePic from '../../image/google.png';
import apple from '../../image/Apple.png';
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';

function Login() {
    // const [userna,setUserna] = useState();
    // const [passlo,setPasslo] = ueeState();

    return (
        <div className="container mx-auto px-4 py-8 flex justify-center items-center w-[400px] rounded-2xl ">
            <div className=" flex flex-col ease-out transition-all duration-300 hover:scale-105 items-center shadow-xl/20 bg-[#E5F0FF] p-8 rounded-2xl ">
                <h1 className="text-2xl font-bold mb-4">Log in with</h1>
                {/* Social Login Buttons */}
                <div className="flex justify-around  w-full mb-6 gap-4">
                    <div className=" bg-[#99C2FF] p-4 rounded-lg w-[160px] gap-2 flex cursor-pointer  items-center">
                        <img src={googlePic} alt="Google" className="ml-3 w-8 h-8 mb-2" />
                        <p className='mb-2' >Google</p>
                    </div>
                    <div className=" bg-[#99C2FF] p-4 rounded-lg w-[160px] gap-2 flex cursor-pointer  items-center">
                        <img src={apple} alt="Apple" className="ml-3 w-8 h-8 mb-2" />
                        <p className='mb-2' >Apple</p>
                    </div>

                </div>
                {/* or */}
                <div className="flex items-center gap-3 mb-6 w-full">
                    <hr className="flex-1 border-t border-gray-300" />
                    <span className="text-gray-400 text-sm">OR</span>
                    <hr className="flex-1 border-t border-gray-300" />
                </div>
                {/* Form Login */}
                <div className="w-full p-6 ">
                    <input type="text" placeholder="Username"  className=" mb-4 border-gray-50 border rounded-sm p-2 p-2mb-4 w-full bg-white outline-green-50" />
                    <input type="password" placeholder="Password" className="bg-white border p-2 mb-4 w-full rounded-sm border-gray-50 " />
                    <Link to="/forgetpass" className="text-blue-500 hover:underline mb-5 inline-block">Forgot Password?</Link>

                    <button className="bg-blue-500 text-white focus:outline-none focus:ring-2 focus:ring-blue-300 px-4 py-2 w-full rounded-lg bg-gradient-to-r from-[#FFCCF2] to-[#0033FF] cursor-pointer">Log In</button>
                    <p className="text-gray-600 text-sm mt-4 ml-1">
                        you don't have an account? <Link to="/register" className="text-blue-500 hover:underline">Sign up</Link>
                    </p>
                </div>
            </div>

        </div>
    );
}
export default Login;