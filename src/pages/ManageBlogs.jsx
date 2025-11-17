import React, { useEffect, useState } from 'react'
import { ArrowLeft } from 'lucide-react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';


const ManageBlogs = () => {
    const navigate = useNavigate();
    useEffect(() => {
        getdata();
    }, [])

    const [service, setService] = useState([]);
    const BASE_URL = import.meta.env.VITE_BACKEND_URL || "https://ovevents.onrender.com";
    const getdata = async () => {
        await axios.get(`${BASE_URL}/blog`)
            .then((res) => {
                setService(res.data)
            })
    }

    const deleteBlog = async (id) => {
        await axios.delete(`${BASE_URL}/blog/delete/${id}`)
        getdata()
    }

    const editBlog = async (ele) => {
        console.log(ele);
        navigate("/add-blog",{ state:{data:ele}})
        
    }

    return (
        <div className='px-10 py-8 mx-10'>
            <div className='flex gap-x-96 '>
                <a className='inline-flex items-center bg-[#E69B83] hover:bg-[#f48965] px-4 py-2 text-white rounded-lg text-sm mb-6 transition' href="/admin">
                    <ArrowLeft className="w-4 h-4 mr-2" /> Back to Admin
                </a>
                <h3 className='font-bold text-3xl mx-20'>Manage Your Blogs</h3>
            </div>
            <h2 className='text-xl font-bold'>All Blogs</h2>

            <div className='cards mt-10 flex flex-wrap gap-5'>
                {service.map((ele, ind) => (<div key={ind} className="card relative w-90 min-h-30 bg-zinc-200 rounded-md p-5 shadow-xl">
                    <h3 className="text-lg sm:text-xl font-bold pb-4  text-wrap">{ele.title}</h3>
                    <div className="flex absolute gap-5 bottom-3">
                        <button onClick={() => editBlog(ele)} className='bg-green-500 px-3 py-2 rounded-md text-white hover:font-bold'>Update</button>
                        <button onClick={() => deleteBlog(ele._id)} className='bg-red-500 px-3 py-2 rounded-md text-white hover:font-bold'>Delete</button>
                    </div>
                </div>
                )
                )}

            </div>
        </div>
    )
}

export default ManageBlogs
