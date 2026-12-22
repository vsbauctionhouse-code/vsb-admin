import React, { useEffect, useState } from "react";
import { Button, Card, Dropdown, Input, Pagination, Space, Spin } from "antd";
import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import { useDispatch, useSelector } from "react-redux";
import DefaultImage from "../../assets/png/defaut-image.webp";
import { EllipsisVertical, Search, Trash, Eye, Edit } from "lucide-react";
import { useNavigate } from "react-router";
import EmptyPage from "../../components/common/EmptyPage";

import { getBlogs, setPagination } from "../../feature/blog/blogSlice";
import dayjs from "dayjs";

const Blogs = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { blogList, current, totalPage, limit, isLoading } = useSelector(
    (state) => state.blogs,
  );

  useEffect(() => {
    dispatch(getBlogs({ limit, current }));
  }, [current]);

  const handlePagination = (page) => {
    dispatch(setPagination(page));
  };

  return (
    <section>
      <PageBreadcrumb pageTitle="Blog List" />

      <div className="page_content">
        {isLoading ? (
          <div className="flex justify-center min-h-[400px] items-center">
            <Spin size="large" />
          </div>
        ) : blogList?.length === 0 ? (
          <EmptyPage />
        ) : (
          <Card
            actions={[
              <div className="flex justify-end">
                <Pagination
                  showSizeChanger={false}
                  size="medium"
                  current={current}
                  onChange={handlePagination}
                  total={totalPage ? totalPage * 10 : 0}
                />
              </div>,
            ]}
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {blogList.map((item) => (
                <Card
                  key={item._id}
                  className="relative overflow-hidden rounded-2xl border-gray-100 shadow-sm transition-all duration-300 hover:shadow-md"
                  bodyStyle={{ padding: 0 }}
                  hoverable
                >
                  {/* Thumbnail */}
                  <div
                    className="aspect-[16/9] w-full cursor-pointer overflow-hidden"
                    onClick={() => navigate(`/blog/${item._id}`)}
                  >
                    <img
                      src={item.blogImage || DefaultImage}
                      className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                      onError={(e) => (e.currentTarget.src = DefaultImage)}
                      alt={item.title}
                    />
                  </div>

                  {/* Body */}
                  <div className="p-4">
                    <h3
                      className="line-clamp-2 cursor-pointer text-base font-semibold text-gray-800 hover:text-[#E07B2A] transition-colors"
                      onClick={() => navigate(`/blog/${item._id}`)}
                      title={item.title}
                    >
                      {item.title}
                    </h3>

                    <p className="mt-2 text-xs text-gray-500">
                      {item.addedDate
                        ? dayjs(item.addedDate).format("DD MMM YYYY")
                        : "—"}
                    </p>
                  </div>

                  {/* Dropdown Actions */}
                  <div className="absolute top-3 right-3">
                    <Dropdown
                      menu={{
                        items: [
                          {
                            key: "view",
                            icon: <Eye size={14} />,
                            label: "View",
                            onClick: () => navigate(`/blog/${item._id}`),
                          },
                          {
                            key: "edit",
                            icon: <Edit size={14} />,
                            label: "Edit",
                            onClick: () => navigate(`/edit-blog/${item._id}`),
                          },
                        ],
                      }}
                      placement="bottomRight"
                      trigger={["click"]}
                    >
                      <Button
                        shape="circle"
                        icon={<EllipsisVertical size={16} />}
                        className="!bg-white/90 backdrop-blur shadow-sm hover:!bg-white"
                      />
                    </Dropdown>
                  </div>
                </Card>
              ))}
            </div>
          </Card>
        )}
      </div>
    </section>
  );
};

export default Blogs;
