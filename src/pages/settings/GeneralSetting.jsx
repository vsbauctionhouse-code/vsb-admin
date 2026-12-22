import { useDispatch } from 'react-redux';
import { Button, Card, Form, Input } from 'antd'
import React, { useEffect } from 'react'
import { useSelector } from 'react-redux';
import { addSetting, editSetting, getSetting } from '../../feature/setting/SettingSlice';

function GeneralSetting() {
    const dispatch = useDispatch()
    const { settingData ,isLoading,actionLoader} = useSelector((state) => state.settings)
    const { depositAmount, tax,_id } = settingData || {}
    const [form] = Form.useForm();

    useEffect(() => {
        dispatch(getSetting({}))
    }, [])

    useEffect(() => {
        form.setFieldsValue({
            depositAmount,
            tax,
        })
    }, [settingData])


    const onFinish = async (values) => {
            const resultAction = await dispatch(addSetting(values));
            if (addSetting.fulfilled.match(resultAction)) {
                await dispatch(getSetting({}));
            } else {
                console.error("add setting");
            }
        };
    
        const onFinishEdit = async (values) => {
        const resultAction = await dispatch(editSetting({...values,id:_id}));
            if (editSetting.fulfilled.match(resultAction)) {
                await dispatch(getSetting());
            } else {
                console.error("edit setting");
            }
        };

    return (
        <div className='flex justify-center '>
            <Card loading={isLoading} title="General Settings" style={{ width: 500 }} >
                <Form
                    form={form}
                    layout='vertical'
                    onFinish={settingData? onFinishEdit : onFinish}
                >
                    <Form.Item
                        label="Deposit Amount"
                        name="depositAmount"
                        rules={[
                            { required: true, message: "Please Enter Amnout" },

                        ]}
                    >
                        <Input placeholder='Deposit Amount' />
                    </Form.Item>
                    <Form.Item
                        label="Tax"
                        name="tax"
                        rules={[
                            {required:true,message:"Please Enter Tax"},

                        ]}
                    >
                        <Input placeholder='Tax ' />
                    </Form.Item>
                    <Form.Item>
                        <Button type='primary' loading={actionLoader} shape='round' htmlType='submit' block>Submit</Button>
                    </Form.Item>
                </Form>
            </Card>
        </div>
    )
}

export default GeneralSetting