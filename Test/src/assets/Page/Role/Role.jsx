import { Input, Space, Button, Table, Tag, Modal, Form, Select, message, } from 'antd'
import { TbCloudExclamation } from "react-icons/tb";
import React, { useEffect, useState } from 'react'
import axios from 'axios';
import { request } from '../../util/request';
import Column from 'antd/es/table/Column';
import dayjs from 'dayjs';
import { dateClient } from '../../util/helper';
function Role() {
    const [formRef] = Form.useForm(); //use for resetfeilds
    const [state, setState] = useState({
        list: [],
        total: 0,
        open: false
    })
    useEffect(() => {
        getList();
    }, []);
    const getList = async () => {
        const res = await request("roles", "GET");
        console.log(res);
        if (res) {
            setState((pre) => ({
                ...pre,
                list: res.list,
            }));
        }
    }
    const handleOpenModal = () => {
        formRef.resetFields();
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
    }
    const onFinish = async (item) =>{
        let data= {
            name:item.name,
            code:item.code,
            test:item.test,
            description: item.description,
            Status:item.Status
        };
        const res = await request("roles","post",data);
        if(res && !res.error){
            message.success(res.message);
            handleCloseModal();
            getList();
        }
    }
    const handleDeleteModal =async (data) =>{
        Modal.confirm({
            title: "Delete",
            content : "Are you sure for delete this role",
            onOk:async()=>{
                const res = await request("roles/"+data.id,"delete");
                if(res && ! res.error){
                    message.success(res.message);
                    getList();
                }
            },
        });
    };
    return (
        <div>
            <div className='flex justify-between'>
                <Space>
                    <div className='text-2xl'>Role , total :{state.list.length}</div>
                    <Input.Search allowClear placeholder='Search' />
                </Space>
                <Button type='primary' onClick={handleOpenModal} >New</Button>
            </div>
            {/* Modal */}
            <Modal title="New Role" open={state.open} onCancel={handleCloseModal} footer={null}  >
                <Form form={formRef} layout="vertical" onFinish={onFinish}>
                    <Form.Item name={"name"} label='Role Name'>

                        <Input placeholder='Enter Name' />
                    </Form.Item>

                    <Form.Item name={"code"} label='Role code' >
                        <Input placeholder='Enter code' />
                    </Form.Item>
                    <Form.Item name={"test"} label='Role Test' >
                        <Input placeholder='Enter Test' />
                    </Form.Item>

                    <Form.Item name={"description"} label="Role Description" >

                        <Input.TextArea placeholder='Enter Description' />
                    </Form.Item>

                    <Form.Item name={"Status"} label="Role Status" >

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
                            <Button >Cancel</Button>
                            <Button type='primary' htmlType='submit' >Save</Button>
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
                        key: "code",
                        title: "CODE",
                        dataIndex: "code"
                    },
                    {
                        key: "description",
                        title: "DESCRIPTION",
                        dataIndex: "description"
                    },
                    {
                        key: "Status",
                        title: "STATUS",
                        dataIndex: "Status",
                        render: (value) => (
                            value === "active" ? <Tag color="green">Actvied</Tag> : <Tag color="red" >In Actived</Tag>)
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
                        render: (value,data) => (
                            <Space>
                                <Button type="primary">Edite</Button>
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
    )
}

export default Role;