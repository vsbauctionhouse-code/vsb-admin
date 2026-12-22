import React, { useEffect, useState } from 'react';
import { Form, Input, Button, Space, Upload, Col, Row, Select } from 'antd';
import { useDispatch, useSelector } from 'react-redux';
import { addCategory, editCategory, getCategory } from '../../feature/category/CategorySlice';
import ImageUpload from '../../utils/ImageUpload';
import Drawers from '../../components/ui/drawers/Drawers';
import { CheckCheck, SendHorizontal, X } from 'lucide-react';
import { addSeller, editSeller, getSeller } from '../../feature/seller/SellerSlice';


function AddSeller({ add, editData }) {
    const { sellerPhoto, sellerEmail, sellerMobile, sellerName, _id } = editData || {}
    const [form] = Form.useForm();
    const [formData, setFormData] = useState(new FormData())
    const { actionLoader, } = useSelector((state) => state.sellers);
    const [open, setOpen] = useState(false);
    const dispatch = useDispatch()
    console.log("editData----", editData)

    const onFinish = async (values) => {
        if (values.sellerPhoto && values.sellerPhoto.length > 0) {
            const fileItem = values.sellerPhoto[0];

            if (fileItem.originFileObj) {
                formData.append("sellerPhoto", fileItem.originFileObj);
            }
        }
        formData.append("sellerName", values.sellerName)
        formData.append("sellerMobile", values.sellerMobile)
        formData.append("sellerEmail", values.sellerEmail)
        const resultAction = await dispatch(addSeller(formData));
        if (addSeller.fulfilled.match(resultAction)) {
            setOpen(false);
            await dispatch(getSeller({}));
            form.resetFields();
            setFormData(new FormData())
        } else {
            console.error("add seller");
            setFormData(new FormData())
        }
    };


    const onFinishEdit = async (values) => {
        if (values.sellerPhoto && values.sellerPhoto.length > 0) {
            const fileItem = values.sellerPhoto[0];

            if (fileItem.originFileObj) {
                formData.append("sellerPhoto", fileItem.originFileObj);
            }
        }
        formData.append("sellerName", values.sellerName)
        formData.append("sellerMobile", values.sellerMobile)
        formData.append("sellerEmail", values.sellerEmail)
        formData.append("id", _id)

        const resultAction = await dispatch(editSeller(formData));
        if (editSeller.fulfilled.match(resultAction)) {
            await dispatch(getSeller());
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
                sellerPhoto, sellerEmail, sellerMobile, sellerName,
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
                name="sellerName"
                label=" Name"
                rules={[{ required: true, message: 'Please enter index ' }]}
            >
                <Input placeholder="Enter Name" size='large' />
            </Form.Item>
            <Form.Item
                name="sellerMobile"
                label="Mobile"
                rules={[{ required: true, message: 'Please enter seller mobile ' },
                { pattern: /^\d+$/, message: 'Please enter valid mobile number' }
                ]}
            >
                <Input maxLength={10} placeholder="Enter Mobile" size='large' />
            </Form.Item>
            <Form.Item
                name="sellerEmail"
                label="Email"

                rules={[{ required: true, message: 'Please enter seller email ' }]}
            >
                <Input type={'email'} placeholder="Enter Email" size='large' />
            </Form.Item>
            <Form.Item
                name="sellerPhoto"
                label="Choose Image"
                rules={[{ required: true, message: 'Please choose image ' }]}
            >
                {add ? <ImageUpload mode="add" onChange={(files) => setUploader(files[0])} type="single" /> :
                    <ImageUpload mode="edit" value={sellerPhoto} onChange={(files) => setUploader(files[0])} type="single" />}
            </Form.Item>

            <Form.Item  >
                <Button block loading={actionLoader} icon={<CheckCheck size={16} />} type="primary"
                    htmlType="submit">
                    Submit
                </Button>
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
                title: "Create Seller",
                action: "Add",
            }
            : {
                title: "Edit Seller",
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

export default AddSeller