import React, { useEffect, useState } from 'react';
import { Form, Button, Select, Divider } from 'antd';
import { useDispatch, useSelector } from 'react-redux';
import { getCategory } from '../../feature/category/CategorySlice';
import Drawers from '../../components/ui/drawers/Drawers';
import { getProductDropdown } from '../../feature/product/ProductSlice';
import { addBuyProduct, editBuyProduct, getBuyProduct } from '../../feature/buyProduct/BuyProductSlice';
import { getSubCategory } from '../../feature/category/SubCategorySlice';
import ProductModel from '../../components/common/ProductModel';


function AddBuyProduct({ add, editData }) {
    const [form] = Form.useForm();
    const { productDropdown, } = useSelector((state) => state.products);
    const { actionLoader, } = useSelector((state) => state.buyProducts);
    const [open, setOpen] = useState(false);
    const dispatch = useDispatch()
    const [catId, setCatId] = useState(null)
    const [selectProduct, setSelectProduct] = useState([])
    const [subCatId, setSubCatId] = useState(null)
    const { subCategoryList } = useSelector((state) => state.subCategories);
    const { categoryList } = useSelector((state) => state.categories);

    useEffect(() => {
        dispatch(getCategory({}));
    }, [])

    useEffect(() => {
        if (catId) {
            dispatch(getSubCategory(catId));
        }
    }, [catId])

    useEffect(() => {
        dispatch(getProductDropdown({ catId: catId, subCatId }));
    }, [catId, subCatId])

    console.log("selectProduct", selectProduct)
    const onFinish = async (values) => {
        const resultAction = await dispatch(addBuyProduct(values));
        if (addBuyProduct.fulfilled.match(resultAction)) {
            setOpen(false);
            await dispatch(getBuyProduct({}));
            form.resetFields();
            setSelectProduct([])
        } else {
            console.error("buy product");
        }
    };


    const onFinishEdit = async (values) => {
        const resultAction = await dispatch(editBuyProduct(values));
        if (editBuyProduct.fulfilled.match(resultAction)) {
            await dispatch(getBuyProduct({}));
            form.resetFields();
            setSelectProduct([])
            setOpen(false);
        } else {
            console.error("edit buy now");
        }
    };
    const onFinishFailed = (errorInfo) => {
        console.log('Validation Failed:', errorInfo);
    };

    useEffect(() => {
        if (!add) {
            setSelectProduct(editData)
            form.setFieldsValue({
                productIds: editData,
                categoryId: categoryList[0]?._id,
            })
        }
    }, [add, open])

    const AddServiceForm = (
        <Form
            layout="vertical"
            form={form}
            name="add-service-form"
            onFinish={add ? onFinish : onFinishEdit}
            onFinishFailed={onFinishFailed}

        >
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

            <Form.Item
                name="productIds"
                label="Product"
                rules={[{ required: true, message: 'Please select product' }]}
            >
                <Select mode='multiple' placeholder="Select Product " onChange={(value) => setSelectProduct(value)}>
                    {productDropdown.map((item) => (
                        <Select.Option key={item._id} value={item._id}>
                            <p className={item.isUsed ? "bg-gray-200 px-2" : ""}>{item.productName}</p>
                        </Select.Option>
                    ))}
                </Select>
            </Form.Item>

            {selectProduct?.length > 0 && selectProduct?.map((id) => <ProductModel id={id} />)}
           
            <Divider />

            <Form.Item  >
                <div className='text-end'>
                    <Button block loading={actionLoader} type="primary" htmlType="submit">
                        Submit
                    </Button>
                </div>
            </Form.Item>
        </Form >
    );

    const AddProps = {
        open,
        setOpen,
        content: AddServiceForm,
        sizes: null,
        ...(add
            ? {
                title: "Create Buy Now",
                action: "Add",
            }
            : {
                title: "Add Buy Now",
                action: "Add",
                // btnType: "link",
            }),
    };

    return (
        <section>
            <Drawers {...AddProps} />
        </section>
    );
}



export default AddBuyProduct