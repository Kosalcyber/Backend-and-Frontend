import React from 'react';
import { LockOutlined, UserOutlined } from '@ant-design/icons';
import { Button, Checkbox, Flex, Form, Input } from 'antd';
import { Link, useNavigate } from 'react-router-dom';
import { profileStore } from '../Store/profileStore';
import { request } from '../../util/request';

const Login = () => {
    const { setProfile,setAccesstoken} = profileStore();
    const navigate = useNavigate();

    const onFinish = async (values) => {
        const param = {
            email: values.email,
            password:values.password
        }
        alert(JSON.stringify(param));
        const res = await request("login","post",param); 
        // console.log(res);
        if(res && !res.error){
            alert(JSON.stringify(res));
            setProfile(res.user);
            setAccesstoken(res.access_token);
            navigate("/");
        }
        // let isSuccess = true;

        // if (isSuccess) {
        //     const profile = {
        //         id: 1,
        //         name: "Join",
        //         email: values.username, // ✅ fixed typo
        //         role: "IT Manager",
        //     };

        //     setProfile(profile);
        //     navigate("/");
        // }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-100 to-purple-100">
            <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">

                {/* Header */}
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold text-gray-800">
                        Welcome Back
                    </h1>
                    <p className="text-gray-500 mt-2">
                        Sign in to continue
                    </p>
                </div>

                {/* Form */}
                <Form
                    name="login"
                    initialValues={{ remember: true }}
                    onFinish={onFinish}
                    layout="vertical"
                >
                    {/* Username */}
                    <Form.Item
                        label="email"
                        name="email"
                        rules={[
                            {
                                required: true,
                                message: 'Please input your email!',
                            },
                        ]}
                    >
                        <Input
                            size="large"
                            prefix={<UserOutlined />}
                            placeholder="Enter email"
                        />
                    </Form.Item>

                    {/* Password */}
                    <Form.Item
                        label="Password"
                        name="password"
                        rules={[
                            {
                                required: true,
                                message: 'Please input your password!',
                            },
                        ]}
                    >
                        <Input.Password
                            size="large"
                            prefix={<LockOutlined />}
                            placeholder="Enter password"
                        />
                    </Form.Item>

                    {/* Remember + Forgot */}
                    <Form.Item>
                        <Flex justify="space-between" align="center">
                            <Form.Item
                                name="remember"
                                valuePropName="checked"
                                noStyle
                            >
                                <Checkbox>Remember me</Checkbox>
                            </Form.Item>

                            <Link
                                to="/forgetpass"
                                className="text-blue-500 hover:text-blue-700"
                            >
                                Forgot password?
                            </Link>
                        </Flex>
                    </Form.Item>

                    {/* Submit Button */}
                    <Form.Item>
                        <Button
                            block
                            type="primary"
                            htmlType="submit"
                            size="large"
                        >
                            Log In
                        </Button>
                    </Form.Item>

                    {/* Register Link */}
                    <div className="text-center">
                        <span className="text-gray-500">
                            Don't have an account?
                        </span>{' '}
                        <Link
                            to="/register"
                            className="text-blue-500 font-medium hover:text-blue-700"
                        >
                            Register now
                        </Link>
                    </div>

                </Form>
            </div>
        </div>
    );
};

export default Login;