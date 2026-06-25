import React from 'react'
import { Row, Col,message } from 'antd'
import { countstore } from '../Store/ProductStore'
import Productcard from '../ProductCardx/ProductCard'
import img_1 from '../../../assets/image/image.png'

const About = () => {
    const { list = [] } = countstore();
    const objp = {
        img: img_1,
        name: "Product 1",
        description: "This is a description of Product 1.",
        price: 19.99,
        discount: 5

    }
    const messagess = () => {
        message.destroy();
        message.success('Product added to cart!');
        // console.log(objp);
    };

    return (
        
        <div style={{ padding: '20px' }}>
            <h1 className="text-xl font-bold mb-4">About Page</h1>
            <Row gutter={[16, 16]}>
                {list?.map((item, index) => (
                    <Col key={index} xs={24} sm={12} md={8} lg={6} >
                       <Productcard {...objp} messagess = {messagess}/>
                       
                    </Col>
                ))}
            </Row>
        </div>
    )
}

export default About