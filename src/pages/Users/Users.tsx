import { RightOutlined } from '@ant-design/icons';
import { useQuery } from '@tanstack/react-query';
import { Breadcrumb, Space, Table, type TableProps } from 'antd';
import { Link } from 'react-router-dom';
import { getUsers } from '../../http/api';
import type { User } from '../../types';
import UsersFilter from './UsersFilter';

export default function UsersPage() {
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

      <UsersFilter />
      {isUsersDataLoading && <div>Loading...</div>}
      {isUsersLoadingError && <div>{userLoadingError.message}</div>}

      <Table<User> columns={columns} dataSource={usersData?.data} />
    </Space>
  );
}
