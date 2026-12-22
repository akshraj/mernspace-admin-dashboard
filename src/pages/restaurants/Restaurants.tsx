import { PlusOutlined, RightOutlined } from '@ant-design/icons';
import { useQuery } from '@tanstack/react-query';
import { Breadcrumb, Button, Drawer, Space, Table, theme, type TableProps } from 'antd';
import { Link } from 'react-router-dom';
import { useState } from 'react';
import { getRestaurants } from '../../http/api';
import type { User } from '../../types';
import RestaurantsFilter from './RestaurantsFilter';

export default function RestaurantsPage() {
  const [open, setOpen] = useState(false);
  const {
    token: { colorBgLayout },
  } = theme.useToken();
  const {
    data: restaurantsData,
    isLoading: isRestaurantsDataLoading,
    isError: isRestaurantsDataError,
    error: restaurantsDataError,
  } = useQuery({
    queryKey: ['restaurants'],
    queryFn: async () => {
      const { data } = await getRestaurants();

      return data;
    },
  });

  const columns: TableProps<User>['columns'] = [
    {
      title: 'ID',
      dataIndex: 'id',
      key: 'id',
    },
    {
      title: 'Name',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: 'Address',
      dataIndex: 'address',
      key: 'address',
    },
  ];

  const onFilterChange = (filterName: string, filterValue: string) => {
    console.log(filterName, filterValue);
  };

  const showDrawer = () => {
    setOpen(true);
  };

  const onClose = () => {
    setOpen(false);
  };

  return (
    <Space orientation="vertical" size="large" style={{ width: '100%' }}>
      <Breadcrumb
        separator={<RightOutlined />}
        items={[
          {
            title: (
              <Link to="/" replace={true}>
                Dashboard
              </Link>
            ),
          },
          {
            title: 'Restaurants',
          },
        ]}
      />

      <RestaurantsFilter onFilterChange={onFilterChange}>
        <Button type="primary" icon={<PlusOutlined />} onClick={showDrawer} size="large">
          Create New Restaurant
        </Button>
      </RestaurantsFilter>
      {isRestaurantsDataLoading && <div>Loading...</div>}
      {isRestaurantsDataError && <div>{restaurantsDataError.message}</div>}

      <Table<User> columns={columns} dataSource={restaurantsData?.data} rowKey="id" />

      <Drawer
        title="Create Restaurant"
        closable={{ 'aria-label': 'Close Button' }}
        onClose={onClose}
        styles={{ body: { background: colorBgLayout } }}
        open={open}
        size={720}
        destroyOnHidden
        extra={
          <Space>
            <Button onClick={onClose}>Cancel</Button>
            <Button type="primary" onClick={onClose}>
              Submit
            </Button>
          </Space>
        }
      >
        <p>Some contents...</p>
        <p>Some contents...</p>
        <p>Some contents...</p>
      </Drawer>
    </Space>
  );
}
