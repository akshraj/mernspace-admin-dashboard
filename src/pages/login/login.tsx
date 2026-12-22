import {
  Alert,
  Button,
  Card,
  Checkbox,
  Flex,
  Form,
  Input,
  Layout,
  Space,
  type FormProps,
} from 'antd';
import { LockFilled, LockOutlined, UserOutlined } from '@ant-design/icons';
import { useMutation, useQuery } from '@tanstack/react-query';
import type { Credentials } from '../../types';
import { login, self } from '../../http/api';
import { useAuthStore } from '../../store';
import { usePermission } from '../../hooks/usePermission';
import { useLogout } from '../../hooks/useLogout';

type FieldType = {
  username: string;
  password: string;
  remember?: string;
};

export default function LoginPage() {
  const { setUser } = useAuthStore();
  const { isAllowed } = usePermission();
  const onFinish: FormProps<FieldType>['onFinish'] = (values) => {
    mutate({ email: values.username, password: values.password });
  };

  const { mutate: logoutMutate } = useLogout();

  const onFinishFailed: FormProps<FieldType>['onFinishFailed'] = (errorInfo) => {
    console.log('Failed:', errorInfo);
  };

  const loginUser = async (userData: Credentials) => {
    const { data } = await login(userData);
    return data;
  };

  const getSelf = async () => {
    const { data } = await self();
    return data;
  };

  const { refetch } = useQuery({
    queryKey: ['self-data'],
    queryFn: getSelf,
    enabled: false,
  });

  const { mutate, isPending, isError, error } = useMutation({
    mutationFn: loginUser,
    onSuccess: async () => {
      const { data } = await refetch();
      // logout or redirect
      // window.location.href = "http://clientui/url"
      setUser(data);

      if (!isAllowed(data)) {
        logoutMutate();
      }
    },
  });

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
            {isError && <Alert style={{ marginBottom: 24 }} type="error" title={error.message} />}
            <Form.Item<FieldType>
              name="username"
              rules={[
                { required: true, message: 'Please input your username' },
                { type: 'email', message: 'Email is not valid' },
              ]}
            >
              <Input prefix={<UserOutlined />} placeholder="Username" size="large" />
            </Form.Item>

            <Form.Item<FieldType>
              name="password"
              rules={[{ required: true, message: 'Please input your password' }]}
            >
              <Input.Password prefix={<LockOutlined />} placeholder="Password" size="large" />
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
              <Button
                type="primary"
                htmlType="submit"
                style={{ width: '100%' }}
                loading={isPending}
                size="large"
              >
                Log in
              </Button>
            </Form.Item>
          </Form>
        </Card>
      </Space>
    </Layout>
  );
}
