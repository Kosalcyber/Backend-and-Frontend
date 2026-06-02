import React, { useState } from 'react';
import {
    DesktopOutlined,
    FileOutlined,
    PieChartOutlined,
    TeamOutlined,
    UserOutlined,
} from '@ant-design/icons';
import { Breadcrumb, Input, Layout, Menu, Space, theme } from 'antd';
import { Outlet, useNavigate } from 'react-router-dom';
import logo from '../../image/catCry2.jpg';
import profile from '../../image/1765507962771.jpg';
import { countstore } from '../Store/countStore';
const { Header, Content, Footer, Sider } = Layout;

function getItem(label, key, icon, children) {
    return {
        key,
        icon,
        children,
        label,
    };
}
const items = [
    getItem('Home Page', '/', <PieChartOutlined />),
    getItem('About', '/about', <DesktopOutlined />),
    getItem('Register', '', <UserOutlined />, [
        getItem('Tom', '/register'),
        getItem('Role', '/Role'),
        getItem('Product', '/ProductPage'),
    ]),
    getItem('Team', 'sub2', <TeamOutlined />, [getItem('Team 1', '6'), getItem('Team 2', '8')]),
    getItem('Files', '9', <FileOutlined />),
];
const MainLayout = () => {
    // use useNavigate
    const {count} = countstore()
    const navigate = useNavigate();
    const [collapsed, setCollapsed] = useState(false);
    const {
        token: { colorBgContainer, borderRadiusLG },
    } = theme.useToken();
    return (
        <Layout style={{ minHeight: '100vh' }}>
            {/* Slider */}
            <Sider collapsible collapsed={collapsed} onCollapse={value => setCollapsed(value)}>
                <div className="demo-logo-vertical" />

                <Menu theme="dark" defaultSelectedKeys={['1']} mode="inline" items={items}
                    onClick={(item) => navigate(item.key)}
                />
            </Sider>
            <Layout>
                {/* <Header style={{ padding: 40, background: colorBgContainer }} /> */}
                {/* Header */}
                <div className='w-full h-24  flex justify-between items-center p-15 ' style={{ background: colorBgContainer }}>
                    {/* Logo */}

                    <Space>
                        <img src={logo} alt="" className='w-24 h-24 rounded-full' />
                        <div>
                            <div className='font-bold text-2xl'>NIT {count}</div>
                            <div>Build IT Skill</div>
                        </div>
                        <Input.Search placeholder='search' className='m-8 p-8'/>
                    </Space>
                    {/* Profile */}

                    <Space  >

                        <div>
                            <div className='text-2xl font-bold'>Mr,Bean</div>
                            <div>Joker</div>
                        </div>
                        <img src={profile} alt="" className='w-24 h-24 rounded-full' />


                    </Space>
                </div>

                <Content style={{ margin: '0 16px' }}>

                    <div
                        style={{
                            padding: 24,
                            minHeight: 600,
                            marginTop: 20,
                            background: colorBgContainer,
                            borderRadius: borderRadiusLG,
                        }}
                    >
                        <Outlet />
                    </div>
                </Content>
                <Footer style={{ textAlign: 'center' }}>
                    Ant Design ©{new Date().getFullYear()} Created by Ant UED
                </Footer>
            </Layout>
        </Layout>
    );
};
export default MainLayout;
// import { Outlet, Link } from "react-router-dom";
// const Mainlayout = () => {
//     return (
//         <div>
//             <div className=" bg-amber-100">
//                 <div className="flex justify-between">
//                     <div className=" bg-amber-100 flex ">
//                         <Link className=" text-center text-2xl p-2 hover:bg-blue-500 bg-blue-300 m-3 rounded-lg" to="/">Home</Link>
//                         <Link className=" text-center text-2xl p-2 hover:bg-blue-500 bg-blue-300 m-3 rounded-lg" to="/About">Produects</Link>
//                         <Link className=" text-center text-2xl p-2 hover:bg-blue-500 bg-blue-300 m-3 rounded-lg" to="/Register">Register</Link>
//                     </div>
//                 </div>

//             </div>
//             <div className="bg-amber-50 w-full h-96">
//                 <Outlet />
//             </div>

//             {/* Footer */}
//             <div className="w-full bg-fuchsia-300 h-96 flex justify-center items-center">
//                 <h1 className="text-5xl text-green-300">Footer</h1>
//             </div>
//         </div>
//     )
// }
// export default Mainlayout;