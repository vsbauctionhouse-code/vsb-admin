import { useDispatch } from 'react-redux';
import React, { useEffect } from 'react'
import PageBreadcrumb from '../../components/common/PageBreadCrumb'
import { useSelector } from 'react-redux';
import { useParams } from 'react-router';
import { Avatar, Card, Carousel, Col, Descriptions, Divider, Image, List, Row, Typography } from 'antd';
import { MailOutlined, EnvironmentOutlined, UserOutlined } from "@ant-design/icons";
import { getBuyBookingById } from '../../feature/buyProduct/BuyProductBookingSlice';
import DefaultImage from "../../assets/png/defaut-image.webp"

function BuyBookingDetails() {
    const { id } = useParams()
    const dispatch = useDispatch()
    const { isLoading, buyBookingById } = useSelector((state) => state.buyBookings);
    const { _id,
        productId,
        userId,
        address,
        price,
        deliveryType,
        orderStatus,
        addedDate,
    } = buyBookingById || {}


    const { fullName, email } = userId || {}
    const { addressLine1, addressLine2, locality, pincode, addressType } = address || {}

    console.log("buyBookingById", buyBookingById)

    useEffect(() => {
        dispatch(getBuyBookingById(id))
    }, [])

    const { Title, Text } = Typography;
    return (
        <section>
            <PageBreadcrumb pageTitle="Buy Now Booking Details" back={true} />
            <div className="page_content">
                <Row gutter={{ lg: 16 }}>
                    <Col xs={24} sm={24} md={12} lg={16}>
                        <List
                            bordered
                            loading={isLoading}
                            itemLayout="vertical"
                            dataSource={productId}
                            header={<p className='font-medium'>Products</p>}
                            renderItem={item => (
                                <List.Item
                                    className='bg-white m-1 rounded-xl'
                                    key={item._id}
                                >
                                    <List.Item.Meta
                                        avatar={<Image.PreviewGroup  items={item.productPhotos}>
                                            {item.productPhotos?.length != 0 &&
                                                <Image
                                                    width={60}
                                                    height={60}
                                                    src={item.productPhotos[0] || DefaultImage}
                                                    className='object-cover rounded-lg'
                                                />
                                            }
                                        </Image.PreviewGroup>}
                                        title={<p>{item.productName}</p>}
                                        description={<p>{item.sellPrice}</p>}
                                    />


                                </List.Item>
                            )}
                        />
                        <div className='mt-2'>

                            <Card >
                                <Descriptions

                                    bordered
                                    column={1}
                                    size="middle"
                                >
                                    <Descriptions.Item label="Price">
                                        {price}
                                    </Descriptions.Item>
                                    <Descriptions.Item label="Delivery Type">
                                        {deliveryType}
                                    </Descriptions.Item>
                                    <Descriptions.Item label="Order Status">
                                        {orderStatus}
                                    </Descriptions.Item>

                                </Descriptions>

                            </Card>
                        </div>
                    </Col>
                    <Col xs={24} sm={24} md={12} lg={8}>

                        <Card cover={
                            <img
                                src={DefaultImage}
                                className="w-full h-full object-cover rounded-full"
                                onError={(e) => (e.currentTarget.src = DefaultImage)}
                                alt="Category Logo"
                            />
                        }>
                            <Card.Meta
                                title={fullName}
                                description={
                                    <>
                                        <Text>
                                            <MailOutlined /> {email}
                                        </Text>
                                        <br />

                                        <Text>
                                            <EnvironmentOutlined /> {addressLine1} {addressLine2} {locality} {pincode} {addressType}
                                        </Text>
                                    </>
                                }
                            />
                        </Card>
                    </Col>
                </Row>

            </div>
        </section>
    )
}

export default BuyBookingDetails