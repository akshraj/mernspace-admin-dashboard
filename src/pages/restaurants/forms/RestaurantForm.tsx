import { Card, Col, Form, Input, Row } from 'antd';

export default function RestaurantForm() {
  return (
    <Row>
      <Col span={24}>
        <Card>
          <Row gutter={20}>
            <Col span={12}>
              <Form.Item
                label="Name"
                name="name"
                rules={[
                  {
                    required: true,
                    message: 'Name is required',
                  },
                ]}
              >
                <Input placeholder="Name" size="large" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                label="Address"
                name="address"
                rules={[
                  {
                    required: true,
                    message: 'Address is required',
                  },
                ]}
              >
                <Input placeholder="Address" size="large" />
              </Form.Item>
            </Col>
          </Row>
        </Card>
      </Col>
    </Row>
  );
}
