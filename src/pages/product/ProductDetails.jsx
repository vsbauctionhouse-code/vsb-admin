import { useDispatch } from 'react-redux';
import React, { useEffect } from 'react'
import PageBreadcrumb from '../../components/common/PageBreadCrumb'
import { useSelector } from 'react-redux';
import { useParams } from 'react-router';
import { getLotById } from '../../feature/lots/LotSlice';
import { Card, Col, Descriptions, Divider, Image, List, Row } from 'antd';
import parse from 'html-react-parser';
import DefaultImage from "../../assets/png/defaut-image.webp"
import { getProductById } from '../../feature/product/ProductSlice';

function ProductDetails() {
    const { id } = useParams()
    const dispatch = useDispatch()
    const { isLoading, productById } = useSelector((state) => state.products);
    const {
        _id,
        productName,
        categoryId,
        subCategoryId,
        productPhotos,
        productDescription,
        reservePrice,
        estimatePrice,
        sellPrice,
    } = productById || {}

    useEffect(() => {
        dispatch(getProductById(id))
    }, [])
    console.log("productById", productById)
    return (
        <section>
            <PageBreadcrumb pageTitle="Product Details" back={true} />
            <div className="page_content">
                <Card className='mb-2'>
                    <Descriptions
                        // title="Lot Details"
                        bordered
                        column={2}
                        size="middle"
                    >
                        <Descriptions.Item label=" Image">
                            <Image.PreviewGroup items={productPhotos}>
                                {productPhotos?.length != 0 &&
                                    <Image
                                        width={40}
                                        height={40}
                                        src={productPhotos || DefaultImage}
                                        className='object-cover rounded-lg'
                                    />
                                }
                            </Image.PreviewGroup>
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
                        <Descriptions.Item label="Category">
                             {categoryId?.categoryName || "NA"}
                        </Descriptions.Item>

                        <Descriptions.Item label="Sub Category">
                            {subCategoryId?.subCategoryName || "NA"}
                        </Descriptions.Item>

                    </Descriptions>

                    <Divider orientation='left'>Description
                    </Divider>
                    {parse(productDescription || "")}
                </Card>
            </div>
        </section>
    )
}

export default ProductDetails