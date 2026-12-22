import React, { useEffect, useState } from 'react';
import { Form, Input, Button, Col, Row, Select, Card, Divider } from 'antd';
import { useDispatch, useSelector } from 'react-redux';
import { getCategory } from '../../feature/category/CategorySlice';
import ImageUpload from '../../utils/ImageUpload';
import PageBreadcrumb from '../../components/common/PageBreadCrumb';
import { CKEditor } from '@ckeditor/ckeditor5-react';
import ClassicEditor from '@ckeditor/ckeditor5-build-classic';
import { useNavigate, useSearchParams } from 'react-router';
import { getSeller } from '../../feature/seller/SellerSlice';
import { getProductDropdown } from '../../feature/product/ProductSlice';
import { addLot, editLot, getLotById, getLots } from '../../feature/lots/LotSlice';
import ProductModel from '../../components/common/ProductModel';
import { getSubCategory } from '../../feature/category/SubCategorySlice';

function AddLot() {
    const navigate = useNavigate()
    const [searchParams] = useSearchParams();
    const add = searchParams.get("add") === "true";
    const id = searchParams.get("id");
    const [form] = Form.useForm();
    const [formData, setFormData] = useState(new FormData())
    const { actionLoader, lotById } = useSelector((state) => state.lots);
    const dispatch = useDispatch()
    const [descriptions, setDescriptions] = useState(null)
    const { productDropdown } = useSelector((state) => state.products);
    const [catId, setCatId] = useState(null)
    const [selectProduct, setSelectProduct] = useState([])
    const [subCatId, setSubCatId] = useState(null)
    const { subCategoryList } = useSelector((state) => state.subCategories);
    const { categoryList } = useSelector((state) => state.categories);

    const { _id,
        lotName,
        lotDescription,
        lotImage,
        productIds,
        estimatePrice,
        reservePrice,
        stepBid } = lotById || {}

    useEffect(() => {
        dispatch(getProductDropdown({}));
        dispatch(getSeller({}));
        dispatch(getCategory({}));
    }, [])
    useEffect(() => {
        if (catId) {
            dispatch(getSubCategory({ id: catId }));
        }
    }, [catId])

    useEffect(() => {
        dispatch(getProductDropdown({ catId: catId, subCatId }));
    }, [catId, subCatId])

    useEffect(() => {
        if (!add) {
            dispatch(getLotById(id))
        }
    }, [])

    const onFinish = async (values) => {
        formData.append("lotName", values.lotName);
        formData.append("productIds", JSON.stringify(values.productIds));
        formData.append("reservePrice", values.reservePrice);
        formData.append("estimatePrice", values.estimatePrice);
        formData.append("stepBid", values.stepBid);
        formData.append("lotDescription", descriptions);

        if (values.lotImage && values.lotImage.length > 0) {
            const fileItem = values.lotImage[0];
            if (fileItem.originFileObj) {
                formData.append("lotImage", fileItem.originFileObj);
            }
        }

        const resultAction = await dispatch(addLot(formData));
        if (addLot.fulfilled.match(resultAction)) {
            await dispatch(getLots({}));
            form.resetFields();
            setSelectProduct([])
            setFormData(new FormData())
            setDescriptions(null)

            navigate('/lot')
        } else {
            console.error("add lot");
            setFormData(new FormData())
        }
    };


    const onFinishEdit = async (values) => {
        formData.append("lotName", values.lotName);
        formData.append("productIds", JSON.stringify(values.productIds));
        formData.append("reservePrice", values.reservePrice);
        formData.append("estimatePrice", values.estimatePrice);
        formData.append("stepBid", values.stepBid);
        formData.append("lotDescription", descriptions);
        formData.append("id", _id);

        if (values.lotImage && values.lotImage.length > 0) {
            const fileItem = values.lotImage[0];
            if (fileItem.originFileObj) {
                formData.append("lotImage", fileItem.originFileObj);
            }
        }

        const resultAction = await dispatch(editLot(formData));
        if (editLot.fulfilled.match(resultAction)) {
            await dispatch(getLots());
            form.resetFields();
            setSelectProduct([])
            setFormData(new FormData())
            setDescriptions(null)

            navigate('/lot')
        } else {
            console.error("edit lot");
            setFormData(new FormData())
        }
    };
    const onFinishFailed = (errorInfo) => {
        console.log('Validation Failed:', errorInfo);
    };

    const handleCancel = () => {
        form.resetFields();
        navigate("/lot")
    };

    useEffect(() => {
        setSelectProduct(productIds)
        setDescriptions(lotDescription)
        if (!add) {
            form.setFieldsValue({
                lotName,
                lotDescription,
                lotImage,
                productIds,
                estimatePrice,
                reservePrice,
                stepBid
            })
        }
    }, [lotById])

    return (
        <section>
            <PageBreadcrumb pageTitle={`${add ? "Create Lot" : "Edit Lot"}`} back={true} />
            <Card>
                <Form
                    layout="vertical"
                    form={form}
                    name="add-service-form"
                    onFinish={add ? onFinish : onFinishEdit}
                    onFinishFailed={onFinishFailed}
                >
                    <Col className="gutter-row" span={24}>
                        <Form.Item
                            name="lotName"
                            label="Lot Name"
                            rules={[{ required: true, message: 'Please enter  lot name ' }]}
                        >
                            <Input placeholder='Enter Lot Name' />
                        </Form.Item>
                    </Col>
                    <Row gutter={{ xs: 8, sm: 16, md: 24, lg: 32 }}>
                        <Col className="gutter-row" span={12}>

                            <Form.Item
                                name="categoryId"
                                label="Category"
                            // rules={[{ required: true, message: 'Please select Category  ' }]}
                            >
                                <Select allowClear placeholder="Select Category " onChange={(value) => setCatId(value)} >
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
                                name="productIds"
                                label="Product"
                                rules={[{ required: true, message: 'Please select product  ' }]}
                            >
                                <Select mode='multiple' placeholder="Select Product " onChange={(value) => setSelectProduct(value)}>
                                    {productDropdown.map((item) => (
                                        <Select.Option key={item._id} value={item._id}>
                                            <p className={item.isUsed ? "bg-gray-200 px-2" : ""}>{item.productName}</p>
                                        </Select.Option>
                                    ))}
                                </Select>
                            </Form.Item>
                            {selectProduct?.length > 0 && selectProduct?.map((item) => <ProductModel id={item} />)}

                        </Col>

                        <Col className="gutter-row" span={12}>
                            <Form.Item
                                name="reservePrice"
                                label="Reserve Price"
                                rules={[{ required: true, message: 'Please select reservePrice  ' }]}
                            >
                                <Input placeholder='Enter Reserve Price' />
                            </Form.Item>
                        </Col>
                    </Row>
                    <Row gutter={{ xs: 8, sm: 16, md: 24, lg: 32 }}>
                        <Col className="gutter-row" span={12}>
                            <Form.Item
                                name="estimatePrice"
                                label="Estimate Price"
                                rules={[{ required: true, message: 'Please select estimate price' }]}
                            >
                                <Input placeholder='Enter Estimate Price' />
                            </Form.Item>
                        </Col>

                        <Col className="gutter-row" span={12}>
                            <Form.Item
                                name="stepBid"
                                label="Next Bid Price"
                                rules={[{ required: true, message: 'Please enter next bid price' }]}
                            >
                                <Input placeholder='Enter Next Bid Price' />

                            </Form.Item>
                        </Col>
                    </Row>
                    <Col className="gutter-row" span={24}>
                        <Form.Item
                            name="lotDescription"
                            label="Description"
                            rules={[{ required: true, message: 'Please enter description ' }]}
                        >
                            <CKEditor
                                className="text_editor"
                                editor={ClassicEditor}
                                data={descriptions}
                                onChange={(event, editor) => {
                                    const data = editor.getData();
                                    setDescriptions(data)
                                }}
                                config={{
                                    placeholder: "Write here..."
                                }}

                            />
                        </Form.Item>
                    </Col>
                    <Col className="gutter-row" span={24}>
                        <Form.Item
                            name="lotImage"
                            label="Upload Image  "
                            rules={[{ required: true, message: 'Please enter Image ' }]}
                        >
                            {add ? <ImageUpload mode="add" onChange={(files) => console.log("Added:", files)} type="single" /> :
                                <ImageUpload mode="edit" value={lotImage} onChange={(files) => console.log("Added:", files)} type="single" />}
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

export default AddLot