import React, { useEffect, useState } from 'react';
import { Form, Input, Button, Col, Row, Select, Card, Divider } from 'antd';
import { useDispatch, useSelector } from 'react-redux';
import PageBreadcrumb from '../../components/common/PageBreadCrumb';
import { CKEditor } from '@ckeditor/ckeditor5-react';
import ClassicEditor from '@ckeditor/ckeditor5-build-classic';
import { useNavigate, useSearchParams } from 'react-router';
import { addTerms, editTerms, getTerms } from '../../feature/cms/TermSlice';
import { addPrivacy, editPrivacy } from '../../feature/cms/PrivacySlice';

function AddPrivacyPolicy() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams();
  const add = searchParams.get("add") === "true";
  const [form] = Form.useForm();
  const { actionLoader, privacyList } = useSelector((state) => state.privacies);
  const dispatch = useDispatch()
  const [descriptions, setDescriptions] = useState("")


  const {
    _id, description

  } = privacyList || {}

  const onFinish = async (values) => {

    const body = {
      description: descriptions,
    }
    const resultAction = await dispatch(addPrivacy(body));
    if (addPrivacy.fulfilled.match(resultAction)) {
      navigate('/policy')
      form.resetFields();
    } else {
      console.error("add about");
    }
  };


  const onFinishEdit = async (values) => {
    const body = {
      description: descriptions,
      id:_id

    }

    const resultAction = await dispatch(editPrivacy(body));
    if (editPrivacy.fulfilled.match(resultAction)) {
      form.resetFields();
      navigate('/policy')
    } else {
      console.error("edit about");
    }
  };

  const onFinishFailed = (errorInfo) => {
    console.log('Validation Failed:', errorInfo);
  };

  const handleCancel = () => {
    form.resetFields();
    navigate('/policy')

  };

  useEffect(() => {
    setDescriptions(description)
    if (!add) {
      form.setFieldsValue({
        description
      })
    }
  }, [privacyList])

  return (
    <section>
      <PageBreadcrumb pageTitle={`${add ? "Create Privacy Policy" : "Edit Privacy Policy"}`} back={true} />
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
              name="description"
              label="Description"
              rules={[{ required: true, message: 'Please enter description ' }]}
            >

              <CKEditor
                className="text_editor"
                editor={ClassicEditor}
                data={descriptions || ""}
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


export default AddPrivacyPolicy