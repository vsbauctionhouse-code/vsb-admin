
import { Button, Modal, Space } from 'antd';
import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router';
import { Card, Col, Descriptions, Divider, Image, List, Row } from 'antd';
import parse from 'html-react-parser';
import DefaultImage from "../../assets/png/defaut-image.webp"
import { getProductById } from '../../feature/product/ProductSlice';
import { Eye } from 'lucide-react';


const ProductModel = ({ id }) => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const dispatch = useDispatch()
    const { isLoading, productById } = useSelector((state) => state.products);
    const {
        _id,
        productName,
        categoryId,
        subCategoryId,
        sellerId,
        productPhotos,
        productDescription,
        reservePrice,
        estimatePrice,
        sellPrice,

    } = productById || {}

    const showModal = () => {
        setIsModalOpen(true);
    };
    const handleOk = () => {
        setIsModalOpen(false);
    };
    const handleCancel = () => {
        setIsModalOpen(false);
    };


    useEffect(() => {
        if (isModalOpen) {
            dispatch(getProductById(id))
        }
    }, [isModalOpen])

    return (
        <>
            <Button size='small' icon={<Eye size={16} />} type="text" onClick={showModal}>Review</Button>
            <Modal
                title="Product"
                closable={{ 'aria-label': 'Custom Close Button' }}
                open={isModalOpen}
                onOk={handleOk}
                onCancel={handleCancel}
            >
                <Card loading={isLoading}>
                    <Descriptions
                        // title="Lot Details"
                        bordered
                        column={1}
                        size="middle"
                    >
                        <Descriptions.Item label="Image">
                            <div className='gap-2' >
                                {productPhotos?.map((url) => (
                                    <Image
                                        width={45}
                                        height={45}
                                        src={url || DefaultImage}
                                        className='object-cover rounded-lg'
                                    />
                                ))}
                            </div>
                        </Descriptions.Item>

                        <Descriptions.Item label="Product Name">
                            {productName}
                        </Descriptions.Item>



                        <Descriptions.Item label="Estimate Price">
                            ₹ {estimatePrice}
                        </Descriptions.Item>

                        <Descriptions.Item label="Reserve Price">
                            ₹ {reservePrice}
                        </Descriptions.Item>

                        <Descriptions.Item label="Sell Price">
                            ₹ {sellPrice}
                        </Descriptions.Item>

                    </Descriptions>

                    <Divider orientation='left'>Description
                    </Divider>
                    {parse(productDescription || "")}
                </Card>
            </Modal>
        </>
    );
};

export default ProductModel