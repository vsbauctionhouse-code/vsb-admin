import React, { useEffect, useState } from "react";
import { Button, Dropdown, Image, Input, Space, Tag, Tooltip } from "antd";
import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import { useDispatch, useSelector } from "react-redux";
import { Check, EllipsisVertical, Search, Trash, X } from "lucide-react";
import DefaultImage from "../../assets/png/defaut-image.webp";
import Tables from "../../components/ui/tables/Tables";
import { useNavigate } from "react-router";
import {
  deleteSellRequest,
  getSellProduct,
  setPagination,
  setSearchParams,
} from "../../feature/buyProduct/SellProductSlice";
import ConfirmModal from "../../components/common/ConfirmModal";
import {
  SellRequestStatusModal,
  SellRequestTag,
} from "../../components/common/SellRequestStatus";

const SellProduct = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [value, setValue] = useState("");
  const [statusRequest, setStatusRequest] = useState(null);
  const {
    sellProductList,
    isLoading,
    limit,
    totalPage,
    current,
    searchParams,
  } = useSelector((state) => state.sellProducts);

  useEffect(() => {
    dispatch(getSellProduct({ limit, current, searchParams }));
  }, [current, searchParams]);

  const columns = [
    {
      title: "Image",
      dataIndex: "photos",
      key: "photos",
      render: (photos) => (
        <Image.PreviewGroup items={photos}>
          {photos?.length != 0 && (
            <Image
              width={40}
              height={40}
              src={photos[0] || DefaultImage}
              className="object-cover rounded-lg"
            />
          )}
        </Image.PreviewGroup>
      ),
    },
    {
      title: "User",
      dataIndex: "userName",
      key: "userName",
      ellipsis: true,
      render: (_, { userName, userMobile }) => (
        <div>
          <p>{userName}</p>
          <small className="text-gray-400">{userMobile}</small>
        </div>
      ),
    },
    {
      title: "Description",
      dataIndex: "description",
      key: "description",
      ellipsis: true,
      render: (description) => {
        if (!description) return "-";

        const truncatedDescription =
          description.length > 30
            ? `${description.slice(0, 30)}...`
            : description;

        return (
          <Tooltip title={description}>
            <span>{truncatedDescription}</span>
          </Tooltip>
        );
      },
    },

    {
      title: "Listing Period",
      dataIndex: "listingPeriod",
      key: "listingPeriod",
      ellipsis: true,
    },
    {
      title: "City",
      dataIndex: "city",
      key: "city",
      ellipsis: true,
    },

    {
      title: "Country",
      dataIndex: "country",
      key: "country",
      ellipsis: true,
    },

    {
      title: "Status",
      dataIndex: "isActive",
      key: "isActive",
      ellipsis: true,
      render: (_, { isActive, _id }) => (
        <Tag color={isActive ? "green" : "red"}>
          {isActive ? "Active" : "Inactive"}
        </Tag>
      ),
    },

    {
      title: "Request",
      dataIndex: "requestStatus",
      key: "requestStatus",
      render: (_, { requestStatus, adminMessage }) => (
        <SellRequestTag
          requestStatus={requestStatus}
          adminMessage={adminMessage}
        />
      ),
    },
    {
      title: "Action",
      ellipsis: true,
      key: "action",
      render: (_, { _id, requestStatus }) => (
        <Dropdown
          menu={{
            items: [
              {
                key: "approve",
                disabled: requestStatus === "Approved",
                label: "Approve",
                icon: <Check size={16} />,
                onClick: () => setStatusRequest({ id: _id, status: "Approved" }),
              },
              {
                key: "reject",
                disabled: requestStatus === "Rejected",
                label: "Reject",
                icon: <X size={16} />,
                onClick: () => setStatusRequest({ id: _id, status: "Rejected" }),
              },
              {
                key: "1",
                label: (
                  <Space onClick={() => handleDeleteConfirm(_id)}>
                    <Trash size={16} /> Delete
                  </Space>
                ),
              },
            ],
          }}
          placement="topRight"
          trigger={["click"]}
        >
          <Button
            shape="round"
            size="medium"
            icon={<EllipsisVertical size={16} />}
          />
        </Dropdown>
      ),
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
    tableData: sellProductList,
    current,
    handlePagination,
    totalPage,
    isLoading,
  };

  const handleDelete = async (id) => {
    const resultAction = await dispatch(deleteSellRequest(id));
    if (deleteSellRequest.fulfilled.match(resultAction)) {
      await dispatch(getSellProduct({ limit, current, searchParams }));
    } else {
      console.error("delete feature ");
    }
  };

  const handleDeleteConfirm = (id) => {
    ConfirmModal({
      title: "Delete this Request",
      content: "Are you sure you want to delete this sell request?",
      onConfirm: () => handleDelete(id),
    });
  };

  return (
    <section>
      <PageBreadcrumb pageTitle="Sell Product Request" />

      <div className="page_content">
        <Tables {...props} />
      </div>

      {statusRequest && (
        <SellRequestStatusModal
          request={statusRequest}
          onClose={() => setStatusRequest(null)}
          onUpdated={() =>
            dispatch(getSellProduct({ limit, current, searchParams }))
          }
        />
      )}
    </section>
  );
};

export default SellProduct;
