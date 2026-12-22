import { Card, Col, Form, Input, Row, Select, Space } from 'antd';
import React from 'react';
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
                <Form.Item label="First Name" name="firstName">
                  <Input placeholder="First Name" size="large" />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item label="Last Name" name="lastName">
                  <Input placeholder="Last Name" size="large" />
                </Form.Item>
              </Col>
            </Row>
            <Row gutter={10}>
              <Col span={12}>
                <Form.Item label="Email" name="email">
                  <Input placeholder="Email" size="large" />
                </Form.Item>
              </Col>
            </Row>
          </Card>
          <Card title="Security info">
            <Row gutter={10}>
              <Col span={12}>
                <Form.Item label="Password" name="password">
                  <Input.Password placeholder="Password" size="large" />
                </Form.Item>
              </Col>
            </Row>
          </Card>
          <Card title="Role">
            <Row gutter={10}>
              <Col span={12}>
                <Form.Item label="Role" name="role">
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
                <Form.Item label="Tenant" name="Id">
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
