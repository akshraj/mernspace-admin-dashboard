import { Card, Col, Input, Row } from 'antd';
import type { ReactNode } from 'react';

type RestaurantsFilterProps = {
  onFilterChange: (filterName: string, filterValue: string) => void;
  children: ReactNode;
};

export default function RestaurantsFilter({
  onFilterChange,
  children,
}: Readonly<RestaurantsFilterProps>) {
  return (
    <Card>
      <Row justify="space-between">
        <Col span={16}>
          <Row gutter={10}>
            <Col span={8}>
              <Input.Search
                placeholder="Search"
                onChange={(e) => onFilterChange('searchFilter', e.target.value)}
                allowClear
                size="large"
              />
            </Col>
          </Row>
        </Col>
        <Col span={8} style={{ display: 'flex', justifyContent: 'end' }}>
          {children}
        </Col>
      </Row>
    </Card>
  );
}
