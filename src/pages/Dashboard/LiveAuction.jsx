import { Button, Card, Dropdown,  Image,  Space,  Tag } from 'antd';
import { useDispatch, useSelector } from 'react-redux';
import { Edit, EllipsisVertical, Eye, Plus, Search, Trash } from 'lucide-react';
import DefaultImage from "../../assets/png/defaut-image.webp"
import Tables from '../../components/ui/tables/Tables';
import { useNavigate } from 'react-router';
import { auctionStatus, getAuctionStatusColor } from '../../constant/Constant';


const LiveAuction = () => {
    const navigate = useNavigate()
    const dispatch = useDispatch()
    const { liveAuctions } = useSelector((state) => state.dashboards);


    console.log("liveAuctions", liveAuctions)


    const columns = [
        {
            title: "Image",
            dataIndex: "auctionImage",
            key: "auctionImage",
            render: (photos) => (

                <Image
                    width={40}
                    height={40}
                    src={photos || DefaultImage}
                    className='object-cover rounded-lg'
                />

            ),
        },
        {
            title: 'Title',
            dataIndex: 'title',
            key: 'title',
            ellipsis: true,

        },
        {
            title: 'Start Date',
            dataIndex: 'startDate',
            key: 'startDate',
            ellipsis: true,
            render: (_, { startDate }) => {
                const start = new Date(startDate);
                return (
                    <p>{start.toLocaleDateString()}</p>
                )
            }
        },
        {
            title: 'End Date',
            dataIndex: 'endDate',
            key: 'endDate',
            ellipsis: true,
            render: (_, { endDate }) => {
                const end = new Date(endDate);
                return (
                    <p>{end.toLocaleDateString()}</p>
                )
            }

        },
        
       

        {
            title: 'Action',
            ellipsis: true,
            fixed: "right",
            key: 'action',
            render: (_, { _id, status }) => (
                <Dropdown
                    menu={{
                        items: [
                            
                            {
                                key: "2",
                                label: <Space onClick={() => dispatch(navigate(`/auction-details/${_id}`))}><Eye size={16} /><p>View</p></Space>,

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



    const props = {
        columns, tableData: liveAuctions,isDash:true
    }

    return (
        <Card>
            <Tables  {...props} />
        </Card >
    )
}


export default LiveAuction