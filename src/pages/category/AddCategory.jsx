import React, { useEffect, useState } from 'react';
import { Form, Input, Button, Space, Upload, Col, Row, Select } from 'antd';
import { useDispatch, useSelector } from 'react-redux';
import { addCategory, editCategory, getCategory } from '../../feature/category/CategorySlice';
import ImageUpload from '../../utils/ImageUpload';
import Drawers from '../../components/ui/drawers/Drawers';
import { SendHorizontal, X } from 'lucide-react';


function AddCategory({ add, editData }) {
    const { categoryLogo, categoryName, _id } = editData || {}
    const [form] = Form.useForm();
    const [formData, setFormData] = useState(new FormData())
    const { actionLoader, } = useSelector((state) => state.categories);
    const [open, setOpen] = useState(false);
    const dispatch = useDispatch()

    const onFinish = async (values) => {
        if (values.categoryLogo && values.categoryLogo.length > 0) {
            const fileItem = values.categoryLogo[0];

            if (fileItem.originFileObj) {
                formData.append("categoryLogo", fileItem.originFileObj);
            }
        }
        formData.append("categoryName", values.categoryName)
        const resultAction = await dispatch(addCategory(formData));
        if (addCategory.fulfilled.match(resultAction)) {
            setOpen(false);
            await dispatch(getCategory({}));
            form.resetFields();
            setFormData(new FormData())
        } else {
            console.error("edit category");
            setFormData(new FormData())
        }
    };


    const onFinishEdit = async (values) => {
        if (values.categoryLogo && values.categoryLogo.length > 0) {
            const fileItem = values.categoryLogo[0];

            if (fileItem.originFileObj) {
                formData.append("categoryLogo", fileItem.originFileObj);
            }
        }
        formData.append("categoryName", values.categoryName)
        formData.append("id", _id)

        const resultAction = await dispatch(editCategory(formData));
        if (editCategory.fulfilled.match(resultAction)) {
            await dispatch(getCategory());
            form.resetFields();
            setOpen(false);
            setFormData(new FormData())
        } else {
            console.error("edit category");
            setFormData(new FormData())
        }
    };

    const onFinishFailed = (errorInfo) => {
        console.log('Validation Failed:', errorInfo);
    };

     useEffect(() => {
        if (!add) {
            form.setFieldsValue({
                categoryName,
                categoryLogo
            })
        }
    }, [add])

    const AddServiceForm = (
        <Form
            layout="vertical"
            form={form}
            name="add-service-form"
            onFinish={add ? onFinish : onFinishEdit}
            onFinishFailed={onFinishFailed}

        >
            <Form.Item
                name="categoryName"
                label="Category Name"
                rules={[{ required: true, message: 'Please enter index ' }]}
            >
                <Input placeholder="Enter Category" size='large' />
            </Form.Item>
            <Form.Item
                name="categoryLogo"
                label="Choose Image"
                rules={[{ required: true, message: 'Please choose image ' }]}
            >
                {add ? <ImageUpload mode="add" onChange={(files) => console.log(files)} type="single" /> :
                    <ImageUpload mode="edit" value={categoryLogo} onChange={(files) => console.log(files)} type="single" />}
            </Form.Item>

            <Form.Item  >
                <div className='text-end'>
                        <Button  loading={actionLoader}  block type="primary" htmlType="submit">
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
                title: "Create Category",
                action: "Add",
            }
            : {
                title: "Edit Category",
                action: "edit",
                btnType: "link",
            }),
    };



    return (
        <section>
            <Drawers {...AddProps} />
        </section>
    );
}



export default AddCategory