import React, { useEffect } from "react";
import { Avatar, Button, Card, Divider, Skeleton, Spin, Tag } from "antd";
import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import { useDispatch, useSelector } from "react-redux";
import { getBlogById } from "../../feature/blog/blogSlice";
import DefaultImage from "../../assets/png/defaut-image.webp";
import { Calendar, Edit, User2 } from "lucide-react";
import { useNavigate, useParams } from "react-router";
import dayjs from "dayjs";
import { Loader } from "../../utils/Loader";

const BlogDetails = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { blogById, isLoading } = useSelector((state) => state.blogs);

  useEffect(() => {
    if (id) dispatch(getBlogById({ blogId: id }));
  }, [dispatch, id]);

  const {
    title,
    description,
    blogImage,
    addedDate,
    modifiedDate,
    addedBy,
    isActive,
  } = blogById || {};

  // Normalise image → always an array
  const images = Array.isArray(blogImage)
    ? blogImage.filter(Boolean)
    : blogImage
      ? [blogImage]
      : [];

  // -------- Loading state --------
  if (isLoading) {
    return (
      <section>
        <PageBreadcrumb pageTitle="Blog Details" />
        <div className="page_content">
          <Card className="rounded-2xl border-gray-100 shadow-sm">
            <Loader />
          </Card>
        </div>
      </section>
    );
  }

  if (!blogById || !title) {
    return (
      <section>
        <PageBreadcrumb pageTitle="Blog Details" />
        <div className="page_content">
          <Card className="rounded-2xl border-gray-100 shadow-sm text-center py-16">
            <p className="text-gray-500">Blog not found.</p>
            <Button className="mt-4" onClick={() => navigate(-1)}>
              Go Back
            </Button>
          </Card>
        </div>
      </section>
    );
  }

  return (
    <section>
      <PageBreadcrumb pageTitle="Blog Details" />

      <div className="page_content">
        <Card
          className="rounded-2xl border-gray-100 shadow-sm"
          styles={{ body: { padding: 0 } }}
        >
          {/* ---------- Hero image ---------- */}
          {images[0] && (
            <div className="aspect-[16/8] w-full overflow-hidden rounded-t-2xl bg-gray-50">
              <img
                src={images[0]}
                alt={title}
                className="h-full w-full object-cover"
                onError={(e) => (e.currentTarget.src = DefaultImage)}
              />
            </div>
          )}

          <div className="p-5 sm:p-8">
            {/* ---------- Title + status ---------- */}
            <div className="flex items-start justify-between gap-4 flex-wrap">
              <h1 className="text-xl font-bold text-gray-800 sm:text-2xl">
                {title}
              </h1>

              <div className="flex items-center gap-2">
                <Tag
                  color={isActive ? "success" : "default"}
                  style={{ borderRadius: 10, margin: 0 }}
                >
                  {isActive ? "Active" : "Inactive"}
                </Tag>
              </div>
            </div>

            {/* ---------- Meta row ---------- */}
            <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-gray-500">
              {addedDate && (
                <span className="flex items-center gap-1.5">
                  <Calendar size={14} />
                  Added {dayjs(addedDate).format("DD MMM YYYY, hh:mm A")}
                </span>
              )}

              {modifiedDate && modifiedDate !== addedDate && (
                <span className="flex items-center gap-1.5">
                  <Calendar size={14} />
                  Updated {dayjs(modifiedDate).format("DD MMM YYYY, hh:mm A")}
                </span>
              )}
            </div>

            <Divider className="!my-6" />

            {/* ---------- Description (HTML) ---------- */}
            <article
              className="prose prose-sm max-w-none text-gray-700 prose-headings:text-gray-800 prose-a:text-[#E07B2A] prose-img:rounded-xl"
              dangerouslySetInnerHTML={{ __html: description || "" }}
            />

            {/* ---------- Extra images (if more than 1) ---------- */}
            {images.length > 1 && (
              <>
                <Divider className="!my-6" />
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {images.slice(1).map((src, i) => (
                    <img
                      key={i}
                      src={src}
                      alt={`${title} ${i + 2}`}
                      className="aspect-square w-full rounded-xl object-cover"
                      onError={(e) => (e.currentTarget.src = DefaultImage)}
                    />
                  ))}
                </div>
              </>
            )}
          </div>
        </Card>
      </div>
    </section>
  );
};

export default BlogDetails;
