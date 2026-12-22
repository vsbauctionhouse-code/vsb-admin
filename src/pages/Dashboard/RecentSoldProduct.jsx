import { Button, Card, Dropdown,  Image,  Space,  Table,  Tag } from 'antd';
import { useDispatch, useSelector } from 'react-redux';
import { Edit, EllipsisVertical, Eye, Plus, Search, Trash } from 'lucide-react';
import DefaultImage from "../../assets/png/defaut-image.webp"
import Tables from '../../components/ui/tables/Tables';
import { useNavigate } from 'react-router';


const RecentSoldProduct = () => {
    const navigate = useNavigate()
    const dispatch = useDispatch()
   const { recents } = useSelector((state) => state.dashboards);
    const {  soldProduct } = recents || {}

const columns = [
        // {
        //     title: "Image",
        //     dataIndex: "productId",
        //     key: "productId",
        //     render: (_,{productId}) => (
        //         <Image.PreviewGroup items={productId.productPhotos}>
        //             {productId?.productPhotos?.length != 0 &&
        //                 <Image
        //                     width={40}
        //                     height={40}
        //                     src={productId?.productPhotos[0] || DefaultImage}
        //                     className='object-cover rounded-lg'
        //                 />
        //             }
        //         </Image.PreviewGroup>
        //     ),
        // },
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
                                key: "1",
                                label: <Space onClick={() => dispatch(navigate(`/add-product?add=${false}&id=${_id}`))}><Edit size={16} /><p>Edit</p></Space>,
                            },
                            {
                                key: "2",
                                label: <Space onClick={() => navigate(`/product-details/${productId}`)}><Eye size={16} /> View</Space>,
                            },
                            {
                                key: "3",
                                label: <Space onClick={() => handleDelete(_id)}><Trash size={16} /> Delete</Space>,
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
    return (
        <Card>
            <Table scroll={{ x: true }} pagination={false}  dataSource={soldProduct} columns={columns} title={()=><p className='font-bold text-lg'>Recent Buy Now Product</p>}/>
        </Card >
    )
}


export default RecentSoldProduct