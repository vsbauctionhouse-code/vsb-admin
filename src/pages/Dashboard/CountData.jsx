import React from "react";
import ReactECharts from "echarts-for-react";
import { Card, Row, Col } from "antd";
import { useSelector } from "react-redux";
import CountUp from "react-countup";
import {
  UserOutlined,
  ShoppingOutlined,
  AppstoreOutlined,
  ShopOutlined,
  FileTextOutlined,
  ThunderboltOutlined,
} from "@ant-design/icons";

const CountData = () => {
  const { counters } = useSelector((state) => state.dashboards);

  const {
    totalUser = 0,
    totalAuction = 0,
    totalProduct = 0,
    totalSeller = 0,
    totalRequest = 0,
    totalBuyNows = 0,
  } = counters || {};

  const data = [
    {
      title: "Users",
      value: totalUser,
      icon: <UserOutlined />,
      color: "#1890ff",
    },
    {
      title: "Auctions",
      value: totalAuction,
      icon: <ThunderboltOutlined />,
      color: "#722ed1",
    },
    {
      title: "Products",
      value: totalProduct,
      icon: <AppstoreOutlined />,
      color: "#13c2c2",
    },
    {
      title: "Sellers",
      value: totalSeller,
      icon: <ShopOutlined />,
      color: "#52c41a",
    },
    {
      title: "Sell Requests",
      value: totalRequest,
      icon: <FileTextOutlined />,
      color: "#fa8c16",
    },
    {
      title: "Buy Now",
      value: totalBuyNows,
      icon: <ShoppingOutlined />,
      color: "#f5222d",
    },
  ];

  return (
    <Row gutter={[16, 16]}>
      {data.map((item, index) => (
        <Col xs={24} sm={12} md={8} lg={8}  key={index}>
          <Card
            bordered={false}
            style={{
              borderRadius: "12px",
              boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              
              {/* Icon */}
              <div
                style={{
                  fontSize: 24,
                  color: "#fff",
                  background: item.color,
                  height:"3rem",
                  width:"3rem",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {item.icon}
              </div>

              {/* Content */}
              <div>
                <div style={{ fontSize: 14, color: "#888" }}>
                  {item.title}
                </div>

                <div style={{ fontSize: 22, fontWeight: "bold" }}>
                  <CountUp
                    end={item.value}
                    duration={1.5}
                    separator=","
                  />
                </div>
              </div>
            </div>
          </Card>
        </Col>
      ))}
    </Row>
  );
};

export default CountData;