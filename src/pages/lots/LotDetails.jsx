import { useDispatch } from "react-redux";
import React, { useEffect } from "react";
import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import { useSelector } from "react-redux";
import { useParams } from "react-router";
import { getLotById } from "../../feature/lots/LotSlice";
import {
  Avatar,
  Card,
  Carousel,
  Col,
  Descriptions,
  Divider,
  Image,
  List,
  Row,
} from "antd";
import parse from "html-react-parser";
import DefaultImage from "../../assets/png/defaut-image.webp";

function LotDetails() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { isLoading, lotById } = useSelector((state) => state.lots);
  const {
    _id,
    lotName,
    lotDescription,
    lotImage,
    productIds,
    estimatePrice,
    reservePrice,
    sellPrice,
    product,
  } = lotById || {};

  useEffect(() => {
    dispatch(getLotById(id));
  }, []);
  console.log("lotById", lotById);
  return (
    <section>
      <PageBreadcrumb pageTitle="Lot Details" back={true} />
      <div className="page_content">
        <Row gutter={{ lg: 16 }}>
          <Col xs={24} sm={24} md={12} lg={16}>
            <Card className="mb-2">
              <Descriptions
                // title="Lot Details"
                bordered
                column={1}
                size="middle"
              >
                <Descriptions.Item label="Lot Image">
                  {lotImage ? (
                    <Image
                      width={60}
                      height={60}
                      className="object-cover"
                      src={lotImage}
                    />
                  ) : (
                    "No Image"
                  )}
                </Descriptions.Item>

                <Descriptions.Item label="Lot Name">
                  {lotName}
                </Descriptions.Item>

                <Descriptions.Item label="Added Products">
                  {productIds?.length || "No Products"}
                </Descriptions.Item>

                <Descriptions.Item label="Estimate Price">
                  ₹ {estimatePrice}
                </Descriptions.Item>

                <Descriptions.Item label="Reserve Price">
                  ₹ {reservePrice}
                </Descriptions.Item>
              </Descriptions>

              <Divider orientation="left">Description</Divider>
              {parse(lotDescription || "")}
            </Card>
          </Col>
          <Col xs={24} sm={24} md={12} lg={8}>
            <List
              bordered
              header={<p className="font-bold">Added Product</p>}
              itemLayout="vertical"
              dataSource={product}
              renderItem={(item) => (
                <List.Item
                  className="bg-white m-1 rounded-xl"
                  key={item._id}
                  actions={[
                    <p>{item.reservePrice}</p>,
                    <p>{item.estimatePrice}</p>,
                    <p>{item.sellPrice}</p>,
                  ]}
                >
                  <List.Item.Meta
                    avatar={
                      <Image.PreviewGroup items={item.productPhotos}>
                        {item.productPhotos?.length != 0 && (
                          <Image
                            width={40}
                            height={40}
                            src={item.productPhotos || DefaultImage}
                            className="object-cover rounded-lg"
                          />
                        )}
                      </Image.PreviewGroup>
                    }
                    title={<p>{item.productName}</p>}
                    description={
                      <p className="line-clamp-1">
                        {parse(item.productDescription) || ""}
                      </p>
                    }
                  />
                  {item.content}
                </List.Item>
              )}
            />
          </Col>
        </Row>
      </div>
    </section>
  );
}

export default LotDetails;
