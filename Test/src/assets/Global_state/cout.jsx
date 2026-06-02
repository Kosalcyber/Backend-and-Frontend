import React from 'react'
import { countstore } from '../Store/countStore'
import { Button,Space } from 'antd'

function ProductPage() {
    const { count, category, increase, descrease, reset, Upgrade } = countstore()
    return (

        <div>
            <div>
                count : {count}
                <br />
                <Space>
                    <Button onClick={() => increase()}> + </Button>
                    <Button onClick={() =>descrease()}> - </Button>
                    <Button onClick={() => reset()}>reset</Button>
                    <Button onClick={() => Upgrade(888)}>Upgrade</Button>
                    
                </Space>

            </div>
        </div>
    )
}

export default ProductPage
