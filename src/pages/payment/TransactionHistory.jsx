import React, { useEffect, useState } from "react";
import { Input, Space, Tag } from "antd";
import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import { useDispatch, useSelector } from "react-redux";
import { Search } from "lucide-react";
import Tables from "../../components/ui/tables/Tables";

import {
  getTransactionHistory,
  setPagination,
  setSearchParams,
} from "../../feature/transaction/transactionSlice";

const TransactionHistory = () => {
  const [value, setValue] = useState(null);
  const dispatch = useDispatch();
  const { transactionList, isLoading, current, limit, totalPage, searchData } =
    useSelector((state) => state.transactions);

  useEffect(() => {
    dispatch(getTransactionHistory({ limit, current, searchData }));
  }, [current, searchData]);

  const columns = [
    {
      title: "Pay Id",
      dataIndex: "paymentId",
      key: "paymentId",
      ellipsis: true,
    },
    {
      title: "Order Id",
      dataIndex: "orderId",
      key: "orderId",
      ellipsis: true,
    },
    {
      title: "User",
      dataIndex: "userId",
      key: "userId",
      render: (userId) => (
        <>
          {userId ? (
            <div className="flex gap-2">
              {/* <Image
            width={40}
            height={40}
            src={userId?.photos || DefaultImage}
            className="object-cover rounded-lg"
          /> */}
              <div>
                <p>{userId?.fullName}</p>
                <p className="text-xs text-gray-500">{userId?.email}</p>
              </div>
            </div>
          ) : (
            "N/A"
          )}
        </>
      ),
    },
    {
      title: "Type",
      dataIndex: "paymentType",
      key: "paymentType",
      ellipsis: true,
      render: (_, { paymentType }) => (
        <Tag color={paymentType === "DEPOSIT" ? "blue" : "magenta"}>
          {paymentType}
        </Tag>
      ),
    },

    {
      title: "Amount",
      dataIndex: "amount",
      key: "amount",
      ellipsis: true,
    },

    {
      title: "Date",
      dataIndex: "addedDate",
      key: "addedDate",
      ellipsis: true,
    },

    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      ellipsis: true,
      render: (_, { status }) => <Tag>{status}</Tag>,
    },
  ];

  const handlePagination = (page) => {
    dispatch(setPagination(page));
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
    columns,
    tableData: transactionList,
    current,
    handlePagination,
    totalPage,
    isLoading,
  };

  return (
    <section>
      <PageBreadcrumb pageTitle="Transaction History" />
      <div className="flex justify-end mb-4">
        <Space>
          <Input
            allowClear
            onChange={handleSearch}
            suffix={<Search size={16} color="gray" />}
            placeholder="Search"
          />
        </Space>
      </div>
      <div className="page_content">
        <Tables {...props} />
      </div>
    </section>
  );
};

export default TransactionHistory;
