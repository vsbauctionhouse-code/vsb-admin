import { Avatar, Card } from 'antd'
import React from 'react'

function LotProduct() {
    const {Meta}=Card
    return (
        <Card
            style={{ width: 300 }}
            cover={
                <img
                    draggable={false}
                    alt="example"
                    src="https://gw.alipayobjects.com/zos/rmsportal/JiqGstEfoWAOHiTxclqi.png"
                />
            }
           
        >
            <Meta
                avatar={<Avatar src="https://api.dicebear.com/7.x/miniavs/svg?seed=8" />}
                title="Card title"
                description="This is the description"
            />
        </Card>
    )
}

export default LotProduct