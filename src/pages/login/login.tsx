import React from 'react';
import { Button, Card, Checkbox, Flex, Form, Input, Layout, Space, type FormProps } from 'antd';
import { LockFilled, LockOutlined, UserOutlined } from '@ant-design/icons';

type FieldType = {
  username?: string;
  password?: string;
  remember?: string;
};

const onFinish: FormProps<FieldType>['onFinish'] = (values) => {
  console.log('Success:', values);
};

const onFinishFailed: FormProps<FieldType>['onFinishFailed'] = (errorInfo) => {
  console.log('Failed:', errorInfo);
};

export default function LoginPage() {
  return (
    <Layout style={{ height: '100vh', display: 'grid', placeItems: 'center' }}>
      <Space vertical size={16}>
        <Card
          title={
            <Space style={{ width: '100%', justifyContent: 'center', fontSize: 16 }}>
              <LockFilled />
              Sign in
            </Space>
          }
          style={{ width: 300 }}
          variant="borderless"
        >
          <Form
            name="basic"
            initialValues={{ remember: true }}
            autoComplete="off"
            onFinish={onFinish}
            onFinishFailed={onFinishFailed}
          >
            <Form.Item<FieldType>
              name="username"
              rules={[
                { required: true, message: 'Please input your username' },
                { type: 'email', message: 'Email is not valid' },
              ]}
            >
              <Input prefix={<UserOutlined />} placeholder="Username" />
            </Form.Item>

            <Form.Item<FieldType>
              name="password"
              rules={[{ required: true, message: 'Please input your password' }]}
            >
              <Input.Password prefix={<LockOutlined />} placeholder="Password" />
            </Form.Item>

            <Flex justify="space-between" align="baseline">
              <Form.Item<FieldType> name="remember" valuePropName="checked" label={null}>
                <Checkbox>Remember me</Checkbox>
              </Form.Item>
              <a href="" id="login-form-forgot">
                Forgot password
              </a>
            </Flex>

            <Form.Item label={null}>
              <Button type="primary" htmlType="submit" style={{ width: '100%' }}>
                Log in
              </Button>
            </Form.Item>
          </Form>
        </Card>
      </Space>
    </Layout>
  );
}
