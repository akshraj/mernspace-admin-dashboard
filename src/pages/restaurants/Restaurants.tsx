import { PlusOutlined, RightOutlined } from '@ant-design/icons';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Breadcrumb, Button, Drawer, Form, Space, Table, theme, type TableProps } from 'antd';
import { Link } from 'react-router-dom';
import { useState } from 'react';
import { addTenant, getRestaurants } from '../../http/api';
import type { User } from '../../types';
import RestaurantsFilter from './RestaurantsFilter';
import RestaurantForm from './forms/RestaurantForm';

export default function RestaurantsPage() {
  const queryClient = useQueryClient();
  const [form] = Form.useForm();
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

  const { mutate: addRestaurantMutate } = useMutation({
    mutationFn: addTenant,
    onSuccess: (res) => {
      if (res.status === 201) {
        onClose();
        void queryClient.invalidateQueries({
          queryKey: ['restaurants'],
        });
      }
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
    form.resetFields();
    setOpen(false);
  };

  const onHandleSubmit = async () => {
    await form.validateFields();
    addRestaurantMutate(form.getFieldsValue());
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
          Add Restaurant
        </Button>
      </RestaurantsFilter>
      {isRestaurantsDataLoading && <div>Loading...</div>}
      {isRestaurantsDataError && <div>{restaurantsDataError.message}</div>}

      <Table<User> columns={columns} dataSource={restaurantsData?.data} rowKey="id" />

      <Drawer
        title="Add Restaurant"
        closable={{ 'aria-label': 'Close Button' }}
        onClose={onClose}
        styles={{ body: { background: colorBgLayout } }}
        open={open}
        size={720}
        destroyOnHidden
        extra={
          <Space>
            <Button onClick={onClose} size="large">
              Cancel
            </Button>
            <Button type="primary" onClick={onHandleSubmit} size="large">
              Submit
            </Button>
          </Space>
        }
      >
        <Form layout="vertical" form={form}>
          <RestaurantForm />
        </Form>
      </Drawer>
    </Space>
  );
}
