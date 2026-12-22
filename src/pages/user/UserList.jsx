import React, { useEffect, useState } from "react";
import {
  Button,
  Card,
  Dropdown,
  Flex,
  Image,
  Input,
  Menu,
  Space,
  Switch,
  Table,
  Tag,
} from "antd";
import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import { useDispatch, useSelector } from "react-redux";

import { Edit, EllipsisVertical, Eye, Plus, Search, Trash } from "lucide-react";
import DefaultImage from "../../assets/png/defaut-image.webp";
import Tables from "../../components/ui/tables/Tables";
import { useNavigate } from "react-router";
import {
  editUserStatusToggle,
  getUsers,
  setPagination,
  setSearchParams,
} from "../../feature/user/customerSlice";

const UserList = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [loadingId, setLoadingId] = useState(null);
  const [value, setValue] = useState("");
  const { userList, isLoading, limit, totalPage, current, searchParams } =
    useSelector((state) => state.users);

  useEffect(() => {
    dispatch(getUsers({ limit, current, searchParams }));
  }, [current, searchParams]);

  const columns = [
    {
      title: "Image",
      dataIndex: "profilePhoto",
      key: "profilePhoto",
      render: (profilePhoto) => (
        <Image
          width={40}
          height={40}
          src={profilePhoto || DefaultImage}
          className="object-cover rounded-lg"
        />
      ),
    },
    {
      title: "Name",
      dataIndex: "fullName",
      key: "fullName",
      ellipsis: true,
    },
    {
      title: "Email",
      dataIndex: "email",
      key: "email",
      ellipsis: true,
    },
    {
      title: "Mobile No.",
      dataIndex: "mobile",
      key: "mobile",
      ellipsis: true,
    },

    {
      title: "Status",
      dataIndex: "isActive",
      key: "isActive",
      ellipsis: true,
      render: (_, { isActive, _id }) => (
        <Switch
          loading={loadingId === _id}
          checkedChildren="Active"
          unCheckedChildren="Inactive"
          checked={isActive}
          onChange={() => handleStatus(_id)}
        />
      ),
    },

    {
      title: "Action",
      ellipsis: true,
      key: "action",
      render: (_, { _id }) => (
        <Dropdown
          menu={{
            items: [
              {
                key: "3",
                label: (
                  <Space onClick={() => navigate(`/user-details/${_id}`)}>
                    <Eye size={16} /> View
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

  const handleStatus = async (id) => {
    setLoadingId(id);
    const resultAction = await dispatch(editUserStatusToggle({ userId: id }));
    if (editUserStatusToggle.fulfilled.match(resultAction)) {
      await dispatch(getUsers({ current, limit, searchParams }));
      setLoadingId(null);
    } else {
      console.error("delete");
    }
  };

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
    tableData: userList,
    current,
    handlePagination,
    totalPage,
    isLoading,
  };

  return (
    <section>
      <PageBreadcrumb pageTitle="User List" />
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

export default UserList;
