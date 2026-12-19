import { Navigate, NavLink, Outlet } from 'react-router-dom';
import { Layout, Menu, theme, type MenuProps } from 'antd';
import Icon from '@ant-design/icons';
import { useState } from 'react';
import { useAuthStore } from '../store';
import Home from '../components/icons/HomeIcon';
import GiftIcon from '../components/icons/GiftIcon';
import BasketIcon from '../components/icons/BasketIcon';
import UserIcon from '../components/icons/UserIcon';
import { FoodIcon } from '../components/icons/FoodIcon';

const { Header, Content, Sider } = Layout;

type MenuItem = Required<MenuProps>['items'][number];

function getItem(
  label: React.ReactNode,
  key: React.Key,
  icon?: React.ReactNode,
  children?: MenuItem[],
): MenuItem {
  return {
    key,
    icon,
    children,
    label,
  } as MenuItem;
}

const items: MenuItem[] = [
  getItem(<NavLink to="/">Home</NavLink>, '/', <Icon component={Home} />),
  getItem(<NavLink to="/users">Users</NavLink>, '/users', <Icon component={UserIcon} />),
  getItem(
    <NavLink to="/restaurants">Restaurants</NavLink>,
    '/restaurants',
    <Icon component={FoodIcon} />,
  ),
  getItem(<NavLink to="/products">Products</NavLink>, '/products', <Icon component={BasketIcon} />),
  getItem(<NavLink to="/promos">Promos</NavLink>, '/promos', <Icon component={GiftIcon} />),
];

export default function Dashboard() {
  const { user } = useAuthStore();

  const [collapsed, setCollapsed] = useState(false);

  const {
    token: { colorBgContainer },
  } = theme.useToken();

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
        <Header style={{ padding: 0, background: colorBgContainer }} />
        <Content style={{ margin: '0 16px' }}>
          <Outlet />
        </Content>
      </Layout>
    </Layout>
  );
}
