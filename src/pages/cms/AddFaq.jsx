import React, { useEffect, useState } from 'react';
import { Form, Input, Button, Space, Upload, Col, Row, Select } from 'antd';
import { useDispatch, useSelector } from 'react-redux';
import { addCategory, editCategory, getCategory } from '../../feature/category/CategorySlice';
import Drawers from '../../components/ui/drawers/Drawers';
import { SendHorizontal, X } from 'lucide-react';
import { addFaq, editFaq, getFaqs } from '../../feature/cms/FaqSlice';


function AddFaq({ add, editData }) {
    const { question, answer, _id } = editData || {}
    const [form] = Form.useForm();
    const { actionLoader, } = useSelector((state) => state.faqs);
    const [open, setOpen] = useState(false);
    const dispatch = useDispatch()

    const onFinish = async (values) => {

        const resultAction = await dispatch(addFaq(values));
        if (addFaq.fulfilled.match(resultAction)) {
            setOpen(false);
            await dispatch(getFaqs({}));
        } else {
            console.error("add faq");
        }
    };


    const onFinishEdit = async (values) => {
        const resultAction = await dispatch(editFaq({...values,id:_id}));
        if (editFaq.fulfilled.match(resultAction)) {
            await dispatch(getFaqs());
            form.resetFields();
            setOpen(false);
        } else {
            console.error("edit faq");
        }
    };
    const onFinishFailed = (errorInfo) => {
        console.log('Validation Failed:', errorInfo);
    };

    
    useEffect(() => {
        if (!add) {
            form.setFieldsValue({
                answer,
                question
            })
        }
    }, [add,open])

    const AddServiceForm = (
        <Form
            layout="vertical"
            form={form}
            name="add-service-form"
            onFinish={add ? onFinish : onFinishEdit}
            onFinishFailed={onFinishFailed}

        >
            <Form.Item
                name="question"
                label="Question"
                rules={[{ required: true, message: 'Please enter question ' }]}
            >
                <Input placeholder="Enter Question" size='large' />
            </Form.Item>

            <Form.Item
                name="answer"
                label="Answer"
                rules={[{ required: true, message: 'Please enter answer ' }]}
            >
                <Input.TextArea placeholder="Write here..." size='large' />
            </Form.Item>
            <Form.Item  >
                <Button block loading={actionLoader}  type="primary" htmlType="submit">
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
                title: "Create FAQ",
                action: "Add",
            }
            : {
                title: "Edit FAQ",
                action: "edit",
                btnType: "link",
                icons:true
            }),
    };



    return (
        <section>
            <Drawers {...AddProps} />
        </section>
    );
}




export default AddFaq