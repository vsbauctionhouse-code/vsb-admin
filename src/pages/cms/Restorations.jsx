import { useDispatch, useSelector } from "react-redux";
import React, { useEffect, useState } from "react";
import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import {
  Button,
  Card,
  Dropdown,
  Image,
  Modal,
  Space,
  Tag,
  Tooltip,
  Descriptions,
  Empty,
} from "antd";
import { EllipsisVertical, Eye } from "lucide-react";
import {
  getRestorations,
  setPagination,
} from "../../feature/consultation/consultationSlice";
import Tables from "../../components/ui/tables/Tables";
function Restorations() {
  const dispatch = useDispatch();
  const { restorations, isLoading, current, limit, totalPage } = useSelector(
    (state) => state.consultations,
  );
  const [selectedRestoration, setSelectedRestoration] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    dispatch(getRestorations({ limit, current }));
  }, [dispatch, current]);

  const handlePagination = (page) => {
    dispatch(setPagination(page));
  };
  const handleView = (record) => {
    setSelectedRestoration(record);
    setIsModalOpen(true);
  };
  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedRestoration(null);
  };
  const columns = [
    {
      title: "S.No",
      key: "serialNumber",
      width: 70,
      render: (_, __, index) => index + 1,
    },
    {
      title: "Category",
      key: "categoryId",
      width: 220,
      render: (_, { categoryId }) => (
        <div className="flex items-center gap-3">
          {" "}
          <Image
            src={categoryId.categoryLogo}
            alt={categoryId.categoryName}
            width={45}
            height={45}
            className="rounded-full object-cover"
            preview
          />{" "}
          <span className="font-medium">
            {" "}
            {categoryId.categoryName || "-"}{" "}
          </span>{" "}
        </div>
      ),
    },
    {
      title: "Name",
      dataIndex: "name",
      key: "name",
      width: 180,
      render: (name) => <span className="font-medium">{name || "-"}</span>,
    },
    {
      title: "Phone",
      dataIndex: "phoneNumber",
      key: "phoneNumber",
      width: 150,
      render: (phone) => phone || "-",
    },
    {
      title: "Email",
      dataIndex: "email",
      key: "email",
      width: 230,
      render: (email) => (
        <Tooltip title={email}>
          {" "}
          <span className="block max-w-[200px] truncate">
            {" "}
            {email || "-"}{" "}
          </span>{" "}
        </Tooltip>
      ),
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      width: 120,
      render: (status) => {
        const statusColor = {
          pending: "orange",
          approved: "green",
          rejected: "red",
          completed: "blue",
        };
        return (
          <Tag color={statusColor[status] || "default"}>
            {" "}
            {status?.toUpperCase() || "-"}{" "}
          </Tag>
        );
      },
    },
    {
      title: "Date",
      dataIndex: "addedDate",
      key: "addedDate",
      width: 180,
      render: (date) =>
        date ? new Date(date).toLocaleDateString("en-IN") : "-",
    },
    {
      title: "Action",
      fixed: "right",
      key: "action",
      width: 90,

      render: (_, record) => (
        <Dropdown
          menu={{
            items: [
              {
                key: "view",
                label: (
                  <div
                    className="flex items-center gap-2"
                    onClick={() => handleView(record)}
                  >
                    <Eye size={16} />
                    <span>View</span>
                  </div>
                ),
              },
            ],
          }}
          placement="bottomRight"
          trigger={["click"]}
        >
          <Button
            shape="round"
            size="middle"
            icon={<EllipsisVertical size={16} />}
          />
        </Dropdown>
      ),
    },
  ];
  const props = {
    columns,
    tableData: restorations,
    current,
    handlePagination,
    totalPage,
    isLoading,
  };
  return (
    <section>
      <PageBreadcrumb pageTitle="Restorations" />
      <div className="content">
        <Tables {...props} />
      </div>
      <Modal
        title="Restoration Details"
        open={isModalOpen}
        onCancel={handleCloseModal}
        footer={null}
        width={850}
        centered
      >
        {selectedRestoration && (
          <div className="pt-4">
            <Descriptions bordered column={2} size="middle">
              <Descriptions.Item label="Name">
                {selectedRestoration.name || "-"}
              </Descriptions.Item>
              <Descriptions.Item label="Phone">
                {selectedRestoration.phoneNumber || "-"}
              </Descriptions.Item>
              <Descriptions.Item label="Email">
                {selectedRestoration.email || "-"}
              </Descriptions.Item>
              <Descriptions.Item label="Category">
                <div className="flex items-center gap-2">
                  <Image
                    src={selectedRestoration.categoryLogo}
                    alt={selectedRestoration.categoryName}
                    width={35}
                    height={35}
                    className="rounded-full object-cover"
                    preview
                  />
                  <span> {selectedRestoration.categoryName || "-"} </span>
                </div>
              </Descriptions.Item>
              <Descriptions.Item label="Type of Service">
                <Tag color="blue">
                  {selectedRestoration.typeOfService || "-"}
                </Tag>
              </Descriptions.Item>
              <Descriptions.Item label="Status">
                <Tag
                  color={
                    {
                      pending: "orange",
                      approved: "green",
                      rejected: "red",
                      completed: "blue",
                    }[selectedRestoration.status] || "default"
                  }
                >
                  {selectedRestoration.status?.toUpperCase() || "-"}
                </Tag>
              </Descriptions.Item>
              <Descriptions.Item label="Item Location">
                {selectedRestoration.itemLocation || "-"}
              </Descriptions.Item>
              <Descriptions.Item label="Acquired From">
                {selectedRestoration.acquiredFrom || "-"}
              </Descriptions.Item>
              <Descriptions.Item label="Description" span={2}>
                {selectedRestoration.description || "-"}
              </Descriptions.Item>
              <Descriptions.Item label="Is Active">
                <Tag color={selectedRestoration.isActive ? "green" : "red"}>
                  {selectedRestoration.isActive ? "Active" : "Inactive"}
                </Tag>
              </Descriptions.Item>
              <Descriptions.Item label="Is Deleted">
                <Tag color={selectedRestoration.isDeleted ? "red" : "green"}>
                  {selectedRestoration.isDeleted ? "Yes" : "No"}
                </Tag>
              </Descriptions.Item>
              <Descriptions.Item label="Added Date">
                {selectedRestoration.addedDate
                  ? new Date(selectedRestoration.addedDate).toLocaleString(
                      "en-IN",
                    )
                  : "-"}
              </Descriptions.Item>
              <Descriptions.Item label="Modified Date">
                {selectedRestoration.modifiedDate
                  ? new Date(selectedRestoration.modifiedDate).toLocaleString(
                      "en-IN",
                    )
                  : "-"}
              </Descriptions.Item>
              <Descriptions.Item label="Uploaded Photos" span={2}>
                {selectedRestoration.uploadPhotos?.length > 0 ? (
                  <div className="flex flex-wrap gap-3">
                    {selectedRestoration.uploadPhotos.map((photo, index) => (
                      <Image
                        key={index}
                        src={photo}
                        alt={`Restoration ${index + 1}`}
                        width={100}
                        height={100}
                        className="rounded-lg object-cover"
                        preview
                      />
                    ))}
                  </div>
                ) : (
                  <Empty
                    image={Empty.PRESENTED_IMAGE_SIMPLE}
                    description="No photos uploaded"
                  />
                )}
              </Descriptions.Item>
            </Descriptions>
          </div>
        )}
      </Modal>
    </section>
  );
}
export default Restorations;
