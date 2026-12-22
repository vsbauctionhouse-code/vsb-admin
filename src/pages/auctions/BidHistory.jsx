import React, { useEffect, useState } from 'react';
import { Button, Card, Dropdown, Flex, Image, Input, Menu, Space, Switch, Table, Tag } from 'antd';
import PageBreadcrumb from '../../components/common/PageBreadCrumb';
import { useDispatch, useSelector } from 'react-redux';
import { Edit, EllipsisVertical, Eye, Plus, Search, Trash } from 'lucide-react';
import DefaultImage from "../../assets/png/defaut-image.webp"
import Tables from '../../components/ui/tables/Tables';
import { useNavigate } from 'react-router';

import { getBidHistory, setPagination,setSearchParams } from '../../feature/auction/BidSlice';
import { getBidStatus } from '../../constant/Constant';


const BidHistory = () => {
    const navigate = useNavigate()
    const dispatch = useDispatch()
    const [loadingId, setLoadingId] = useState(null);
    const [value, setValue] = useState(null);
    const { bidList, isLoading, limit, totalPage, current, searchData } = useSelector((state) => state.bids);

    useEffect(() => {
        dispatch(getBidHistory({ limit, current, searchData }));
    }, [current, searchData])

   

    const columns = [
        {
            title: "Auction",
            dataIndex: "auctionImage",
            key: "auctionImage",
            render: (_, { auctionImage, auctionName }) => (
                <div className='flex gap-2'>
                    <Image
                        width={40}
                        height={40}
                        src={auctionImage || DefaultImage}
                        className='object-cover rounded-lg'
                    />
                    <p>{auctionName}</p>
                </div>

            ),
        },
        {
            title: 'User',
            dataIndex: 'userName',
            key: 'userName',
            ellipsis: true,
            render: (_, { profilePhoto, userName, mobile }) => (
                <div className='flex gap-2'>
                    <Image
                        width={40}
                        height={40}
                        src={profilePhoto || DefaultImage}
                        className='object-cover rounded-lg'
                    />
                    <div>
                        <p>{userName}</p>
                        <small className='text-gray-400'>{mobile}</small>
                    </div>
                </div>

            ),
        },
        {
            title: 'Product / Lot',
            dataIndex: 'productName',
            key: 'productName',
            ellipsis: true,
            render: (_, { lotName, productName }) => (
                <div>
                    <p>{lotName||productName}</p>
                </div>

            ),
        },
        {
            title: 'Bid Amount',
            dataIndex: 'bidAmount',
            key: 'bidAmount',
            ellipsis: true,

        },

        {
            title: 'Status',
            dataIndex: 'isActive',
            key: 'isActive',
            ellipsis: true,
            render: (_, { status }) =><Tag color={getBidStatus(status)}>{status}</Tag>
        },

        {
            title: 'Action',
            ellipsis: true,
            fixed: "right",
            key: 'action',
            render: (_, { auctionId }) => (
                <Dropdown
                    menu={{
                        items: [


                            {
                                key: "3",
                                label: <Space onClick={() => navigate(`/auction-details/${auctionId}`)}><Eye size={16} /> View</Space>,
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
        columns, tableData: bidList, current, handlePagination, totalPage, isLoading
    }

    return (
        <section>
            <PageBreadcrumb pageTitle="Auction History" />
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


export default BidHistory