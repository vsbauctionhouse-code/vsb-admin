import React, { useEffect, useState } from 'react'
import Confetti from "react-confetti";
import { useLocation, useParams, useSearchParams } from 'react-router';
import { Avatar, Button, List, Modal, Popconfirm, Tag, Typography } from 'antd';
import socket from '../../utils/socket/Config';
import { useDispatch, useSelector } from 'react-redux';
import { getBids } from '../../feature/auction/BidSlice';
import { BID_STATUS } from '../../constant/Constant';
import { emitSocketEvent } from '../../utils/socket/socketService';
import { Eye } from 'lucide-react';

function Bids({ productId, lotId }) {
    const { id } = useParams()
    const { Text } = Typography;
    const dispatch = useDispatch()
    const { bidList, isLoading } = useSelector((state) => state.bids);
    const [isModalOpen, setIsModalOpen] = useState(false);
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
        dispatch(getBids({
            auctionId: id,
            productId: productId || "",
            lotId: lotId || "",
        }))

    }, [isModalOpen]);


    useEffect(() => {
        emitSocketEvent("joinAdmin");

        const handleNewBid = (newBid) => {
            console.log("new bid trigger", newBid);
            if (
                id === newBid?.data?.auctionId &&
                productId === newBid?.data?.productId
            ) {

                dispatch(getBids({
                    auctionId: newBid.data.auctionId,
                    productId: newBid.data.productId || "",
                    lotId: lotId || "",
                }));
            }

            if (
                id === newBid?.data?.auctionId &&
                lotId === newBid?.data?.lotId
            ) {
                console.log("new bid received", newBid);

                dispatch(getBids({
                    auctionId: newBid.data.auctionId,
                    productId: productId || "",
                    lotId: newBid.data.lotId || "",
                }));
            }
        };

        socket.on("adminNewBid", handleNewBid);

        return () => {
            socket.off("adminNewBid", handleNewBid);
        };
    }, [productId, lotId, id, lotId, dispatch]);

    return (
        <section>
            <Button size='medium' icon={<Eye size={16} />} type="primary" onClick={showModal}>
                Bids
            </Button>
            <Modal
               style={{top:20}}
                title="All Bids"
                closable={{ 'aria-label': 'Custom Close Button' }}
                open={isModalOpen}
                onOk={handleOk}
                onCancel={handleCancel}
            >
                <List
                className='h-80 overflow-auto'

                    loading={isLoading}
                    itemLayout="horizontal"
                    dataSource={bidList}
                    renderItem={(item, index) => (
                        <List.Item
                            key={index}
                            style={{
                                background: item.isHighest ? "#f6ffed" : item.status === "LOST" ? "#fff1f0" : "#fff",
                                border: item.isHighest ? "1px solid #b7eb8f" : item.status === "LOST" ? "1px solid #ffa39e" : "1px solid #fff",
                                marginBottom: 8,
                                borderRadius: 8,
                                padding: 12,
                            }}
                            actions={[item.isHighest && <Tag color="green">Highest</Tag>,
                            <>
                                {item.status === BID_STATUS.outbid && <Tag color="red">{item.status}</Tag>}
                                {item.status === BID_STATUS.won && <Tag color="gold">{item.status} 🎉</Tag>}
                                {item.status === BID_STATUS.lost && <Tag color="gold">{item.status}</Tag>}
                            </>

                            ]}
                        >
                            <List.Item.Meta
                                avatar={
                                    <Avatar size={40}>
                                        {item.userName?.charAt(0).toUpperCase()}
                                    </Avatar>
                                }
                                title={
                                    <>
                                        <Text strong>{item.userName}</Text>{" "}
                                    </>
                                }
                                description={
                                    <>
                                        <Text>₹ {item.bidAmount}</Text>
                                        <br />
                                        <Text type="secondary">
                                            {new Date(item.addedDate).toLocaleString()}
                                        </Text>
                                    </>
                                }
                            />
                            {item?.status === BID_STATUS.won && <Confetti
                                numberOfPieces={300}
                                width={400}
                                recycle={false}
                                gravity={0.3}
                            />}
                        </List.Item>
                    )}
                />
            </Modal>
        </section>
    )
}

export default Bids
