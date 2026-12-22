import { useDispatch, useSelector } from "react-redux";
import React, { useEffect, useState } from "react";
import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import {
  Button,
  Dropdown,
  Image,
  Modal,
  Tag,
  Tooltip,
  Descriptions,
} from "antd";
import { EllipsisVertical, Eye } from "lucide-react";
import { useNavigate } from "react-router";
import {
  getConsultations,
  setPagination,
} from "../../feature/consultation/consultationSlice";
import Tables from "../../components/ui/tables/Tables";
function Consultations() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { consultations, isLoading, current, limit, totalPage } = useSelector(
    (state) => state.consultations,
  );
  const [selectedConsultation, setSelectedConsultation] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  useEffect(() => {
    dispatch(getConsultations({ limit, current }));
  }, [dispatch, current]);

  const handlePagination = (page) => {
    dispatch(setPagination(page));
  };
  const handleView = (record) => {
    setSelectedConsultation(record);
    setIsModalOpen(true);
  };
  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedConsultation(null);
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
      render: (name) => <span className="font-medium"> {name || "-"} </span>,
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
      title: "Query",
      fixed: "right",
      key: "action",
      width: 90,

      render: (_, record) => (
        <p
          className=" flex gap-1 font-semibold cursor-pointer hover:text-blue-500 hover:underline"
          onClick={() => handleView(record)}
        >
          <Eye />
        </p>
      ),
    },
  ];
  const props = {
    columns,
    tableData: consultations,
    current,
    handlePagination,
    totalPage,
    isLoading,
  };
  return (
    <section>
      {" "}
      <PageBreadcrumb pageTitle="Consultation" />{" "}
      <div className="content">
        {" "}
        <Tables {...props} />{" "}
      </div>{" "}
      {/* Consultation Details Modal */}{" "}
      <Modal
        title="Consultation Query"
        open={isModalOpen}
        onCancel={handleCloseModal}
        footer={null}
        width={600}
        centered
      >
        {selectedConsultation && (
          <div className="pt-4">
            <Descriptions bordered column={1} size="middle">
              <Descriptions.Item label="Query">
                <div className="whitespace-pre-wrap break-words">
                  {selectedConsultation.query || "-"}
                </div>
              </Descriptions.Item>
            </Descriptions>
          </div>
        )}
      </Modal>
    </section>
  );
}
export default Consultations;
