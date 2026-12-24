import { useEffect, useState } from "react";
import { Alert, Button, Dropdown, Image, Input, Space, Tag, Tooltip } from "antd";
import { Check, EllipsisVertical, Search, Trash, X } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import Tables from "../../components/ui/tables/Tables";
import DefaultImage from "../../assets/png/defaut-image.webp";
import {
  getPrivateSellRequests,
  removePrivateSellRequest,
  setPrivateSellPagination,
  setPrivateSellSearchParams,
} from "../../feature/buyProduct/PrivateSellSlice";
import ConfirmModal from "../../components/common/ConfirmModal";
import {
  SellRequestStatusModal,
  SellRequestTag,
} from "../../components/common/SellRequestStatus";

const PrivateSellProduct = () => {
  const dispatch = useDispatch();
  const [searchValue, setSearchValue] = useState("");
  const [statusRequest, setStatusRequest] = useState(null);
  const { list, isLoading, error, limit, totalPage, current, searchParams } =
    useSelector((state) => state.privateSellRequests);

  useEffect(() => {
    dispatch(getPrivateSellRequests({ limit, current, searchParams }));
  }, [dispatch, limit, current, searchParams]);

  useEffect(() => {
    const timer = setTimeout(() => {
      dispatch(setPrivateSellSearchParams(searchValue));
    }, 500);

    return () => clearTimeout(timer);
  }, [dispatch, searchValue]);

  const handleDelete = async (id) => {
    const resultAction = await dispatch(removePrivateSellRequest(id));
    if (removePrivateSellRequest.fulfilled.match(resultAction)) {
      dispatch(getPrivateSellRequests({ limit, current, searchParams }));
    }
  };

  const handleDeleteConfirm = (id) => {
    ConfirmModal({
      title: "Delete this Request",
      content: "Are you sure you want to delete this private sell request?",
      onConfirm: () => handleDelete(id),
    });
  };

  const columns = [
    {
      title: "Image",
      dataIndex: "photos",
      key: "photos",
      render: (photos) => {
        const photoList = Array.isArray(photos) ? photos : [];
        return (
          <Image.PreviewGroup items={photoList}>
            <Image
              width={40}
              height={40}
              src={photoList[0] || DefaultImage}
              className="object-cover rounded-lg"
              alt="Private selling item"
            />
          </Image.PreviewGroup>
        );
      },
    },
    {
      title: "User",
      dataIndex: "userName",
      key: "userName",
      ellipsis: true,
      render: (_, { userName, userMobile }) => (
        <div>
          <p>{userName || "-"}</p>
          <small className="text-gray-400">{userMobile || "-"}</small>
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
      render: (period) => period || "-",
    },
    {
      title: "City",
      dataIndex: "city",
      key: "city",
      ellipsis: true,
      render: (city) => city || "-",
    },
    {
      title: "Country",
      dataIndex: "country",
      key: "country",
      ellipsis: true,
      render: (country) => country || "-",
    },
    {
      title: "Status",
      dataIndex: "isActive",
      key: "isActive",
      render: (isActive) => (
        <Tag color={isActive ? "green" : "red"}>
          {isActive ? "Active" : "Inactive"}
        </Tag>
      ),
    },
    {
      title: "Listed",
      dataIndex: "isListed",
      key: "isListed",
      render: (isListed) => (
        <Tag color={isListed ? "blue" : "default"}>
          {isListed ? "Listed" : "Not listed"}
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
                key: "delete",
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

  return (
    <section>
      <PageBreadcrumb pageTitle="Private Sell Request" />

      {error && (
        <Alert
          className="mb-4"
          type="error"
          showIcon
          message="Unable to complete the private sell request operation"
          description={typeof error === "string" ? error : error.message}
        />
      )}
      <div className="page_content">
        <Tables
          columns={columns}
          tableData={list}
          current={current}
          handlePagination={(page) => dispatch(setPrivateSellPagination(page))}
          totalPage={totalPage}
          isLoading={isLoading}
        />
      </div>

      {statusRequest && (
        <SellRequestStatusModal
          request={statusRequest}
          onClose={() => setStatusRequest(null)}
          onUpdated={() =>
            dispatch(getPrivateSellRequests({ limit, current, searchParams }))
          }
        />
      )}
    </section>
  );
};

export default PrivateSellProduct;
