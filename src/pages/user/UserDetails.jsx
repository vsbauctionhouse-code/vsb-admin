import { useNavigate } from "react-router";
import { useDispatch } from "react-redux";
import React, { useEffect } from "react";
import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import { useSelector } from "react-redux";
import { useParams } from "react-router";
import {
  Avatar,
  Card,
  Col,
  Descriptions,
  Divider,
  Image,
  List,
  Row,
  Tag,
} from "antd";

import {
  ArrowBigRight,
  ArrowRight,
  Divide,
  Mail,
  Phone,
  User2,
} from "lucide-react";
import DefaultImage from "../../assets/png/defaut-image.webp";
import { getUserById } from "../../feature/user/customerSlice";

function UserDetails() {
  const navigate = useNavigate();
  const capitalize = (str) =>
    str?.charAt(0).toUpperCase() + str?.slice(1).toLowerCase();
  const { id } = useParams();
  const dispatch = useDispatch();
  const { isLoading, userById } = useSelector((state) => state.users);
  const { _id, profile, purchases, deposits, auctions, userProducts } =
    userById || {};

  const { fullName, email, mobile, profilePhoto } = profile || {};

  useEffect(() => {
    dispatch(getUserById(id));
  }, []);
  console.log("userById", userById);
  return (
    <section>
      <PageBreadcrumb pageTitle="User Details" back={true} />
      <div className="page_content">
        <Row gutter={{ lg: 16 }}>
          <Col xs={24} sm={24} md={12} lg={16}>
            <Card loading={isLoading}>
              <div className="flex items-center  gap-4">
                {profilePhoto ? (
                  <img
                    src={profilePhoto}
                    className="w-[160px] h-[160px]  rounded-full object-cover"
                  />
                ) : (
                  <Avatar size={60} icon={<User2 />} />
                )}

                <div>
                  <h2 className="text-xl font-bold">{capitalize(fullName)}</h2>
                  <p className="flex items-center gap-2">
                    <Mail size={16} /> {email}
                  </p>
                  <p className="flex items-center gap-2">
                    <Phone size={16} /> {mobile}
                  </p>
                  <Tag
                    className="font-medium mt-2"
                    color={deposits?.status === "paid" ? "green" : "blue"}
                  >
                    Deposit Status : {deposits?.status}
                  </Tag>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-4 mt-5">
                <div
                  className="col-span-1 bg-gray-200 p-4 rounded-lg flex items-center flex-col"
                  hoverable
                >
                  <p className="font-medium">Total Purchases</p>
                  <p className="font-bold text-2xl">{purchases?.length}</p>
                </div>
                <div
                  hoverable
                  className="col-span-1 bg-gray-200 p-4 rounded-lg flex items-center flex-col"
                >
                  <p className="font-medium">Total Auctions</p>
                  <p className="font-bold text-2xl">{auctions?.length}</p>
                </div>
                <div
                  hoverable
                  className="col-span-1 bg-gray-200 p-4 rounded-lg flex items-center flex-col"
                >
                  <p className="font-medium">Total Product Request</p>
                  <p className="font-bold text-2xl">{userProducts?.length}</p>
                </div>
              </div>
            </Card>
            <hr className="py-2" />
            <List
              bordered
              header={<p className="font-bold">User Request Product</p>}
              itemLayout="vertical"
              dataSource={userProducts}
              renderItem={(item) => (
                <List.Item className="bg-white m-1 rounded-xl" key={item._id}>
                  <List.Item.Meta
                    avatar={
                      <Image.PreviewGroup items={item.photos}>
                        {item.photos?.length != 0 && (
                          <Image
                            width={60}
                            height={60}
                            src={item.photos[0] || DefaultImage}
                            className="object-cover rounded-lg"
                          />
                        )}
                      </Image.PreviewGroup>
                    }
                    title={
                      <>
                        <p>{capitalize(item.categoryName)}</p>
                        <small>Listing Period : {item.listingPeriod}</small>
                      </>
                    }
                    description={item.description || ""}
                  />
                </List.Item>
              )}
            />
          </Col>
          <Col xs={24} sm={24} md={12} lg={8}>
            <List
              bordered
              header={<p className="font-bold">Auctions</p>}
              itemLayout="vertical"
              dataSource={auctions}
              renderItem={(item) => (
                <List.Item
                  className="bg-white m-1 rounded-xl cursor-pointer"
                  key={item.id}
                  onClick={() => navigate(`/auction-details/${item.id}`)}
                  extra={[<ArrowRight />]}
                >
                  <List.Item.Meta
                    avatar={
                      <Image
                        width={40}
                        height={40}
                        src={item.auctionImage || DefaultImage}
                        className="object-cover rounded-lg"
                      />
                    }
                    title={<p>{item.title}</p>}
                  />
                </List.Item>
              )}
            />
            <hr className="py-2" />
            <List
              bordered
              header={<p className="font-bold">Buy Now Product</p>}
              itemLayout="vertical"
              dataSource={purchases}
              renderItem={(item) => (
                <List.Item
                  className="bg-white m-1 rounded-xl cursor-pointer"
                  key={item.id}
                >
                  <List.Item.Meta
                    avatar={
                      <Image.PreviewGroup items={item.productPhotos}>
                        {item.productPhotos?.length != 0 && (
                          <Image
                            width={60}
                            height={60}
                            src={item.productPhotos[0] || DefaultImage}
                            className="object-cover rounded-lg"
                          />
                        )}
                      </Image.PreviewGroup>
                    }
                    title={<p>{item.productName}</p>}
                    description={`Sell Price : ${item.sellPrice}`}
                  />
                </List.Item>
              )}
            />
          </Col>
        </Row>
      </div>
    </section>
  );
}

export default UserDetails;
