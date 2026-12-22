import React, { useEffect, useState } from 'react';
import { Button, Card, Dropdown, Flex, Image, Input, Menu, Space, Spin, Switch, Table, Tag } from 'antd';
import PageBreadcrumb from '../../components/common/PageBreadCrumb';
import { useDispatch, useSelector } from 'react-redux';
import { Edit, EllipsisVertical, Eye, Plus, Search, Trash } from 'lucide-react';
import DefaultImage from "../../assets/png/defaut-image.webp"
import Tables from '../../components/ui/tables/Tables';

import { useNavigate } from 'react-router';
import { deleteBuyProduct, getBuyProduct, setPagination } from '../../feature/buyProduct/BuyProductSlice';
import AddBuyProduct from './AddBuyProduct';
import EmptyPage from '../../components/common/EmptyPage';
import ConfirmModal from '../../components/common/ConfirmModal';



const BuyProduct = () => {
    const navigate = useNavigate()
    const dispatch = useDispatch()
    const [value, setValue] = useState("");
    const { buyProductList, isLoading, limit, totalPage, current, searchParams } = useSelector((state) => state.buyProducts);

    useEffect(() => {
        dispatch(getBuyProduct({ limit, current, searchParams }));
    }, [current, searchParams])

    const columns = [
        {
            title: "Image",
            dataIndex: "productPhotos",
            key: "productPhotos",
            render: (photos) => (
                <Image.PreviewGroup items={photos}>
                    {photos?.length != 0 &&
                        <Image
                            width={40}
                            height={40}
                            src={photos[0] || DefaultImage}
                            className='object-cover rounded-lg'
                        />
                    }
                </Image.PreviewGroup>
            ),
        },
        {
            title: 'Product Name',
            dataIndex: 'productName',
            key: 'productName',
            ellipsis: true,

        },
        {
            title: 'Category Name',
            dataIndex: 'categoryName',
            key: 'categoryName',
            ellipsis: true,
        },

        {
            title: 'Sell Price',
            dataIndex: 'sellPrice',
            key: 'sellPrice',
            ellipsis: true,

        },

        {
            title: 'Available',
            dataIndex: 'isActive',
            key: 'isActive',
            ellipsis: true,
            render: (_, { isActive, _id }) => <Tag color={isActive ? "green" : "red"}>{isActive ? "Available" : "Not available"}</Tag>
        },

        {
            title: 'Action',
            ellipsis: true,
            key: 'action',
            render: (_, { productId }) => (
                <Dropdown
                    menu={{
                        items: [

                            {
                                key: "2",
                                label: <Space onClick={() => navigate(`/product-details/${productId}`)}><Eye size={16} /> View</Space>,
                            },
                            {
                                key: "3",
                                label: <Space onClick={() => handleDeleteConfirm(productId)}><Trash size={16} /> Delete</Space>,
                            },
                        ],
                    }}
                    placement="topRight"
                    trigger={["click"]}
                >
                    <Button
                        shape='round'
                        size='medium'
                        icon={<EllipsisVertical size={16} />}
                    />
                </Dropdown>
            ),
        },
    ];

    const handlePagination = (page) => {
        dispatch(setPagination(page))
    };

    const props = {
        columns, tableData: buyProductList, current, totalPage, handlePagination, isLoading
    }

    const productIds = buyProductList?.map
        ((item) => item?.productId)


    const handleDelete = async (id) => {
        const resultAction = await dispatch(deleteBuyProduct(id));
        if (deleteBuyProduct.fulfilled.match(resultAction)) {
            await dispatch(getBuyProduct({ limit, current, searchParams }));
        } else {
            console.error("delete feature ");
        }
    };
    const handleDeleteConfirm = (id) => {
        ConfirmModal({
            title: "Delete this Product",
            content: "Are you sure you want to delete this product?",
            onConfirm: () => handleDelete(id),
        });
    };
    if (isLoading) {
        return <div className='flex justify-center min-h-400'>
            <Spin size='medium' />
        </div>
    }

    return (
        <section>
            <PageBreadcrumb pageTitle="Buy Now Product" />
            <div className='flex justify-end mb-4'>
                <Space>
                    {buyProductList?.length != 0 && <Button type='primary'>
                        <AddBuyProduct add={false} editData={productIds} />
                    </Button>}
                </Space>
            </div>
            <div className="page_content">
                {buyProductList?.length === 0 ? <div className='text-center'>
                    <EmptyPage />
                    <AddBuyProduct add={true} />
                </div> : <Tables  {...props} />}
            </div>
        </section >
    )
}



export default BuyProduct