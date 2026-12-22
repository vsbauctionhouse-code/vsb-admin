import React, { useEffect, useState } from "react";
import {
  Form,
  Input,
  Button,
  Space,
  Upload,
  Col,
  Row,
  Select,
  Card,
} from "antd";
import { useDispatch, useSelector } from "react-redux";

import ImageUpload from "../../utils/ImageUpload";
import { CKEditor } from "@ckeditor/ckeditor5-react";
import ClassicEditor from "@ckeditor/ckeditor5-build-classic";
import { useNavigate, useParams } from "react-router";
import {
  addBLog,
  editBlog,
  getBlogById,
  getBlogs,
} from "../../feature/blog/blogSlice";

function AddBlog() {
  const navigate = useNavigate();
  const { id } = useParams();
  const add = id ? false : true;
  const [form] = Form.useForm();
  const [formData, setFormData] = useState(new FormData());
  const dispatch = useDispatch();
  const [descriptions, setDescriptions] = useState("");
  const { blogById, actionLoader } = useSelector((state) => state.blogs);
  const { blogImage, description, title, _id } = blogById || {};

  useEffect(() => {
    if (!add && id) {
      dispatch(getBlogById({ blogId: id }));
    }
  }, [id, add]);

  const onFinish = async (values) => {
    if (values.blogImage && values.blogImage.length > 0) {
      const fileItem = values.blogImage[0];

      if (fileItem.originFileObj) {
        formData.append("blogImage", fileItem.originFileObj);
      }
    }
    formData.append("title", values.title);
    formData.append("description", descriptions || "");
    const resultAction = await dispatch(addBLog(formData));
    if (addBLog.fulfilled.match(resultAction)) {
      await dispatch(getBlogs({}));
      form.resetFields();
      setFormData(new FormData());
      navigate("/blog");
    } else {
      console.error("edit category");
      setFormData(new FormData());
    }
  };

  const onFinishEdit = async (values) => {
    if (values.blogImage && values.blogImage.length > 0) {
      const fileItem = values.blogImage[0];

      if (fileItem.originFileObj) {
        formData.append("blogImage", fileItem.originFileObj);
      }
    }
    formData.append("title", values.title);
    formData.append("description", descriptions || "");
    formData.append("id", _id);

    const resultAction = await dispatch(editBlog(formData));
    if (editBlog.fulfilled.match(resultAction)) {
      await dispatch(getBlogs());
      form.resetFields();
      setDescriptions("");
      setFormData(new FormData());
      navigate("/blog");
    } else {
      console.error("edit category");
      setFormData(new FormData());
    }
  };

  const onFinishFailed = (errorInfo) => {
    console.log("Validation Failed:", errorInfo);
  };

  useEffect(() => {
    if (!add && blogById) {
      setDescriptions(blogById.description || "");

      form.setFieldsValue({
        title,
        blogImage,
        description,
      });
    }
  }, [blogById]);

  const handleCancel = () => {
    navigate(-1);
    form.resetFields();
  };

  return (
    <Card title={add ? <p>Create Blog</p> : <p>Update Blog</p>}>
      <Form
        layout="vertical"
        form={form}
        name="add-service-form"
        onFinish={add ? onFinish : onFinishEdit}
        onFinishFailed={onFinishFailed}
      >
        <Form.Item
          name="title"
          label="Title"
          rules={[{ required: true, message: "Please enter title " }]}
        >
          <Input placeholder="Enter Category" size="large" />
        </Form.Item>
        <Form.Item
          name="description"
          label="Description"
          rules={[{ required: true, message: "Please enter description " }]}
        >
          <CKEditor
            className="text_editor"
            editor={ClassicEditor}
            data={descriptions || ""}
            onChange={(event, editor) => {
              const data = editor.getData();
              setDescriptions(data);
            }}
            config={{
              placeholder: "Write here...",
            }}
          />
        </Form.Item>
        <Form.Item
          name="blogImage"
          label="Choose Image"
          rules={[{ required: true, message: "Please choose image " }]}
        >
          {add ? (
            <ImageUpload
              mode="add"
              onChange={(files) => console.log(files)}
              type="single"
            />
          ) : (
            <ImageUpload
              mode="edit"
              value={blogImage}
              onChange={(files) => console.log(files)}
              type="single"
            />
          )}
        </Form.Item>

        <Form.Item>
          <div className="flex gap-2">
            <Button
              loading={actionLoader}
              block
              type="primary"
              htmlType="submit"
            >
              Submit
            </Button>
            <Button block danger onClick={handleCancel}>
              Cancel
            </Button>
          </div>
        </Form.Item>
      </Form>
    </Card>
  );
}

export default AddBlog;
