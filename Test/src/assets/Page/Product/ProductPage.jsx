import React from 'react'
import { Row, Col } from 'antd'
import { CiHeart } from "react-icons/ci";
import { FaHeart } from "react-icons/fa";
import { countstore } from '../Store/ProductStore'

const ProductPage = () => {
    const { list, toggleWishlist } = countstore()

    return (
        <div style={{ padding: '20px' }}>
            <h1 className="text-xl font-bold mb-4">Product Page</h1>
            <Row gutter={[16, 16]}>
                {list?.map((item, index) => (
                    <Col key={index} xs={24} sm={12} md={8} lg={6}>
                        {/* យក m-4 ចេញពីទីនេះ */}
                        <div className="p-4 bg-gray-200 rounded-lg h-full border border-gray-300 transition-all duration-300 ease-in-out hover:-translate-y-2 hover:shadow-xl">
                            <img src={item.img} alt={item.name} className="max-h-full max-w-full object-contain " />
                            <div className='flex justify-between text-center mt-2'>
                                <div className='font-bold text-base'>{item.name}</div>
                                <div
                                    className="cursor-pointer"
                                    onClick={() => toggleWishlist(item.id)}
                                >
                                    {item.wishlist ? (
                                        <FaHeart className='text-2xl text-red-500' />
                                    ) : (
                                        <CiHeart className='text-2xl text-red-500' />
                                    )}
                                </div>
                            </div>
                            <div className="text-sm text-gray-600">{item.des}</div>
                            <div className="mt-2 font-bold text-blue-600">
                                ${item.price ? item.price.toFixed(2) : "0.00"}
                            </div>
                            <button className="mt-2 bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600">
                                Add to Cart
                            </button>
                        </div>
                    </Col>
                ))}
            </Row>
        </div>
    )
}

export default ProductPage;