import React, { useEffect, useState } from 'react';
import { Button, Card, Dropdown, Flex, Image, Input, Menu, Space, Switch, Table, Tag } from 'antd';
import PageBreadcrumb from '../../components/common/PageBreadCrumb';
import { useDispatch, useSelector } from 'react-redux';
import { Edit, EllipsisVertical, Eye, Plus, Search, Trash } from 'lucide-react';
import Tables from '../../components/ui/tables/Tables';

import { useNavigate } from 'react-router';
import { deleteBuyProduct, getBuyProduct } from '../../feature/buyProduct/BuyProductSlice';
import { getBuyBooking, setPagination,setSearchParams } from '../../feature/buyProduct/BuyProductBookingSlice';

const BuyBooking = () => {
    const navigate = useNavigate()
    const dispatch = useDispatch()
    const [value, setValue] = useState("");
    const { buyBookingList, isLoading, limit, totalPage, current, searchParams } = useSelector((state) => state.buyBookings);

    useEffect(() => {
        dispatch(getBuyBooking({ limit, current, searchParams }));
    }, [current, searchParams])

    console.log("buyBookingList", buyBookingList)

    const columns = [
        // {
        //     title: "Product",
        //     dataIndex: "productId",
        //     key: "productId",
        //     render: (_, { productId, price }) => (
        //         <div className='flex items-center gap-2'>
        //             <Image.PreviewGroup items={productId?.productPhotos}>
        //                 {productId?.productPhotos?.length != 0 &&
        //                     <Image
        //                         width={40}
        //                         height={40}
        //                         src={productId?.productPhotos[0] || DefaultImage}
        //                         className='object-cover rounded-lg'
        //                     />
        //                 }
        //             </Image.PreviewGroup>
        //             <div>
        //                 <p>{productId?.productName}</p>
        //                 <p className='text-gray-500'>{price}</p>
        //             </div>
        //         </div>
        //     ),
        // },

        {
            title: 'User',
            dataIndex: 'productName',
            key: 'productName',
            ellipsis: true,
            render: (_, { userId }) => <div>
                <p>{userId?.fullName}</p>
                <small>{userId?.email}</small>
            </div>
        },

        {
            title: 'Price',
            dataIndex: 'price',
            key: 'price',
            ellipsis: true,
        },
        {
            title: 'Delivery Type',
            dataIndex: 'deliveryType',
            key: 'deliveryType',
            ellipsis: true,
        },

        {
            title: 'Payment',
            dataIndex: 'orderStatus',
            key: 'orderStatus',
            ellipsis: true,
            render: (_, { orderStatus}) => <Tag color={orderStatus==="paid" ? "green" : "gray"}>{orderStatus}</Tag>
        },
        {
            title: 'Date',
            dataIndex: 'addedDate',
            key: 'addedDate',
            ellipsis: true,
            render: (_, { addedDate }) => new Date(addedDate).toLocaleDateString()
        },

        {
            title: 'Action',
            ellipsis: true,
            key: 'action',
            render: (_, { _id }) => (
                <Dropdown
                    menu={{
                        items: [
                            
                            {
                                key: "1",
                                label: <Space onClick={() => navigate(`/buy-now-booking-details/${_id}`)}><Eye size={16} /> View</Space>,
                            },
                            // {
                            //     key: "3",
                            //     label: <Space onClick={() => handleDelete(_id)}><Trash size={16} /> Delete</Space>,
                            // },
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

    

    useEffect(() => {
        const timer = setTimeout(() => {
            dispatch(setSearchParams(value));
        }, 1000);

        return () => clearTimeout(timer);
    }, [value]);

    function handleSearch(e) {
        setValue(e.target.value);
    }

    const props = {
        columns, tableData: buyBookingList, current, handlePagination, totalPage, isLoading
    }
   


    const handleDelete = async (id) => {
        const resultAction = await dispatch(deleteBuyProduct(id));
        if (deleteBuyProduct.fulfilled.match(resultAction)) {
            await dispatch(getBuyProduct({}));
        } else {
            console.error("delete feature ");
        }
    };

    return (
        <section>
            <PageBreadcrumb pageTitle="Buy Now Order" />
            <div className='flex justify-end mb-4'>
                <Space>
                    <Input allowClear onChange={handleSearch} suffix={<Search size={16} color='gray' />} placeholder='Search' />
                    
                </Space>
            </div>
            <div className="page_content">
                <Tables  {...props} />
            </div>
        </section >
    )
}



export default BuyBooking