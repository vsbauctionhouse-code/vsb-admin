import React, { useEffect, useState } from 'react';
import { Form, Input, Button, Col, Row, Select, Card, Divider, DatePicker, Tag } from 'antd';
import { useDispatch, useSelector } from 'react-redux';
import ImageUpload from '../../utils/ImageUpload';
import PageBreadcrumb from '../../components/common/PageBreadCrumb';
import dayjs from "dayjs";
import { useNavigate, useSearchParams } from 'react-router';
import { getSeller } from '../../feature/seller/SellerSlice';
import { getProductDropdown } from '../../feature/product/ProductSlice';
import { getLotList, getLots } from '../../feature/lots/LotSlice';
import { addAuction, editAuction, getAuctionById } from '../../feature/auction/AuctionSlice';
import { getCategory } from '../../feature/category/CategorySlice';
import { getSubCategory } from '../../feature/category/SubCategorySlice';
import ProductModel from '../../components/common/ProductModel';

function AddAuctions() {
    const navigate = useNavigate()
    const [searchParams] = useSearchParams();
    const add = searchParams.get("add") === "true";
    const id = searchParams.get("id");
    const [form] = Form.useForm();
    const [formData, setFormData] = useState(new FormData())
    const { isLoading, actionLoader, auctionById } = useSelector((state) => state.auctions);
    const dispatch = useDispatch()
    const { productDropdown } = useSelector((state) => state.products);
    const { allLot } = useSelector((state) => state.lots);
    const { endDate, auctionImage, lotId, productId, startDate, categoryId, title, _id, subCategoryId, streamURL } = auctionById || {}
    const [catId, setCatId] = useState(null)
    const [selectProduct, setSelectProduct] = useState([])
    const [subCatId, setSubCatId] = useState(null)
    const { subCategoryList } = useSelector((state) => state.subCategories);
    const { categoryList } = useSelector((state) => state.categories);

    useEffect(() => {
        dispatch(getLotList({}));
        dispatch(getSeller({}));
        dispatch(getSeller({}));
        dispatch(getCategory({}));
    }, [])

    useEffect(() => {
        if (!add) {
            dispatch(getAuctionById(id));
        }
    }, [])

    useEffect(() => {
        if (categoryId) {
            dispatch(getSubCategory({ id: categoryId }));
        }
    }, [categoryId, dispatch]);

    useEffect(() => {
        dispatch(getProductDropdown({ catId: catId || categoryId, subCatId }));
    }, [catId, subCatId])



    const onFinish = async (values) => {
        formData.append("title", values.title);
        formData.append("startDate", values.startDate);
        formData.append("endDate", values.endDate);
        formData.append("productId", JSON.stringify(values.productId));
        formData.append("lotId", JSON.stringify(values.lotId) || "");
        formData.append("streamURL", values.streamURL || "");

        if (values.auctionImage && values.auctionImage.length > 0) {
            const fileItem = values.auctionImage[0];

            if (fileItem.originFileObj) {
                formData.append("auctionImage", fileItem.originFileObj);
            }
        }
        const resultAction = await dispatch(addAuction(formData));
        if (addAuction.fulfilled.match(resultAction)) {
            form.resetFields();
            setFormData(new FormData())
            setSelectProduct([])

            navigate('/auction')
        } else {
            console.error("edit category");
            setFormData(new FormData())
        }
    };


    const onFinishEdit = async (values) => {
        formData.append("title", values.title);
        formData.append("startDate", values.startDate ? values.startDate.toISOString() : "");
        formData.append("endDate", values.endDate ? values.endDate.toISOString() : "");
        formData.append("productId", JSON.stringify(values.productId));
        formData.append("lotId", JSON.stringify(values.lotId) || "");
        formData.append("streamURL", values.streamURL || "");
        formData.append("id", _id);

        if (values.auctionImage && values.auctionImage.length > 0) {
            const fileItem = values.auctionImage[0];
            if (fileItem.originFileObj) {
                formData.append("auctionImage", fileItem.originFileObj);
            }
        }
        const resultAction = await dispatch(editAuction(formData));
        if (editAuction.fulfilled.match(resultAction)) {
            form.resetFields();
            setFormData(new FormData())
            setSelectProduct([])

            navigate('/auction')

        } else {
            console.error("edit auction");
            setFormData(new FormData())
        }
    };
    const onFinishFailed = (errorInfo) => {
        console.log('Validation Failed:', errorInfo);
    };

    const handleCancel = () => {
        form.resetFields();
    };

    useEffect(() => {
        setSelectProduct(productId)

        if (!add && auctionById) {
            form.setFieldsValue({
                startDate: startDate ? dayjs(startDate) : null,
                endDate: endDate ? dayjs(endDate) : null,
                auctionImage,
                lotId,
                productId,
                categoryId: categoryList[0]?._id,
                subCategoryId,
                title,
                streamURL: streamURL && streamURL,
            });
        }
    }, [auctionById]);



    return (
        <section>
            <PageBreadcrumb pageTitle={`${add ? "Create Auction" : "Edit Auction"}`} back={true} />
            <Card loading={isLoading}>
                <Form
                    layout="vertical"
                    form={form}
                    name="add-service-form"
                    onFinish={add ? onFinish : onFinishEdit}
                    onFinishFailed={onFinishFailed}
                >
                    <Col className="gutter-row" span={24}>
                        <Form.Item
                            name="title"
                            label="Title"
                            rules={[{ required: true, message: 'Please enter   title' }]}
                        >
                            <Input placeholder='Enter  Title' />
                        </Form.Item>
                    </Col>
                    <Row gutter={{ xs: 8, sm: 16, md: 24, lg: 32 }}>
                        <Col className="gutter-row" span={12}>
                            <Form.Item
                                name="startDate"
                                label="Start Date"
                                rules={[{ required: true, message: 'Please select startDate  ' }]}
                            >
                                <DatePicker showTime={{ use12Hours: true, format: "hh:mm A" }}
                                    format="YYYY-MM-DD hh:mm A"
                                    className='w-[100%]'
                                    disabledDate={(current) =>
                                        current && current < dayjs().startOf("day")
                                    }
                                />

                            </Form.Item>
                        </Col>

                        <Col className="gutter-row" span={12}>
                            <Form.Item
                                name="endDate"
                                label="End Date"
                                rules={[{ required: true, message: 'Please select end Date  ' }]}
                            >
                                <DatePicker showTime={{ use12Hours: true, format: "hh:mm A" }}
                                    format="YYYY-MM-DD hh:mm A"
                                    className='w-[100%]'
                                    disabledDate={(current) =>
                                        current && current < dayjs().startOf("day")
                                    }
                                />
                            </Form.Item>
                        </Col>
                    </Row>
                    <Row gutter={{ xs: 8, sm: 16, md: 24, lg: 32 }}>
                        <Col className="gutter-row" span={12}>
                            <Form.Item
                                name="categoryId"
                                label="Category"
                            // rules={[{ required: true, message: 'Please select Category  ' }]}
                            >
                                <Select allowClear placeholder="Select Category " onChange={(value) => {
                                    dispatch(getSubCategory({ id: value }));

                                    form.setFieldValue("subCategoryId", undefined);
                                }} >
                                    {categoryList.map((item) => (
                                        <Select.Option key={item._id} value={item._id}>
                                            {item.categoryName}
                                        </Select.Option>
                                    ))}
                                </Select>
                            </Form.Item>
                        </Col>

                        <Col className="gutter-row" span={12}>
                            <Form.Item
                                name="subCategoryId"
                                label="Sub Category"
                            // rules={[{ required: true, message: 'Please select sub category  ' }]}
                            >
                                <Select allowClear placeholder="Select Sub Category" onChange={(value) => setSubCatId(value)} >
                                    {subCategoryList.map((item) => (
                                        <Select.Option key={item._id} value={item._id}>
                                            {item.subCategoryName}
                                        </Select.Option>
                                    ))}
                                </Select>
                            </Form.Item>
                        </Col>
                    </Row>
                    <Row gutter={{ xs: 8, sm: 16, md: 24, lg: 32 }}>
                        <Col className="gutter-row" span={12}>
                            <Form.Item
                                name="productId"
                                label="Product"
                                rules={[{ required: true, message: 'Please select product  ' }]}
                            >
                                <Select mode='multiple' placeholder="Select Product " onChange={(value) => setSelectProduct(value)} >
                                    {productDropdown.map((item) => (
                                        <Select.Option key={item._id} value={item._id}>
                                            <p className={item.isUsed ? "bg-gray-200 px-2" : ""}> {item.productName}</p>
                                        </Select.Option>
                                    ))}
                                </Select>
                            </Form.Item>
                            {selectProduct?.length > 0 && selectProduct?.map((item) => <ProductModel id={item} />)}
                        </Col>
                        <Col className="gutter-row" span={12}>
                            <Form.Item
                                name="lotId"
                                label="Lot"
                            >
                                <Select mode='multiple' placeholder="Select Lot "  >
                                    {allLot?.map((item) => (
                                        <Select.Option key={item._id} value={item._id}>
                                            <p className={item.isUsed ? "bg-gray-200 px-2" : ""}>{item.lotName}</p>
                                        </Select.Option>
                                    ))}
                                </Select>
                            </Form.Item>
                        </Col>

                    </Row>

                    <Col className="gutter-row" span={24}>
                        <Form.Item
                            name="streamURL"
                            label="URl"
                            rules={[{ required: true, message: 'Please enter url ' }]}
                        >
                            <Input placeholder='Auction Live Url' />
                        </Form.Item>
                    </Col>
                    <Col className="gutter-row" span={24}>
                        <Form.Item
                            name="auctionImage"
                            label="Upload Image  "
                            rules={[{ required: true, message: 'Please enter Image ' }]}
                        >
                            {add ? <ImageUpload mode="add" onChange={(files) => console.log("Added:", files)} type="single" /> :
                                <ImageUpload mode="edit" value={auctionImage} onChange={(files) => console.log("Added:", files)} type="single" />}
                        </Form.Item>
                    </Col>

                    <Divider />
                    <Form.Item  >
                        <Row gutter={{ lg: 16 }}>
                            <Col span={12}>
                                <Button block type="primary" loading={actionLoader} htmlType="submit">
                                    Submit
                                </Button>
                            </Col>
                            <Col span={12}>
                                <Button block danger htmlType="button" onClick={handleCancel}>
                                    Reset
                                </Button>
                            </Col>
                        </Row>
                    </Form.Item>
                </Form >
            </Card>
        </section>
    );
}

export default AddAuctions