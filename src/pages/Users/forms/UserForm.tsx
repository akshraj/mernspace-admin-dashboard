import { Card, Col, Form, Input, Row, Select, Space } from 'antd';
import { getRestaurants } from '../../../http/api';
import { useQuery } from '@tanstack/react-query';
import type { Tenant } from '../../../types';

export default function UserForm() {
  const { data: restaurantsData } = useQuery({
    queryKey: ['restaurants'],
    queryFn: async () => {
      const { data } = await getRestaurants();

      return data;
    },
  });

  return (
    <Row>
      <Col span={24}>
        <Space orientation="vertical" size="medium" style={{ width: '100%' }}>
          <Card title="Basic info">
            <Row gutter={10}>
              <Col span={12}>
                <Form.Item
                  label="First Name"
                  name="firstName"
                  rules={[{ required: true, message: 'First name is required' }]}
                >
                  <Input placeholder="First Name" size="large" />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item
                  label="Last Name"
                  name="lastName"
                  rules={[{ required: true, message: 'Last name is required' }]}
                >
                  <Input placeholder="Last Name" size="large" />
                </Form.Item>
              </Col>
            </Row>
            <Row gutter={10}>
              <Col span={12}>
                <Form.Item
                  label="Email"
                  name="email"
                  rules={[
                    {
                      required: true,
                      message: 'Email is required',
                    },
                    {
                      type: 'email',
                      message: 'Email is invalid',
                    },
                  ]}
                >
                  <Input placeholder="Email" size="large" />
                </Form.Item>
              </Col>
            </Row>
          </Card>
          <Card title="Security info">
            <Row gutter={10}>
              <Col span={12}>
                <Form.Item
                  label="Password"
                  name="password"
                  rules={[
                    {
                      required: true,
                      message: 'Password is required',
                    },
                  ]}
                >
                  <Input.Password placeholder="Password" size="large" />
                </Form.Item>
              </Col>
            </Row>
          </Card>
          <Card title="Role">
            <Row gutter={10}>
              <Col span={12}>
                <Form.Item
                  label="Role"
                  name="role"
                  rules={[
                    {
                      required: true,
                      message: 'Role is required',
                    },
                  ]}
                >
                  <Select
                    size="large"
                    style={{ width: '100%' }}
                    placeholder="Select Role"
                    allowClear
                    options={[
                      { label: 'Admin', value: 'admin' },
                      { label: 'Customer', value: 'customer' },
                      { label: 'Manager', value: 'manager' },
                    ]}
                    onChange={() => {}}
                  />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item
                  label="Restaurant"
                  name="tenantId"
                  rules={[
                    {
                      required: true,
                      message: 'Restaurant is required',
                    },
                  ]}
                >
                  <Select
                    size="large"
                    style={{ width: '100%' }}
                    placeholder="Select Restaurant"
                    allowClear
                    options={restaurantsData?.data?.map((restaurant: Tenant) => ({
                      label: restaurant.name,
                      value: restaurant.id,
                    }))}
                    onChange={() => {}}
                  />
                </Form.Item>
              </Col>
            </Row>
          </Card>
        </Space>
      </Col>
    </Row>
  );
}
