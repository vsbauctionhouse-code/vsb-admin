import { Button, Card, Dropdown, Image, Space, Table, Tag } from 'antd';
import { useDispatch, useSelector } from 'react-redux';
import { Edit, EllipsisVertical, Eye, Plus, Search, Trash } from 'lucide-react';
import DefaultImage from "../../assets/png/defaut-image.webp"
import { useNavigate } from 'react-router';



const RecentSellRequest = () => {
    const navigate = useNavigate()
    const dispatch = useDispatch()
    const { recents } = useSelector((state) => state.dashboards);
    const { sellRequest } = recents || {}




    const columns = [
        {
            title: "Image",
            dataIndex: "photos",
            key: "photos",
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
            title: 'Category',
            dataIndex: 'categoryName',
            key: 'categoryName',
            ellipsis: true,

        },
        {
            title: 'User',
            dataIndex: 'userName',
            key: 'userName',
            ellipsis: true,
            render: (_, { userName, userMobile }) => (
                <div>
                    <p>{userName}</p>
                    <small className='text-gray-400'>{userMobile}</small>
                </div>
            ),
        },

        {
            title: 'Listing Period',
            dataIndex: 'listingPeriod',
            key: 'listingPeriod',
            ellipsis: true,

        },
        {
            title: 'City',
            dataIndex: 'city',
            key: 'city',
            ellipsis: true,

        },

        {
            title: 'Country',
            dataIndex: 'country',
            key: 'country',
            ellipsis: true,

        },

        {
            title: 'Status',
            dataIndex: 'isActive',
            key: 'isActive',
            ellipsis: true,
            render: (_, { isActive, _id }) => <Tag color={isActive ? "green" : "red"}>{isActive ? "Active" : "Inactive"}</Tag>
        },


    ];


    return (
        <Card>
            <Table pagination={false} dataSource={sellRequest} columns={columns}
                scroll={{ x: true }}

                title={() => <p className='font-bold text-lg'>Recent Sell Request</p>} />
        </Card >
    )
}


export default RecentSellRequest