import React, { useEffect, useState } from 'react';
import { Form, Input, Button, Col, Row, Select, Card, Divider } from 'antd';
import { useDispatch, useSelector } from 'react-redux';

import PageBreadcrumb from '../../components/common/PageBreadCrumb';
import { CKEditor } from '@ckeditor/ckeditor5-react';
import ClassicEditor from '@ckeditor/ckeditor5-build-classic';
import { useNavigate, useSearchParams } from 'react-router';

import { addProductInfo, editProductInfo, getProductInfo } from '../../feature/cms/ProductInfoSlice';

function AddProductInfo() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams();
  const add = searchParams.get("add") === "true";
  const [form] = Form.useForm();
  const dispatch = useDispatch()
  const [transports, setTransports] = useState("")
  const [purchases, setPurchases] = useState("")
  const [contacts, setContacts] = useState("")
  const { productInfo, actionLoader } = useSelector((state) => state.productInfos)
  const { transportCost, purchaseInfo, contactInfo ,_id} = productInfo || {}



  const onFinish = async () => {
    const body = {
      transportCost: transports,
      contactInfo: contacts,
      purchaseInfo: purchases

    }
    const resultAction = await dispatch(addProductInfo(body));
    if (addProductInfo.fulfilled.match(resultAction)) {
      await dispatch(getProductInfo({}));
      navigate('/product-info')
      form.resetFields();
    } else {
      console.error("add about");
    }
  };


  const onFinishEdit = async (values) => {
    const body = {
      transportCost: transports,
      contactInfo: contacts,
      purchaseInfo: purchases,
      id: _id

    }

    const resultAction = await dispatch(editProductInfo(body));
    if (editProductInfo.fulfilled.match(resultAction)) {
      await dispatch(getProductInfo());
      form.resetFields();
      navigate('/product-info')

    } else {
      console.error("edit about");
    }
  };

  const onFinishFailed = (errorInfo) => {
    console.log('Validation Failed:', errorInfo);
  };

  const handleCancel = () => {
    form.resetFields();
    navigate('/product-info')

  };

  useEffect(() => {
    setTransports(transportCost)
    setPurchases(purchaseInfo)
    setContacts(contactInfo)
    form.setFieldsValue({
      transportCost,
      purchaseInfo,
      contactInfo
    })

  }, [productInfo])

  return (
    <section>
      <PageBreadcrumb pageTitle={`${add ? "Create Info" : "Edit Info"}`} back={true} />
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
              name="transportCost"
              label="Transport Cost"
              rules={[{ required: true, message: 'Please enter transport cost ' }]}
            >

              <CKEditor
                className="text_editor"
                editor={ClassicEditor}
                data={transports || transportCost}
                onChange={(event, editor) => {
                  const data = editor.getData();
                  setTransports(data)
                }}
                config={{
                  placeholder: "Write here..."
                }}

              />


            </Form.Item>
          </Col>

          <Col className="gutter-row" span={24}>
            <Form.Item
              name="purchaseInfo"
              label="Purchase Info"
              rules={[{ required: true, message: 'Please enter purchase info ' }]}
            >

              <CKEditor
                className="text_editor"
                editor={ClassicEditor}
                data={purchases || purchaseInfo}
                onChange={(event, editor) => {
                  const data = editor.getData();
                  setPurchases(data)
                }}
                config={{
                  placeholder: "Write here..."
                }}

              />


            </Form.Item>
          </Col>
          <Col className="gutter-row" span={24}>
            <Form.Item
              name="contactInfo"
              label="Contact Info"
              rules={[{ required: true, message: 'Please enter contact info ' }]}
            >

              <CKEditor
                className="text_editor"
                editor={ClassicEditor}
                data={contacts || contactInfo}
                onChange={(event, editor) => {
                  const data = editor.getData();
                  setContacts(data)
                }}
                config={{
                  placeholder: "Write here..."
                }}

              />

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
                  Cancel
                </Button>
              </Col>
            </Row>
          </Form.Item>
        </Form >
      </Card>
    </section>
  );
}

export default AddProductInfo