import { Navigate, NavLink, Outlet } from 'react-router-dom';
import { Avatar, Badge, Dropdown, Flex, Layout, Menu, Space, theme, type MenuProps } from 'antd';
import Icon, { BellFilled } from '@ant-design/icons';
import { useState } from 'react';
import { useAuthStore } from '../store';
import Home from '../components/icons/HomeIcon';
import GiftIcon from '../components/icons/GiftIcon';
import BasketIcon from '../components/icons/BasketIcon';
import UserIcon from '../components/icons/UserIcon';
import { FoodIcon } from '../components/icons/FoodIcon';
import { useLogout } from '../hooks/useLogout';

const { Header, Content, Sider } = Layout;

type MenuItem = NonNullable<MenuProps['items']>[number];

type CustomMenuItem = NonNullable<MenuItem> & {
  priority: number;
};

function getItem(
  label: React.ReactNode,
  key: React.Key,
  icon?: React.ReactNode,
  priority = 0,
  children?: MenuItem[],
): CustomMenuItem {
  return {
    key,
    icon,
    label,
    priority,
    ...(children?.length ? { children } : {}),
  } as CustomMenuItem;
}

const getMenuItems = (role: string): CustomMenuItem[] => {
  const baseMenuItems = [
    getItem(<NavLink to="/">Home</NavLink>, '/', <Icon component={Home} />, 0),
    getItem(
      <NavLink to="/restaurants">Restaurants</NavLink>,
      '/restaurants',
      <Icon component={FoodIcon} />,
      2,
    ),
    getItem(
      <NavLink to="/products">Products</NavLink>,
      '/products',
      <Icon component={BasketIcon} />,
      3,
    ),
    getItem(<NavLink to="/promos">Promos</NavLink>, '/promos', <Icon component={GiftIcon} />, 4),
  ];

  if (role === 'admin') {
    return [
      ...baseMenuItems,
      getItem(<NavLink to="/users">Users</NavLink>, '/users', <Icon component={UserIcon} />, 1),
    ];
  }

  return baseMenuItems;
};

// const items: MenuItem[] = [
//   getItem(<NavLink to="/">Home</NavLink>, '/', <Icon component={Home} />),
//   getItem(<NavLink to="/users">Users</NavLink>, '/users', <Icon component={UserIcon} />),
//   getItem(
//     <NavLink to="/restaurants">Restaurants</NavLink>,
//     '/restaurants',
//     <Icon component={FoodIcon} />,
//   ),
//   getItem(<NavLink to="/products">Products</NavLink>, '/products', <Icon component={BasketIcon} />),
//   getItem(<NavLink to="/promos">Promos</NavLink>, '/promos', <Icon component={GiftIcon} />),
// ];

export default function Dashboard() {
  const { user } = useAuthStore();

  const [collapsed, setCollapsed] = useState(false);

  const {
    token: { colorBgContainer },
  } = theme.useToken();

  const { mutate: logoutMutate } = useLogout();

  const items = getMenuItems(user?.role as string).sort((a, b) => a.priority - b.priority);

  if (!user) {
    return <Navigate to="/auth/login" replace={true} />;
  }

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Sider
        collapsible
        collapsed={collapsed}
        onCollapse={(value) => setCollapsed(value)}
        theme="light"
      >
        <div className="demo-logo-vertical" />
        <Menu theme="light" defaultSelectedKeys={['/']} mode="inline" items={items} />
      </Sider>
      <Layout>
        <Header style={{ paddingLeft: 16, paddingRight: 16, background: colorBgContainer }}>
          <Flex justify="space-between">
            <Badge
              text={user.role === 'admin' ? 'You are an admin' : user.tenant?.name}
              status="success"
            />
            <Space size={16}>
              <Badge dot={true}>
                <BellFilled />
              </Badge>
              <Dropdown
                menu={{
                  items: [
                    {
                      key: 'logout',
                      label: 'Logout',
                      onClick: () => logoutMutate(),
                    },
                  ],
                }}
                placement="bottomRight"
              >
                <Avatar size="large">U</Avatar>
              </Dropdown>
            </Space>
          </Flex>
        </Header>
        <Content style={{ margin: '24px' }}>
          <Outlet />
        </Content>
      </Layout>
    </Layout>
  );
}
