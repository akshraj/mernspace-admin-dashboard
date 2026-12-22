import { Card, Col, Input, Row, Select } from 'antd';
import type { ReactNode } from 'react';

type UsersFilterProps = {
  onFilterChange: (filterName: string, filterValue: string) => void;
  children: ReactNode;
};

export default function UsersFilter({ onFilterChange, children }: Readonly<UsersFilterProps>) {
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
            <Col span={8}>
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
                onChange={(selectedItem) => onFilterChange('roleFilter', selectedItem)}
              />
            </Col>
            <Col span={8}>
              <Select
                size="large"
                style={{ width: '100%' }}
                placeholder="Select Status"
                allowClear
                options={[
                  { label: 'Banned', value: 'banned' },
                  { label: 'Active', value: 'active' },
                ]}
                onChange={(selectedItem) => onFilterChange('statusFilter', selectedItem)}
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
