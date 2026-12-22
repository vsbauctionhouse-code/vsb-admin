import React, { useEffect, useState } from "react";
import { Form, Input, Button, Col, Row, Select, Card, Divider } from "antd";
import { useDispatch, useSelector } from "react-redux";
import { getCategory } from "../../feature/category/CategorySlice";
import ImageUpload from "../../utils/ImageUpload";
import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import { CKEditor } from "@ckeditor/ckeditor5-react";
import ClassicEditor from "@ckeditor/ckeditor5-build-classic";
import { useNavigate, useSearchParams } from "react-router";
import { getSeller } from "../../feature/seller/SellerSlice";
import {
  addProduct,
  editProduct,
  getProduct,
  getProductById,
} from "../../feature/product/ProductSlice";
import { urlToFile } from "../../utils/UrlToFIles";
import { getSubCategory } from "../../feature/category/SubCategorySlice";

const getReferenceId = (reference) =>
  typeof reference === "object" ? reference?._id : reference;

function AddProduct() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const add = searchParams.get("add") === "true";
  const id = searchParams.get("id");
  const [form] = Form.useForm();
  const [formData, setFormData] = useState(new FormData());
  const { actionLoader, productById } = useSelector((state) => state.products);
  const dispatch = useDispatch();
  const [descriptions, setDescriptions] = useState(null);
  const [catId, setCatId] = useState(null);
  const { subCategoryList } = useSelector((state) => state.subCategories);
  const { categoryList, searchData } = useSelector((state) => state.categories);
  const { sellerList } = useSelector((state) => state.sellers);
  const {
    _id,
    productName,
    categoryId,
    subCategoryId,
    sellerId,
    productPhotos,
    productDescription,
    reservePrice,
    estimatePrice,
    sellPrice,
    stepBid,
  } = productById || {};

  const categoryValue = getReferenceId(categoryId);
  const subCategoryValue = getReferenceId(subCategoryId);

  useEffect(() => {
    dispatch(getSeller({}));
    dispatch(getCategory(searchData));
    if (!add) {
      dispatch(getProductById(id));
    }
  }, []);

  useEffect(() => {
    if (categoryValue) {
      dispatch(getSubCategory({ id: categoryValue }));
    }
  }, [categoryValue, dispatch]);

  const onFinish = async (values) => {
    formData.append("productName", values.productName);
    formData.append("categoryId", values.categoryId);
    formData.append("subCategoryId", values.subCategoryId || null);
    formData.append("sellerId", values.sellerId);
    formData.append("reservePrice", values.reservePrice);
    formData.append("estimatePrice", values.estimatePrice);
    formData.append("sellPrice", values.sellPrice);
    formData.append("stepBid", values.stepBid);
    formData.append("productDescription", descriptions);

    if (values.productPhotos && values.productPhotos.length > 0) {
      values.productPhotos.forEach((file) => {
        if (file.originFileObj) {
          formData.append("productPhotos", file.originFileObj);
        }
      });
    }
    const resultAction = await dispatch(addProduct(formData));
    if (addProduct.fulfilled.match(resultAction)) {
      await dispatch(getProduct({}));
      form.resetFields();
      setFormData(new FormData());
      setDescriptions(null);
      navigate("/product");
    } else {
      console.error("edit category");
      setFormData(new FormData());
    }
  };

  const onFinishEdit = async (values) => {
    formData.append("productName", values.productName);
    formData.append("categoryId", values.categoryId);
    formData.append("subCategoryId", values.subCategoryId || null);
    formData.append("sellerId", values.sellerId);
    formData.append("reservePrice", values.reservePrice);
    formData.append("estimatePrice", values.estimatePrice);
    formData.append("sellPrice", values.sellPrice);
    formData.append("stepBid", values.stepBid);
    formData.append("productDescription", descriptions);
    formData.append("id", _id);

    if (values.productPhotos && values.productPhotos.length > 0) {
      for (const fileItem of values.productPhotos) {
        // ✅ New Uploaded Image
        if (fileItem.originFileObj) {
          formData.append("productPhotos", fileItem.originFileObj);
        }

        // ✅ Existing Image (URL → convert to File)
        else if (fileItem.url) {
          const convertedFile = await urlToFile(fileItem.url);
          formData.append("productPhotos", convertedFile);
        }
      }
    }
    const resultAction = await dispatch(editProduct(formData));
    if (editProduct.fulfilled.match(resultAction)) {
      await dispatch(getProduct());
      form.resetFields();
      setDescriptions(null);
      setFormData(new FormData());
      navigate("/product");
    } else {
      console.error("edit product");
      setFormData(new FormData());
    }
  };

  const onFinishFailed = (errorInfo) => {
    console.log("Validation Failed:", errorInfo);
  };

  const handleCancel = () => {
    form.resetFields();
    navigate("/product");
  };

  useEffect(() => {
    setDescriptions(productDescription);
    if (!add) {
      form.setFieldsValue({
        productName,
        categoryId: categoryValue,
        subCategoryId: subCategoryValue,
        sellerId,
        productPhotos,
        reservePrice,
        estimatePrice,
        sellPrice,
        productDescription,
        stepBid,
      });
    }
  }, [productById, subCategoryList]);

  return (
    <section>
      <PageBreadcrumb
        pageTitle={`${add ? "Create Product" : "Edit Product"}`}
        back={true}
      />
      <Card>
        <Form
          layout="vertical"
          form={form}
          name="add-service-form"
          className="product-form"
          onFinish={add ? onFinish : onFinishEdit}
          onFinishFailed={onFinishFailed}
        >
          <Row gutter={{ xs: 8, sm: 16, md: 24, lg: 32 }}>
            <Col className="gutter-row" span={12}>
              <Form.Item
                name="productName"
                label="Product Name"
                rules={[
                  { required: true, message: "Please enter  product title" },
                ]}
              >
                <Input placeholder="Enter Product Title" />
              </Form.Item>
            </Col>
            <Col className="gutter-row" span={12}>
              <Form.Item
                name="categoryId"
                label="Category"
                rules={[
                  { required: true, message: "Please select Category  " },
                ]}
              >
                <Select
                  placeholder="Select Category "
                  onChange={(value) => {
                    dispatch(getSubCategory({ id: value }));
                    form.setFieldValue("subCategoryId", undefined);
                  }}
                >
                  {categoryList.map((item) => (
                    <Select.Option key={item._id} value={item._id}>
                      {item.categoryName}
                    </Select.Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={{ xs: 8, sm: 16, md: 24, lg: 32 }}>
            <Col className="gutter-row" span={12}>
              <Form.Item
                name="subCategoryId"
                label="Sub Category"
                rules={[
                  {
                    required: subCategoryList?.length != 0 ? true : false,
                    message: "Please select sub category  ",
                  },
                ]}
              >
                <Select allowClear placeholder="Select Sub Category">
                  {subCategoryList.map((item) => (
                    <Select.Option key={item._id} value={item._id}>
                      {item.subCategoryName}
                    </Select.Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>
            <Col className="gutter-row" span={12}>
              <Form.Item
                name="sellerId"
                label="Seller"
                rules={[{ required: true, message: "Please select seller  " }]}
              >
                <Select placeholder="Select Seller ">
                  {sellerList.map((item) => (
                    <Select.Option key={item._id} value={item._id}>
                      {item.sellerName}
                    </Select.Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={{ xs: 8, sm: 16, md: 24, lg: 32 }}>
            <Col className="gutter-row" span={12}>
              <Form.Item
                name="reservePrice"
                label="Reserve Price"
                rules={[
                  { required: true, message: "Please select reserve price  " },
                ]}
              >
                <Input placeholder="Enter Reserve Price" />
              </Form.Item>
            </Col>
            <Col className="gutter-row" span={12}>
              <Form.Item
                name="estimatePrice"
                label="Estimate Price"
                rules={[
                  { required: true, message: "Please select estimate price" },
                ]}
              >
                <Input placeholder="Enter Estimate Price" />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={{ xs: 8, sm: 16, md: 24, lg: 32 }}>
            <Col className="gutter-row" span={12}>
              <Form.Item
                name="stepBid"
                label="Next Bid Price"
                rules={[
                  { required: true, message: "Please enter next bid price" },
                ]}
              >
                <Input placeholder="Enter Next Bid Price" />
              </Form.Item>
            </Col>

            <Col className="gutter-row" span={12}>
              <Form.Item
                name="sellPrice"
                label="Sell Price"
                rules={[{ required: true, message: "Please select sellPrice" }]}
              >
                <Input placeholder="Enter Sell Price" />
              </Form.Item>
            </Col>
          </Row>
          <Col className="gutter-row" span={24}>
            <Form.Item
              name="productDescription"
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
          </Col>
          <Col className="gutter-row" span={24}>
            <Form.Item
              name="productPhotos"
              label="Upload Image  "
              rules={[{ required: true, message: "Please enter Image " }]}
            >
              {add ? (
                <ImageUpload
                  mode="add"
                  onChange={(files) => console.log("Added:", files)}
                  type="multiple"
                />
              ) : (
                <ImageUpload
                  mode="edit"
                  onChange={(files) => console.log("Added:", files)}
                  type="multiple"
                />
              )}
            </Form.Item>
          </Col>

          <Divider />
          <Form.Item>
            <Row gutter={{ lg: 16 }}>
              <Col span={12}>
                <Button
                  block
                  type="primary"
                  loading={actionLoader}
                  htmlType="submit"
                >
                  Submit
                </Button>
              </Col>
              <Col span={12}>
                <Button block danger htmlType="button" onClick={handleCancel}>
                  Cancel
                </Button>
              </Col>
            </Row>
          </Form.Item>
        </Form>
      </Card>
    </section>
  );
}

export default AddProduct;
