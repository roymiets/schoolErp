import React, { useMemo, useState } from 'react'
import Breadcrumb from '../components/Breadcrumbs/Breadcrumb';
import { useReactTable, getCoreRowModel, flexRender, getPaginationRowModel, getSortedRowModel, getFilteredRowModel, } from '@tanstack/react-table';
import { useEffect } from 'react';
import { LuTrash2 } from "react-icons/lu";
import { LuUserPlus } from "react-icons/lu";
import { LuFileEdit } from "react-icons/lu";
import { useNavigate } from 'react-router-dom';

// Access the base API URL from the environment variable
const apiUrl = import.meta.env.VITE_API_URL;

// Define the full API URLs by concatenating apiUrl with the specific endpoint paths
const USER_URL = `${apiUrl}/api/v1/user`;

function User() {
    const [data, setData] = useState([]);
    const [pageIndex, setPageIndex] = useState(0);
    const [pageCount, setPageCount] = useState(0);
    const [totalItems, setTotalItems] = useState(0);
    const [sorting, setSorting] = useState([]);
    const [filtering, setFiltering] = useState([]);
    const [message, setMessage] = useState({ text: '', type: '' });


    const navigate = useNavigate();

    useEffect(() => {
        fetchData(pageIndex);
    }, [pageIndex]);
    // Fetch data from API
    const fetchData = async (page) => {
        try {
            const response = await fetch(`${USER_URL}/v2/?page=${page + 1}&limit=10`, {
                method: 'GET',
                headers: { 'Content-Type': 'application/json' },
                credentials: 'include', // Include cookies in the request
            }); // Adjust the page parameter if needed


            const result = await response.json();
            setData(result.users); // Correctly accessing the Users property
            setPageCount(result.pages);
            setTotalItems(result.total);
            console.log("pages", result.pages)
        } catch (error) {
            console.error('Error fetching data:', error);
        }
    }



    const columns = [
        {
            header: 'ID',
            accessorKey: '_id'
        },
        {
            header: 'FirstName',
            accessorKey: 'first_name'
        },
        {
            header: 'Email',
            accessorKey: 'email'
        },
        {
            header: 'Mobile No.',
            accessorKey: 'phone_number'
        },


    ];

    console.log(data)
    const table = useReactTable({
        data,
        columns,
        getCoreRowModel: getCoreRowModel(),
        getPaginationRowModel: getPaginationRowModel(),
        getSortedRowModel: getSortedRowModel(),
        getFilteredRowModel: getFilteredRowModel(),
        state: {
            sorting: sorting,
            globalFilter: filtering,
        },
        onSortingChange: setSorting,
        onGlobalFilterChange: setFiltering,

    })
    const handleButtonClick = () => {
        navigate('/userListForm/add');
    };


    const handleDelete = async (userId) => {
        console.log("User ID to delete:", userId);
        const isConfirmed = window.confirm("Are you sure you want to delete this user?");

        // If the user clicks "Cancel", abort the deletion
        if (!isConfirmed) {
            return;
        }

        try {
            const response = await fetch(`${USER_URL}/${userId}`, {
                method: 'DELETE',
                headers: {
                    'Content-Type': 'application/json'
                }
            });

            if (response.ok) {
                console.log(`User with ID ${userId} deleted successfully.`);
                // setTimeout(() => {
                //     setMessage(null);  
                // },1000);
                // setMessage({ text: 'user has deleted', type: 'success' });
                // Optionally, update your UI to reflect the deletion
            } else {
                console.error(`Failed to delete user with ID ${userId}.`);
                setMessage({ text: data.message, type: 'error' });
            }
        } catch (error) {
            console.error('Error:', error);
        }
    };


    const handleEdit = (userId) => {
        navigate(`/userListForm/edit/${userId}`);
    };

    const handleApiCredential = (userId) => {
        navigate(`/apiCrendential`);
    };
    return (
        <>
            <Breadcrumb pageName="User List" />
            <div className="flex items-center rounded-sm border border-stroke bg-white shadow-default dark:border-strokedark dark:bg-boxdark">
                <div className='flex items-center  p-5 w-full'>
                    <div className='w-2/5 h-12 flex items-center  '>
                        <input className='border border-zinc-300 p-3 h-full w-full 
                     text-black rounded dark:border-zinc-300 dark:bg-neutral-500 dark:text-white focus:outline-none focus:ring focus:border-blue-500' placeholder='Search...' type="text" onChange={(e) => table.setGlobalFilter(e.target.value)} value={filtering} />
                    </div>
                    {/* increase the pl- to adjust the left side padding  */}
                    <div className='pl-[550px]' >
                        <button onClick={handleButtonClick} ><LuUserPlus color='blue' size={22} /></button>
                    </div>


                </div>
                {message.text && (
                    <p className={`mt-4 text-center ${message.type === 'success' ? 'text-red-500' : 'text-red-500'}`}>
                        {message.text}
                    </p>)}
            </div>

            <div className="rounded-sm border border-stroke bg-white px-5 pt-6 pb-2.5 shadow-default dark:border-strokedark dark:bg-boxdark sm:px-7.5 xl:pb-1">
                <div className="max-w-full overflow-x-auto">
                    <table className="w-full table-auto">
                        <thead >
                            {table.getHeaderGroups().map((headerGroup) => (
                                <tr className="bg-slate-100 text-left   dark:bg-meta-4" key={headerGroup.id}>
                                    {headerGroup.headers.map(header =>
                                        <th className="  min-w-[220px] py-4 px-4  font-medium text-black dark:text-white xl:  pl-11" key={header.id} onClick={header.column.getToggleSortingHandler()}>
                                            <div className='flex items-center '>
                                                {header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}
                                                <span className='material-symbols-outlined' style={{ cursor: 'pointer', paddingTop: '0px', paddingLeft: '5px' }} >
                                                    unfold_more

                                                    {
                                                        { asc: ' ', desc: '  ', }
                                                        [header.column.getIsSorted() ?? null]
                                                    }
                                                </span>
                                            </div>
                                        </th>
                                    )}

                                    <th className="  min-w-[220px] py-4 px-4  font-medium text-black dark:text-whitexl:  pl-11 " >  Actions</th>

                                </tr>
                            ))}
                        </thead>
                        <tbody>
                            {table.getRowModel().rows.map(row => (
                                <tr key={row.id}>
                                    {row.getVisibleCells().map(cell => (

                                        <td className="border-b border-[#eee] py-5 px-4 pl-9 dark:border-strokedark xl:pl-11" key={cell.id}>
                                            <p className="font-normal text-black dark:text-white" >{flexRender(cell.column.columnDef.cell, cell.getContext())} </p>

                                        </td>
                                    ))}
                                    <td className="border-b border-[#eee] py-5 px-4 pl-9  dark:border-strokedark xl:pl-11">
                                        < button className='px-2' onClick={() => handleEdit(row.original._id)} title='Edit User'> <LuFileEdit color='green' size={22} /> </button>
                                        < button className='px-2' onClick={() => handleApiCredential(row.original._id)} title=' API Credential'>
                                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
                                                fill="none" stroke="green" stroke-width="2"
                                                stroke-linecap="round" stroke-linejoin="round"
                                                class="lucide lucide-user-pen"><path d="M11.5 15H7a4 4 0 0 0-4 4v2" />
                                                <path d="M21.378 16.626a1 1 0 0 0-3.004-3.004l-4.01 4.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z" />
                                                <circle cx="10" cy="7" r="4" />
                                            </svg>
                                        </button>
                                        < button className='px-2' onClick={() => handleDelete(row.original._id)} title='Delete User'> <LuTrash2 color='red' size={22} /></button>
                                        {/* < button className='px-2' onClick={() => handleEdit(row.original._id) } onClick={handleButtonClick}> <LuFileEdit color='green' size={22} /> </button> */}

                                    </td>

                                </tr>
                            ))}

                        </tbody>
                    </table>
                </div>

            </div>
            <div className="flex items-center  justify-center  rounded-sm border border-stroke bg-white shadow-default dark:border-strokedark dark:bg-boxdark" >
                <div className="p-4 sm:p-4 xl:p-5  ">
                    <nav >
                        <ul className="flex flex-wrap items-center gap-2 ">
                            <li>
                                <button className={!table.getCanPreviousPage() ? ' flex items-center justify-center rounded  px-3 py-1.5 text-xs font-medium text-black' : 'flex items-center justify-center rounded bg-[#EDEFF1] px-3 py-1.5 text-xs font-medium text-black hover:bg-primary hover:text-white dark:bg-graydark dark:text-white dark:hover:bg-primary dark:hover:text-white'} disabled={pageIndex === 0} onClick={() => setPageIndex(0)}  >First</button>
                            </li>
                            <li>
                                <button className={!table.getCanPreviousPage() ? ' flex items-center justify-center rounded px-3 py-1.5 text-xs font-medium text-black' : 'flex items-center justify-center rounded bg-[#EDEFF1] px-3 py-1.5 text-xs font-medium text-black hover:bg-primary hover:text-white dark:bg-graydark dark:text-white dark:hover:bg-primary dark:hover:text-white'} disabled={pageIndex === 0} onClick={() => setPageIndex(pageIndex - 1)} >Previous</button>
                            </li>
                            <div>
                                <strong>{pageIndex + 1} of {pageCount}</strong>
                            </div>
                            <li>
                                <button className={!table.getCanNextPage() ? ' flex items-center justify-center rounded px-3 py-1.5 text-xs font-medium text-black' : 'flex items-center justify-center rounded bg-[#EDEFF1] px-3 py-1.5 text-xs font-medium text-black hover:bg-primary hover:text-white dark:bg-graydark dark:text-white dark:hover:bg-primary dark:hover:text-white'} disabled={pageIndex + 1 >= pageCount} onClick={() => setPageIndex(pageIndex + 1)} >Next</button>
                            </li>
                            <li>
                                <button className={!table.getCanNextPage() ? ' flex items-center justify-center rounded px-3 py-1.5 text-xs font-medium text-black' : 'flex items-center justify-center rounded bg-[#EDEFF1] px-3 py-1.5 text-xs font-medium text-black hover:bg-primary hover:text-white dark:bg-graydark dark:text-white dark:hover:bg-primary dark:hover:text-white'} disabled={pageIndex + 1 >= pageCount} onClick={() => setPageIndex(pageCount - 1)} >Last</button>
                            </li>
                            {/* <li className='ml-2' >
                                <input className='border border-gray-400 p-0.5 h-6 w-10' min={1} max={table.getPageCount()} defaultValue={table.getState().pagination.pageIndex + 1} type="number" onChange={(e) => table.setPageIndex(Number(e.target.value) - 1)} />
                            </li> */}
                            <li className="ml-2">
                                <input
                                    className="border border-gray-400 p-0.5 h-6 w-10"
                                    min={1}
                                    max={pageCount}
                                    defaultValue={pageIndex + 1}
                                    type="number"
                                    onChange={(e) => setPageIndex(Number(e.target.value) - 1)}
                                />
                            </li>

                        </ul>
                    </nav>
                </div>
            </div>

        </>
    );
}

export default User
