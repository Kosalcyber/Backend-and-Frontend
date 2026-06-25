import React, { useEffect, useState } from 'react';
import {
    DesktopOutlined,
    FileOutlined,
    PieChartOutlined,
    TeamOutlined,
    UserOutlined,
    DownOutlined,
    SmileOutlined,
} from '@ant-design/icons';

import { Breadcrumb, Input, Layout, Menu, Space, theme, Dropdown } from 'antd';
import { Outlet, useNavigate } from 'react-router-dom';

import logo from '../../image/catCry2.jpg';
import profile from '../../image/1765507962771.jpg';

import { countstore } from '../Store/countStore';
import { profileStore } from '../Store/profileStore';

const { Header, Content, Footer, Sider } = Layout;

function getItem(label, key, icon, children) {
    return { key, icon, children, label };
}

/* SIDEBAR MENU */
const items = [
    getItem('Home Page', '/', <PieChartOutlined />),
    getItem('About', '/about', <DesktopOutlined />),
    getItem('Customer', '/customer', <DesktopOutlined />),
    getItem('Staff', '/staff', <DesktopOutlined />),

    getItem('Inventory', 'inventory', <UserOutlined />, [
        getItem('Register', '/register'),
        getItem('Category', '/category'),
        getItem('Role', '/role'),
        getItem('Product', '/ProductPage'),
        getItem('Permission', '/PermissionPage'),
    ]),

    getItem('Purchase', 'purchase', <TeamOutlined />, [
        getItem('Purchase List', '/purchase'),
        getItem('Supplier', '/supplier'),
    ]),

    getItem('Expense', 'expense', <TeamOutlined />, [
        getItem('Expense List', '/expens'),
        getItem('Role Test', '/rolertest'),
    ]),

    getItem('Employee', 'employee', <TeamOutlined />, [
        getItem('Employee List', '/emplyee'),
        getItem('Permission', '/Peymission'),
    ]),

    getItem('User', 'user', <TeamOutlined />, [
        getItem('Users', '/users'),
        getItem('Role', '/rolerl'),
    ]),

    getItem('Setting', 'setting', <TeamOutlined />, [
        getItem('Language', '/language'),
        getItem('Province', '/province'),
        getItem('Payment', '/payment-menthod'),
        getItem('Currency', '/Currency'),
    ]),
];

/* DROPDOWN MENU (FIXED) */
const items_dropdown = [
    {
        key: '1',
        label: 'Profile',
        icon: <UserOutlined />,
    },
    {
        key: '2',
        label: 'Settings',
        icon: <SmileOutlined />,
        disabled: true,
    },
    {
        key: '3',
        label: 'Logout',
        danger: true,
    },
];

const MainLayout = () => {
    const { count } = countstore();
    const { profileg, logout } = profileStore();

    const navigate = useNavigate();
    const [collapsed, setCollapsed] = useState(false);

    const {
        token: { colorBgContainer, borderRadiusLG },
    } = theme.useToken();

    /* FIXED AUTH CHECK */
    useEffect(() => {
        if (!profileg) {
            navigate('/login');
        }
    }, [profileg, navigate]);

    return (
        <Layout style={{ minHeight: '100vh' }}>
            {/* SIDEBAR */}
            <Sider collapsible collapsed={collapsed} onCollapse={setCollapsed}>
                <Menu
                    theme="dark"
                    mode="inline"
                    defaultSelectedKeys={['/']}
                    items={items}
                    onClick={({ key }) => navigate(key)}
                />
            </Sider>

            <Layout>

                {/* HEADER */}
                <div
                    className="w-full h-24 flex justify-between items-center px-6"
                    style={{ background: colorBgContainer }}
                >
                    {/* LEFT */}
                    <Space>
                        <img src={logo} className="w-16 h-16 rounded-full" />
                        <div>
                            <div className="font-bold text-xl">NIT {count}</div>
                            <div>Build IT Skill</div>
                        </div>

                        <Input.Search placeholder="Search..." style={{ width: 250 }} />
                    </Space>

                    {/* RIGHT */}
                    <Space size="large">
                        <Space>
                            <div className="text-right">
                                <div className="text-lg font-bold">
                                    {profileg?.name || 'Guest'}
                                </div>
                                <div className="text-gray-500">Joker</div>
                            </div>

                            <img
                                src={profile}
                                className="w-14 h-14 rounded-full"
                            />
                        </Space>
                        {/* DROPDOWN */}
                        <Dropdown menu={{
                            items: items_dropdown,
                            onClick: ({ key }) => {
                                if (key === "3") {
                                    logout();
                                    navigate("/login");
                                }
                            }
                        }}>
                            <a onClick={(e) => e.preventDefault()}>
                                <Space>
                                    <DownOutlined />
                                </Space>
                            </a>
                        </Dropdown>


                    </Space>
                </div>

                {/* CONTENT */}
                <Content style={{ margin: '16px' }}>
                    <div
                        style={{
                            padding: 24,
                            minHeight: 600,
                            background: colorBgContainer,
                            borderRadius: borderRadiusLG,
                        }}
                    >
                        <Outlet />
                    </div>
                </Content>

                {/* FOOTER */}
                <Footer style={{ textAlign: 'center' }}>
                    Ant Design ©{new Date().getFullYear()}
                </Footer>
            </Layout>
        </Layout>
    );
};

export default MainLayout;