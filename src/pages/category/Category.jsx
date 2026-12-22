import React, { useEffect, useState } from "react";
import { Button, Card, Dropdown, Input, Space, Spin } from "antd";
import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import { useDispatch, useSelector } from "react-redux";
import {
  deleteCategory,
  getCategory,
  setSearchParams,
} from "../../feature/category/CategorySlice";
import DefaultImage from "../../assets/png/defaut-image.webp";
import { EllipsisVertical, Search, Trash } from "lucide-react";
import AddCategory from "./AddCategory";
import { useNavigate } from "react-router";
import { Loader } from "../../utils/Loader";
import EmptyPage from "../../components/common/EmptyPage";
import ConfirmModal from "../../components/common/ConfirmModal";

const Category = () => {
  const capitalize = (str) =>
    str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [value, setValue] = useState(null);
  const { categoryList, searchData, isLoading } = useSelector(
    (state) => state.categories,
  );

  useEffect(() => {
    dispatch(getCategory(searchData));
  }, [searchData]);

  const handleDelete = async (id) => {
    const resultAction = await dispatch(deleteCategory(id));
    if (deleteCategory.fulfilled.match(resultAction)) {
      await dispatch(getCategory({}));
    } else {
      console.error("delete feature ");
    }
  };

  const handleDeleteConfirm = (id) => {
    ConfirmModal({
      title: "Delete this category",
      content: "Are you sure you want to delete this category?",
      onConfirm: () => handleDelete(id),
    });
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
  if (isLoading) {
    return (
      <div className="flex justify-center min-h-400">
        <Spin size="medium" />
      </div>
    );
  }

  return (
    <section>
      <PageBreadcrumb pageTitle="Category List" />
      <div className="flex justify-end mb-4 z-999">
        <Space>
          <Input
            allowClear
            onChange={handleSearch}
            suffix={<Search size={16} color="gray" />}
            placeholder="Search"
          />
          <AddCategory add={true} />
        </Space>
      </div>
      <div className="page_content">
        <div
          className={
            categoryList?.length != 0 &&
            !isLoading &&
            `grid grid-cols-[repeat(auto-fill,minmax(200px,1fr))] gap-4`
          }
        >
          {categoryList?.length === 0 ? (
            <EmptyPage />
          ) : isLoading ? (
            <Loader />
          ) : (
            categoryList.map((item, index) => (
              <Card
                key={item._id}
                className="relative"
                bodyStyle={{ padding: 0 }}
                loading={isLoading}
                hoverable
              >
                <div className="text-center aspect-[2/2] w-full p-2">
                  <img
                    onClick={() => navigate(`/sub-category/${item._id}`)}
                    src={item.categoryLogo}
                    className="w-full h-full object-cover rounded"
                    onError={(e) => (e.currentTarget.src = DefaultImage)}
                    alt="Category Logo"
                  />
                  <p
                    onClick={() => navigate(`/sub-category/${item._id}`)}
                    className="text-md font-medium mt-2 py-2"
                  >
                    {capitalize(item.categoryName)}
                  </p>
                </div>
                <div className="absolute top-3 right-3">
                  <Dropdown
                    menu={{
                      items: [
                        {
                          key: "1",
                          label: (
                            <Space>
                              <AddCategory editData={item} add={false} />
                            </Space>
                          ),
                        },
                        {
                          key: "2",
                          label: (
                            <Space
                              onClick={() => handleDeleteConfirm(item._id)}
                            >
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
                </div>
              </Card>
            ))
          )}
        </div>
      </div>
    </section>
  );
};

export default Category;
