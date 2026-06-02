import React from 'react'
import { Button,message } from 'antd'
import { CiHeart } from "react-icons/ci";

const Prodeuctcard = ({ name, description, price, discount, img, messagess }) => {

    return (

        <div className='w-[340px] bg-gray-200 rounded-2xl p-5 transition-all duration-300 ease-in-out hover:-translate-y-2 hover:shadow-xl rounded-2xl​'>
            <div className='text-center mb-4  '>
                <img src={img} alt={name} className='rounded' />
                
            </div>
            <div className='items-center justify-between flex'>
                <h2 className='font-bold text-black text-2xl'>{name}</h2>
                <CiHeart  className='text-3xl text-red-500 '/>
            </div>
            <div>
                <p>{description}</p>
                <p className='text-red-500 text-lg font-bold'>${price}</p>
                <p className='text-green-500 text-lg font-bold'>Discount: {discount}%</p>
                <div className='text-right'>
                    <button onClick={messagess} className='bg-blue-400 border-none outline-none ease-in-out hover:bg-blue-600 p-2 rounded-xl' >add to cart</button>
                </div>
            </div>
        </div>
        
        );
}

export default Prodeuctcard;