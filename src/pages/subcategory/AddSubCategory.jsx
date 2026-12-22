import React, { useEffect, useState } from 'react';
import { Form, Input, Button,  Select } from 'antd';
import { useDispatch, useSelector } from 'react-redux';
import ImageUpload from '../../utils/ImageUpload';
import Drawers from '../../components/ui/drawers/Drawers';
import { addSubCategory, editSubCategory, getSubCategory } from '../../feature/category/SubCategorySlice';
import { useParams } from 'react-router';


function AddSubCategory({ add, editData }) {
    const {id}=useParams()
    const { subCategoryLogo, subCategoryName, _id,categoryId } = editData || {}
    const [form] = Form.useForm();
    const [formData, setFormData] = useState(new FormData())
    const { actionLoader, } = useSelector((state) => state.subCategories);
    const [open, setOpen] = useState(false);
    const dispatch = useDispatch()

    const onFinish = async (values) => {
        if (values.subCategoryLogo && values.subCategoryLogo.length > 0) {
            const fileItem = values.subCategoryLogo[0];

            if (fileItem.originFileObj) {
                formData.append("subCategoryLogo", fileItem.originFileObj);
            }
        }
        formData.append("categoryId", id)
        formData.append("subCategoryName", values.subCategoryName)
        const resultAction = await dispatch(addSubCategory(formData));
        if (addSubCategory.fulfilled.match(resultAction)) {
            setOpen(false);
            await dispatch(getSubCategory({id}));
            form.resetFields();
            setFormData(new FormData())
        } else {
            console.error("edit sub category");
            setFormData(new FormData())
        }
    };


    const onFinishEdit = async (values) => {
        if (values.subCategoryLogo && values.subCategoryLogo.length > 0) {
            const fileItem = values.subCategoryLogo[0];

            if (fileItem.originFileObj) {
                formData.append("subCategoryLogo", fileItem.originFileObj);
            }
        }
        formData.append("subCategoryName", values.subCategoryName)
        formData.append("id", _id)

        const resultAction = await dispatch(editSubCategory(formData));
        if (editSubCategory.fulfilled.match(resultAction)) {
            await dispatch(getSubCategory({id}));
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
                subCategoryLogo,
                subCategoryName,
                categoryId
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
                name="subCategoryName"
                label="Sub Category Name"
                rules={[{ required: true, message: 'Please enter sub category ' }]}
            >
                <Input placeholder="Enter Sub Category" size='large' />
            </Form.Item>
            <Form.Item
                name="subCategoryLogo"
                label="Choose Image"
                rules={[{ required: true, message: 'Please choose image ' }]}
            >
                {add ? <ImageUpload mode="add" onChange={(files) => setUploader(files[0])} type="single" /> :
                    <ImageUpload mode="edit" value={subCategoryLogo} onChange={(files) => setUploader(files[0])} type="single" />}
            </Form.Item>

            <Form.Item  >
                <div className='text-end'>
                    <Button loading={actionLoader} block type="primary" htmlType="submit">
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
                title: "Create Sub Category",
                action: "Add",
            }
            : {
                title: "Edit Sub Category",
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



export default AddSubCategory