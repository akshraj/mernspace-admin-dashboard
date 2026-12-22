import { PlusOutlined } from '@ant-design/icons';
import { Button, Card, Col, Input, Row, Select } from 'antd';

export default function UsersFilter() {
  return (
    <Card>
      <Row justify="space-between">
        <Col span={16}>
          <Row gutter={10}>
            <Col span={8}>
              <Input.Search placeholder="Search" />
            </Col>
            <Col span={8}>
              <Select
                style={{ width: '100%' }}
                placeholder="Select Role"
                allowClear
                options={[
                  { label: 'Admin', value: 'admin' },
                  { label: 'Customer', value: 'customer' },
                  { label: 'Manager', value: 'manager' },
                ]}
              />
            </Col>
            <Col span={8}>
              <Select
                style={{ width: '100%' }}
                placeholder="Select Role"
                allowClear
                options={[
                  { label: 'Banned', value: 'banned' },
                  { label: 'Active', value: 'active' },
                ]}
              />
            </Col>
          </Row>
        </Col>
        <Col span={8} style={{ display: 'flex', justifyContent: 'end' }}>
          <Button type="primary" icon={<PlusOutlined />} onClick={() => {}}>
            Create New User
          </Button>
        </Col>
      </Row>
    </Card>
  );
}
