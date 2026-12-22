import { useDispatch } from "react-redux";
import React, { useEffect, useState } from "react";
import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import { useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router";
import {
  Avatar,
  Button,
  Card,
  Carousel,
  Col,
  Descriptions,
  Divider,
  Image,
  List,
  Row,
  Space,
  Switch,
  Tag,
} from "antd";
import parse from "html-react-parser";
import DefaultImage from "../../assets/png/defaut-image.webp";
import { getAuctionById } from "../../feature/auction/AuctionSlice";
import { stopBidAction } from "../../feature/auction/BidSlice";
import Bids from "./Bids";

function AuctionDetails() {
  const navigate = useNavigate();
  const { id } = useParams();
  const dispatch = useDispatch();
  const [loadingId, setLoadingId] = useState(null);
  const { isLoading, auctionById } = useSelector((state) => state.auctions);
  const {
    _id,
    title,
    startDate,
    lot,
    lotId,
    productId,
    endDate,
    streamURL,
    auctionImage,
    product,
  } = auctionById || {};

  useEffect(() => {
    dispatch(getAuctionById(id));
  }, []);

  const handleStop = async (bidId) => {
    setLoadingId(productId);
    const body = {
      auctionId: id,
      productId: bidId || "",
      lotId: bidId || "",
    };
    const resultAction = await dispatch(stopBidAction(body));
    if (stopBidAction.fulfilled.match(resultAction)) {
      await dispatch(getAuctionById(id));
      setLoadingId(null);
    } else {
      console.error("stop");
    }
  };

  return (
    <section>
      <PageBreadcrumb pageTitle="Auction Details" back={true} />
      <div className="page_content">
        <Card className="mb-2" loading={isLoading}>
          <Descriptions
            // title="Lot Details"
            bordered
            column={2}
            size="middle"
          >
            <Descriptions.Item label="Auction Banner ">
              {auctionImage ? (
                <Image
                  width={60}
                  height={60}
                  className="object-cover rounded-2xl"
                  src={auctionImage}
                />
              ) : (
                "No Image"
              )}
            </Descriptions.Item>

            <Descriptions.Item label="Auction Title">{title}</Descriptions.Item>

            <Descriptions.Item label="Added Products">
              {productId?.length || "No Products"}
            </Descriptions.Item>
            <Descriptions.Item label="Added Lots">
              {lotId?.length || "No Lots"}
            </Descriptions.Item>

            <Descriptions.Item label="Start Date">
              <Tag color="green"> {startDate}</Tag>
            </Descriptions.Item>

            <Descriptions.Item label="End Date">
              <Tag color="red"> {endDate}</Tag>
            </Descriptions.Item>
            <Descriptions.Item label="Stream URL">
              {streamURL || "N/A"}
            </Descriptions.Item>
          </Descriptions>
        </Card>
        <div className=" h-100 overflow-auto my-3">
          <List
            bordered
            loading={isLoading}
            header={<p className="font-bold">Added Product</p>}
            itemLayout="vertical"
            dataSource={product}
            renderItem={(item) => (
              <List.Item
                className="bg-white m-1 rounded-xl"
                key={item.productId._id}
                extra={[
                  <Space>
                    <Button
                      type="primary"
                      danger
                      size="medium"
                      loading={loadingId === item.productId._id}
                      disabled={!item.isActive}
                      onClick={() => handleStop(item.productId._id)}
                    >
                      Stop Bid
                    </Button>
                    <Bids productId={item.productId._id} />
                  </Space>,
                ]}
              >
                <List.Item.Meta
                  avatar={
                    <Image.PreviewGroup items={item.productId.productPhotos}>
                      {item.productId.productPhotos?.length != 0 && (
                        <Image
                          width={40}
                          height={40}
                          src={item.productId.productPhotos || DefaultImage}
                          className="object-cover rounded-lg"
                        />
                      )}
                    </Image.PreviewGroup>
                  }
                  title={<p>{item.productId.productName}</p>}
                  description={
                    <div className="line-clamp-1">
                      {parse(item.productId.productDescription) || ""}
                    </div>
                  }
                />
                <Space>
                  <p>
                    Reserve Price :{" "}
                    <strong>{item.productId.reservePrice}</strong>
                  </p>
                  <p>
                    Estimate Price :{" "}
                    <strong>{item.productId.estimatePrice}</strong>
                  </p>
                </Space>
              </List.Item>
            )}
          />
        </div>
        <div className="my-3 h-100 overflow-auto">
          <List
            bordered
            loading={isLoading}
            header={<p className="font-bold">Added Lots</p>}
            itemLayout="vertical"
            dataSource={lot}
            renderItem={(item) => (
              <List.Item
                className="bg-white m-1 rounded-xl"
                key={item.lotId._id}
                extra={[
                  <Space>
                    <Button
                      type="primary"
                      size="medium"
                      danger
                      loading={loadingId === item.lotId._id}
                      disabled={!item.isActive}
                      onClick={() => handleStop(item.lotId._id)}
                    >
                      Stop Bid
                    </Button>

                    <Bids lotId={item.lotId._id} />
                  </Space>,
                ]}
              >
                <List.Item.Meta
                  avatar={
                    <Image
                      width={40}
                      height={40}
                      src={item.lotId.lotImage || DefaultImage}
                      className="object-cover rounded-lg"
                    />
                  }
                  title={
                    <>
                      <p>{item.lotId.lotName}</p>
                      <small>
                        Added Product : {item.lotId.productIds?.length || 0}
                      </small>
                    </>
                  }
                  description={parse(item.lotId.lotDescription || "")}
                />
                <Space>
                  <p>
                    Reserve Price : <strong>{item.lotId.reservePrice}</strong>
                  </p>
                  <p>
                    Estimate Price : <strong>{item.lotId.estimatePrice}</strong>
                  </p>
                </Space>
              </List.Item>
            )}
          />
        </div>
      </div>
    </section>
  );
}

export default AuctionDetails;
