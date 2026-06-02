import { Input, Space, Button, message, Modal } from 'antd'
import { TbCloudExclamation } from "react-icons/tb";
import React, { useState } from 'react'

function Role() {
    const [obRole, setRole] = useState(
        {
            id: 0,
            name: "",
            group: "",
        }
    )
    const [Edite, setEdite] = useState(null);
    const [State, setSlate] = useState({
        list: [],
        // list1: [
        //     {
        //         id: 1,
        //         name: "King",
        //         group: "IT "
        //     },
        //     {
        //         id: 2,
        //         name: "Kosal",
        //         group: "IT Manager "
        //     },
        //     {
        //         id: 3,
        //         name: "Piseth",
        //         group: " IT Asistant Manager "
        //     },
        //     {
        //         id: 4,
        //         name: "Chana",
        //         group: "Web developer "
        //     }
        // ],
        loading: false,
        total: 900,

    });
    function clickNew() {
        var objectNew = {
            id: 300,
            name: "kosal",
            group: "IT",
        }
        setSlate((p) => ({
            ...p,
            list: [...p.list, objectNew],
        }));
    }
    function onsave() {
        if (obRole.id === 0) {
            message.warning("Please fill in ID ");
            return;
        }
        if (obRole.name === "") {
            message.warning("Please fill in Name");
            return;
        }
        if (obRole.group === "") {
            message.warning("Please fill in Group");
            return;
        }

        if (Edite) {
            // UPDATE
            const newList = State.list.map((item) =>
                item.id === Edite ? obRole : item
            );

            setSlate((p) => ({
                ...p,
                list: newList,
            }));

            setEdite(null);
            message.success("Updated successfully!");
        } else {
            // CHECK DUPLICATE ID
            const indexfound = State.list.findIndex(
                (item) => item.id === obRole.id
            );

            if (indexfound !== -1) {
                message.warning("ID already exists!");
                return;
            }

            // ADD NEW
            setSlate((p) => ({
                ...p,
                list: [...p.list, obRole],
            }));

            message.success("Saved successfully!");
        }

        // RESET FORM
        setRole({ id: 0, name: "", group: "" });
    }
    const onDelete = (item, index) => {
        Modal.confirm({
            title: "Delete Data",
            content: "Are you sure to remove this record? ",
            onOk: () => {
                const newList = State.list.filter((data) => data.id != item.id);
                setSlate((p) => (
                    {
                        ...p,
                        list: newList,

                    }
                ))
                message.success("Delete successfully! ");
            }
        });

    };
    const onEdite = (item, idex) => {
        setEdite(item.id);
        setRole((p) => ({
            ...p,
            ...item,
        }))
    }
    return (
        <div>
            <div className='flex justify-between'>
                <Space>
                    <div className='text-2xl'>Role , total : {State.list.length}</div>
                    <Input.Search allowClear placeholder='Search' />
                </Space>
                <Button type='primary' onClick={clickNew}>New</Button>
            </div>
            <div className='bg-red-200 p-8 mt-8 rounded-2xl' >
                <Space>
                    <Input placeholder='ID' value={obRole.id} onChange={(event) => setRole((p) => ({ ...p, id: Number(event.target.value) }))} />
                    <Input placeholder='Name' value={obRole.name} onChange={(event) => setRole((p) => ({ ...p, name: event.target.value }))} />
                    <Input placeholder='Group' value={obRole.group} onChange={(event) => setRole((p) => ({ ...p, group: event.target.value }))} />
                    <Button type='primary' onClick={onsave}>{Edite ? "Update" : "Save New"}</Button>
                </Space>
            </div>
            {State.list.length == 0 && (
                <div className='flex justify-center text-center mt-8'>
                    <div>
                        <TbCloudExclamation className='text-9xl' />
                        <div className='text-3xl'>No record</div>
                    </div>

                </div>
            )}
            {State.list.map((item, index) => (
                <div key={item.id} className='p-4 bg-gray-500 m-2 flex justify-between'>
                    <Space>
                        {/* <img src={profileRole} alt="" /> */}
                        <div className='h-[60px] w-[60px] rounded-full bg-gray-400'></div>
                        <div>
                            <div>
                                {item.id}-{item.name}
                            </div>
                            <div>
                                {item.group}
                            </div>
                        </div>
                    </Space>
                    <div className='flex items-center justify-center gap-3'>
                        <button className='p-2 bg-blue-500 w-[60px] rounded-lg hover:bg-blue-700' onClick={() => onEdite(item, index)} > Edite </button>
                        <button className='p-2 bg-red-500 w-[60px] rounded-lg hover:bg-red-700' onClick={() => onDelete(item, index)} >Delete</button>

                    </div>
                </div>
            ))}
        </div>
    )
}

export default Role
