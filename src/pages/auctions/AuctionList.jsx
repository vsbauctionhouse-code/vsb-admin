import React, { useEffect } from 'react'
import { useNavigate, useParams } from 'react-router';
import { getBids } from '../../feature/auction/BidSlice';
import { Button, Divider, Image, List, Space, Tag } from 'antd';
import { useDispatch, useSelector } from 'react-redux';
import parse from 'html-react-parser';
import DefaultImage from "../../assets/png/defaut-image.webp"
import { BID_STATUS } from '../../constant/Constant';
import { emitSocketEvent } from '../../utils/socket/socketService';
import socket from '../../utils/socket/Config';

function AuctionList({ item }) {
    const navigate=useNavigate()
    const { id } = useParams()
    const dispatch = useDispatch()
    const { bidList } = useSelector((state) => state.bids);

    console.log("object",item)

    useEffect(() => {

        dispatch(getBids({
            auctionId: id,
            productId: item.productId._id || "",
            lotId:   "",
        }))
    }, [id,item])

    const handleStop = async (productId) => {
        setLoadingId(productId)
        const body = {
            auctionId: id,
            productId: productId || "",
            lotId: "",
        }
        const resultAction = await dispatch(stopBidAction(body));
        if (stopBidAction.fulfilled.match(resultAction)) {
            await dispatch(getAuctionById(id));
        } else {
            console.error("stop");

        }
    };

    useEffect(() => {
        emitSocketEvent("joinAdmin");

        const handleNewBid = (newBid) => {
            console.log("new bid trigger", newBid);

            if (
                id === newBid?.data?.auctionId &&
                productId === newBid?.data?.productId
            ) {
                console.log("new bid received", newBid);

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
                    productId: newBid.data.productId || "",
                    lotId: lotId || "",
                }));
            }
        };

        socket.on("adminNewBid", handleNewBid);

        return () => {
            socket.off("adminNewBid", handleNewBid);
        };
    }, [id, dispatch]);

    const items = {
        bidAmount: bidList[0]?.bidAmount,
        isHighest: bidList[0]?.isHighest,
        isWinner: bidList[0]?.isWinner,
    }

    return (
        <List.Item
            className='bg-white m-1 rounded-xl'
            key={item.productId._id}
            extra={[<Button
                size='medium'
                type='primary'
                danger

                disabled={!item.isActive}
                onClick={() => handleStop(item.productId._id)}
            >Stop Bid</Button>,

            <Divider type='vertical' />,
            <Button size='medium' className='w-20' type='primary' onClick={() => navigate(`/bids?isActive=${item.productId.isActive}&auctionId=${id}&productId=${item.productId._id}`)}>Bids</Button>
            ]}
        >
            <List.Item.Meta
                avatar={<Image.PreviewGroup items={item.productId.productPhotos}>
                    {item.productId.productPhotos?.length != 0 &&
                        <Image
                            width={40}
                            height={40}
                            src={item.productId.productPhotos || DefaultImage}
                            className='object-cover rounded-lg'
                        />
                    }
                </Image.PreviewGroup>}
                title={<p>{item.productId.productName}</p>}
                description={<div className="line-clamp-1">{parse(item.productId.productDescription) || ""}</div>}
            />

            <Space>
                <p>Reserve Price : <strong>{item.productId.reservePrice}</strong></p>
                <p>Estimate Price : <strong>{item.productId.estimatePrice}</strong></p>
                <p>Highest Bid : <strong>{items.bidAmount ||"Not Found"}</strong>
                    {items.isHighest && <Tag color="green">Highest</Tag>}</p>
                <p> {items.status === BID_STATUS.outbid && <Tag color="red">{items.status}</Tag>}</p>
                <p>{items.status === BID_STATUS.won && <Tag color="gold">{items.status} 🎉</Tag>}</p>
                <p>{items.status === BID_STATUS.lost && <Tag color="gold">{items.status}</Tag>}</p>
            </Space>
        </List.Item>
    )
}

export default AuctionList