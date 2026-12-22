import { PlusOutlined, RightOutlined } from '@ant-design/icons';
import { useQuery } from '@tanstack/react-query';
import { Breadcrumb, Button, Drawer, Form, Space, Table, theme, type TableProps } from 'antd';
import { Link } from 'react-router-dom';
import { getUsers } from '../../http/api';
import type { User } from '../../types';
import UsersFilter from './UsersFilter';
import { useState } from 'react';
import UserForm from './forms/UserForm';

export default function UsersPage() {
  const [open, setOpen] = useState(false);
  const {
    token: { colorBgLayout },
  } = theme.useToken();
  const {
    data: usersData,
    isLoading: isUsersDataLoading,
    isError: isUsersLoadingError,
    error: userLoadingError,
  } = useQuery({
    queryKey: ['users'],
    queryFn: async () => {
      const { data } = await getUsers();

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
      dataIndex: 'firstName',
      key: 'firstName',
      render: (_text: string, record) => {
        return record.firstName + ' ' + record.lastName;
      },
    },
    {
      title: 'Email',
      dataIndex: 'email',
      key: 'email',
    },
    {
      title: 'Role',
      dataIndex: 'role',
      key: 'role',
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
            title: 'Users',
          },
        ]}
      />

      <UsersFilter onFilterChange={onFilterChange}>
        <Button type="primary" icon={<PlusOutlined />} onClick={showDrawer} size="large">
          Create New User
        </Button>
      </UsersFilter>
      {isUsersDataLoading && <div>Loading...</div>}
      {isUsersLoadingError && <div>{userLoadingError.message}</div>}

      <Table<User> columns={columns} dataSource={usersData?.data} rowKey="id" />

      <Drawer
        title="Create User"
        closable={{ 'aria-label': 'Close Button' }}
        onClose={onClose}
        open={open}
        size={720}
        destroyOnHidden
        styles={{ body: { background: colorBgLayout } }}
        extra={
          <Space>
            <Button onClick={onClose}>Cancel</Button>
            <Button type="primary" onClick={onClose}>
              Submit
            </Button>
          </Space>
        }
      >
        <Form layout="vertical">
          <UserForm />
        </Form>
      </Drawer>
    </Space>
  );
}
