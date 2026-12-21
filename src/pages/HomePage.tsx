import { Card, Col, Row, Space, Statistic, Tag, Typography } from 'antd';
import { useAuthStore } from '../store';
import Icon from '@ant-design/icons';
import { BarChartIcon } from '../components/icons/BarChartIcon';
import { BagIcon } from '../components/icons/BagIcon';

const { Title } = Typography;

export default function HomePage() {
  const { user } = useAuthStore();
  return (
    <div>
      <Title level={5}>Welcome, {user?.firstName} 😃</Title>
      <Row className="mt-4" gutter={16}>
        <Col span={12}>
          <Row gutter={[16, 16]}>
            <Col span={12}>
              <Card
                title={
                  <Space>
                    <Tag color="success">
                      <Icon component={BagIcon} />
                    </Tag>
                    Total orders
                  </Space>
                }
                variant="borderless"
                style={{ width: '100%' }}
              >
                <Statistic value={28} />
              </Card>
            </Col>
            <Col span={12}>
              <Card
                title={
                  <Space>
                    <Tag color="blue">
                      <Icon component={BarChartIcon} />
                    </Tag>
                    Total sale
                  </Space>
                }
                variant="borderless"
              >
                <Statistic value={50000} />
              </Card>
            </Col>
            <Col span={24}>
              <Card>ksdgfgsdfj</Card>
            </Col>
          </Row>
        </Col>
        <Col span={12}>
          <Card>kjhdskjfhsdjfhj</Card>
        </Col>
      </Row>
    </div>
  );
}
