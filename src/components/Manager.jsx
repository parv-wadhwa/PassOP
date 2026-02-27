import React from 'react'
import { useRef, useState, useEffect } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import { v4 as uuidv4 } from 'uuid';

import 'react-toastify/dist/ReactToastify.css';

const Manager = () => {
    const ref = useRef()
    const passwordRef = useRef()
    const [form, setForm] = useState({ site: "", username: "", password: "" })
    const [passwordArray, setPasswordArray] = useState([])

    const getPasswords = async () => {
        let req = await fetch("http://localhost:3000/")
        let passwords = await req.json()
        console.log(passwords)
        setPasswordArray(passwords)

    }


    useEffect(() => {
        getPasswords()

    }, [])

    const copyText = (text) => {
        toast('Copied to clipboard!', {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "dark",
        });
        navigator.clipboard.writeText(text)

    }



    const showPassword = () => {
        passwordRef.current.type = "text"
        console.log(ref.current.src)
        if (ref.current.src.includes("icons/eye.svg")) {
            ref.current.src = "icons/eyecross.svg"
            passwordRef.current.type = "text"
        }
        else {
            ref.current.src = "icons/eye.svg"
            passwordRef.current.type = "password"
        }
    }

    const savePasssword = async() => {
        if (form.site.length > 3 && form.username.length > 3 && form.password.length > 3) {

            //If any sucgh id exixts in the db, delete it
            if (form.id){
                await fetch("http://localhost:3000/", { method: "DELETE", headers: { "Content-type": "application/json" }, body: JSON.stringify({ id: form.id}) })
            }

            setPasswordArray([...passwordArray, { ...form, id: uuidv4() }])
            await fetch("http://localhost:3000/", { method: "POST", headers: { "Content-type": "application/json" }, body: JSON.stringify({ ...form, id: uuidv4() }) })
           
            // localStorage.setItem("passwords", JSON.stringify([...passwordArray, { ...form, id: uuidv4() }]))
            // console.log(passwordArray)
            setForm({ site: "", username: "", password: "" })
            toast('Password saved!', {
                position: "top-right",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: false,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "dark",
            });
        } else {
            toast('Error: Password not saved!', {
                position: "top-right",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: false,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "dark",
            });
        }
    }

    const deletePassword = async(id) => {
        console.log("Deleting passdword with id", id)
        let c = confirm("Do you really want to delete the password")
        if (c) {
            setPasswordArray(passwordArray.filter(item => item.id !== id))
            // localStorage.setItem("passwords", JSON.stringify(passwordArray.filter(item => item.id !== id)))
            let res = await fetch("http://localhost:3000/", { method: "DELETE", headers: { "Content-type": "application/json" }, body: JSON.stringify({ id}) })

            toast('Password Deleted!', {
                position: "top-right",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: false,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "dark",
            });
        }
    }

    const editPassword = (id) => {
        console.log("Editing passdword with id", id)
        setForm({...passwordArray.filter(item => item.id === id)[0], id: id})
        setPasswordArray(passwordArray.filter(item => item.id !== id))

    }

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value })
    }



    return (
        <>
            <ToastContainer
                position="top-right"
                autoClose={5000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick={false}
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="light"
                transition="Bounce"
            />

            <ToastContainer />
            <div className="absolute inset-0 -z-10 h-full w-full bg-white bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px]"><div className="absolute left-0 right-0 top-0 -z-10 m-auto h-[310px] w-[310px] rounded-full bg-fuchsia-400 opacity-20 blur-[100px]"></div></div>

            <div className="bg-slate-200 p-3 md:mycontainer min-h-[88.2vh]">

                <h1 className="text-4xl text font-bold text-center">
                    <span className='text-green-700'> &lt;</span>
                    <span>Pass</span><span className='text-green-700'>OP/&gt;</span>

                </h1>
                <p className='text-green-900 text-lg text-center'>Your Own Password Manager</p>

                <div className="flex flex-col p-4 text-black gap-5">
                    <input value={form.site} onChange={handleChange} placeholder='Enter website URL' className='rounded-full border border-green-500 w-full p-4 py-1' type="text" name="site" id="site" />
                    <div className="flex flex-col md:flex-row w-full justify-between gap-8">
                        <input value={form.username} onChange={handleChange} placeholder='Enter Username' className='rounded-full border border-green-500 w-full p-4 py-1' type="text" name="username" id="username" />

                        <div className="relative">
                            <input ref={passwordRef} value={form.password} onChange={handleChange} placeholder='Enter Password' className='rounded-full border border-green-500 w-full p-4 py-1' type="password" name="password" id="password" />
                            <span className="absolute right-[3px] top-[4px] cursor-pointer" onClick={showPassword}>
                                <img ref={ref} className='p-1' width={26} src="icons/eye.svg" alt="" />
                            </span>

                        </div>
                    </div>
                    <button onClick={savePasssword} className='flex justify-center items-center bg-green-500 rounded-full px-8 py-2 w-fit hover:bg-green-700 cursor-pointer gap-2 mx-auto border border-green-900'>
                        <lord-icon
                            src="https://cdn.lordicon.com/efxgwrkc.json"
                            trigger="hover" >
                        </lord-icon>
                        Save</button>
                </div>
                <div className="passwords">
                    <h2 className='font-bold text-2xl py-4'>Your Passwords</h2>
                    {passwordArray.length === 0 && <div>No passwords to show</div>}
                    {passwordArray.length != 0 &&
                        <table className="table-auto w-full overflow-hidden mb-10">
                            <thead className='bg-green-800 text-white'>
                                <tr>
                                    <th className='py-2'>Site</th>
                                    <th className='py-2'>Username</th>
                                    <th className='py-2'>Password</th>
                                    <th className='py-2'>Actions</th>
                                </tr>
                            </thead>
                            <tbody className='bg-green-100'>
                                {passwordArray.map((item, index) => {

                                    return <tr key={index}>
                                        <td className='text-center py-2 border border-white'><a href={item.site} target='_blank'>{item.site}</a>

                                            <div className='size-7 cursor-pointer p-1' onClick={() => { copyText(item.site) }}>
                                                <img src="icons/copy.png" alt="" />

                                            </div>
                                        </td>
                                        <td className='text-center py-2 border border-white'><span>{item.username}</span>
                                            <div className='size-7 cursor-pointer p-1' onClick={() => { copyText(item.username) }}>
                                                <img src="icons/copy.png" alt="" />

                                            </div>
                                        </td>
                                        <td className='text-center py-2 border border-white'><span>{"*".repeat(item.password.length)}</span>
                                            <div className='size-7 cursor-pointer p-1' onClick={() => { copyText(item.password) }}>
                                                <img src="icons/copy.png" alt="" />

                                            </div>
                                        </td>
                                        <td className='flex justify-center py-8 text-center border border-white h-full w-full'>
                                            <span className='cursor-pointer' onClick={() => { editPassword(item.id) }}>
                                                <img className='mx-2' width={30} src="icons/edit.png" alt="" />
                                            </span>
                                            <span className='cursor-pointer' onClick={() => { deletePassword(item.id) }}>
                                                <img className='mx-2' width={30} src="icons/bin.png" alt="" />
                                            </span>

                                        </td>
                                    </tr>
                                })}
                            </tbody>
                        </table>}
                </div>

            </div>

        </>
    )
}

export default Manager
