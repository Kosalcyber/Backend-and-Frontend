import { Input, Space, Button, Table, Tag, Modal, Form, Select, message, Spin, } from 'antd'
import { TbCloudExclamation } from "react-icons/tb";
import React, { useEffect, useState } from 'react'
import axios from 'axios';
import { request } from '../../util/request';
import Column from 'antd/es/table/Column';
import dayjs from 'dayjs';
import { dateClient } from '../../util/helper';
function Category() {

    const [formRef] = Form.useForm(); //use for resetfeilds
    const [state, setState] = useState({
        list: [],
        total: 0,
        open: false,
        loading: false
    })
    const [Filter, setFilter] = useState({
        search: "",
        status: ""
    })
    const [validate, setValidate] = useState({});
    useEffect(() => {
        getList();
    }, []);
    const getList = async () => {
        setState((pre) => ({
            ...pre,
            loading: true
        }))
        let query_param = "?page=1";
        if (Filter.search !== null && Filter.search !== "") {
            query_param += "&search=" + Filter.search;
        }
        if (Filter.status !== null && Filter.status !== "") {
            query_param += "&status=" + Filter.status;
        }
        const res = await request("products" + query_param, "GET");

        console.log(res);
        if (res) {
            setState((pre) => ({
                ...pre,
                loading: false,
                list: res.list,
            }));
        }
    }
    const handleOpenModal = () => {

        setState((pre => ({
            ...pre,
            open: true
        })))
    }
    const handleCloseModal = () => {
        setState((pre => ({
            ...pre,
            open: false
        })))
        formRef.resetFields();
        setValidate({});
    }
    const onFinish = async (item) => {
        let data = {
            name: item.name,
            price: item.price,
            stock: item.stock,
            description: item.description,
            status: item.status

        };
        let method = "post";
        let url = "products";
        if (formRef.getFieldValue("id")) {
            method = "put";
            url += "/" + formRef.getFieldValue("id");
        }
        const res = await request(url, method, data);
        console.log("Response ", res);
        if (res && !res.errors) {
            message.success(res.message);
            handleCloseModal();
            getList();
        }
        else {

            // message.error(res.message);
            setState((pre) => ({
                ...pre,
                loading: false,
            }));
            setValidate(res.errors);
        }
    }
    const handleDeleteModal = async (data) => {
        Modal.confirm({
            title: "Delete",
            content: "Are you sure for delete this category",
            onOk: async () => {
                const res = await request("category/" + data.id, "delete");
                if (res && !res.errors) {
                    message.success(res.message);
                    getList();
                }
            },
        });
    };
    // Edite Modal
    const handleEditeModal = (data) => {
        formRef.setFieldsValue({
            ...data,
            id: data.id
        });
        setState((pre => ({
            ...pre,
            open: true
        })))
    }
    const handleFilter = () => {
        getList();
    }
    return (
        // animate-pulse គឺជា Utility Class មួយរបស់ Tailwind CSS ដែលគេប្រើសម្រាប់ធ្វើឲ្យ Element មួយលោតភ្លឹបភ្លែតៗ ឬស្រអាប់ហើយភ្លឺឡើងវិញយឺតៗ (Fades in and out)។
        // <Spin tip="Loading..." spinning={state.loading} indicator={<TbCloudExclamation className='text-4xl animate-pulse' />} >

        <Spin spinning={state.loading}>
            <div>
                <h1>{Filter.search}-{Filter.status}</h1>
                <div className='flex justify-between'>


                    <Space>
                        <div className='text-2xl'>Role , total :{state.list.length}</div>
                        <Input.Search allowClear placeholder='Search' allowClear={true} onChange={(e) => setFilter((pre) => ({ ...pre, search: e.target.value }))} />
                        <Select placeholder="Filter by Status" className='w-24' allowClear={true} onChange={(value) => setFilter((pre) => ({ ...pre, status: value }))}
                            options={[

                                {
                                    label: "Active",
                                    value: "1"
                                },
                                {
                                    label: "In Active",
                                    value: "0"
                                }
                            ]}
                        />
                        <Button type='primary' onClick={handleFilter} >Filter</Button>
                    </Space>
                    <Button type='primary' onClick={handleOpenModal} >New</Button>
                </div>
                {/* Modal */}
                <Modal title={formRef.getFieldValue("id") ? "Edit Role" : "New Role"} forceRender open={state.open} onCancel={handleCloseModal} footer={null}  >
                    <Form form={formRef} layout="vertical" onFinish={onFinish}>
                        <Form.Item name={"name"} label='Role Name' {...validate.name} >

                            <Input placeholder='Enter Name' />
                        </Form.Item>

                        <Form.Item name={"price"} label='Role price' {...validate.ptice} >
                            <Input placeholder='Enter code' />
                        </Form.Item>
                        <Form.Item name={"stock"} label='Role stock' {...validate.stock} >
                            <Input placeholder='Enter Test' />
                        </Form.Item>

                        <Form.Item name={"description"} label="Role Description" {...validate.description} >

                            <Input.TextArea placeholder='Enter Description' />
                        </Form.Item>

                        <Form.Item name={"status"} label="Role Status" {...validate.status} >

                            <Select placeholder="Selection"
                                options={[
                                    {
                                        label: "Active",
                                        value: 1
                                    },
                                    {
                                        label: "In Active",
                                        value: 0
                                    }
                                ]}
                            />
                        </Form.Item>
                        <div className='text-end'>
                            <Space>
                                <Button onClick={handleCloseModal}  >Cancel</Button>
                                <Button type='primary' htmlType='submit' >{formRef.getFieldValue("id") ? "Update" : "Save"}</Button>
                            </Space>
                        </div>
                    </Form>


                </Modal>
                <Table className='mt-5'
                    rowKey="id"
                    dataSource={state.list}
                    columns={[
                        {
                            key: "name",
                            title: "NAME",
                            dataIndex: "name"
                        },
                        {
                            key: "price",
                            title: "Price",
                            dataIndex: "price"
                        },
                        {
                            key: "description",
                            title: "DESCRIPTION",
                            dataIndex: "description"
                        },
                        {
                            key: "status",
                            title: "STATUS",
                            dataIndex: "status",
                            render: (value, record) => {
                                console.log("STATUS =", value);
                                console.log("ROW =", record);

                                return (
                                    Number(value) === 1
                                        ? <Tag color="green">Active</Tag>
                                        : <Tag color="red">Inactive</Tag>
                                );
                            }
                        },

                        {
                            key: "created_at",
                            title: "CREATE DATE",
                            dataIndex: "created_at",
                            // render : (value) => dayjs(value).format("DD/MM/YYYY")
                            render: (value) => dateClient(value),

                        },
                        {
                            key: "action",
                            title: "ACTION",
                            dataIndex: "created_at",
                            render: (value, data) => (
                                <Space>
                                    <Button type="primary" onClick={() => handleEditeModal(data)}>Edite</Button>
                                    <Button danger type="primary" onClick={() => handleDeleteModal(data)} >Delete</Button>
                                </Space>
                            )
                        },

                    ]}
                />


                {/* <div className="grid  lg:grid-cols-1 gap-4 p-4">
                    {state.list.map(item => (
                        <div
                            key={item.id}
                            className="p-4 bg-white rounded-xl shadow-md border border-gray-200 hover:shadow-lg hover:scale-102 transition duration-300 cursor-pointer"
                        >
                            <h3 className="text-lg font-semibold text-gray-800">
                                {item.name}
                            </h3>
                            <div className=''>{item.code} - {item.Status}</div>
                        </div>
                    ))}
                </div> */}

            </div>
        </Spin>
    )
}

export default Category;