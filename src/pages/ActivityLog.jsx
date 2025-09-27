import Breadcrumb from '../components/Breadcrumbs/Breadcrumb';
import React, { useMemo, useState, useEffect } from 'react';
import DynamicTable from '../components/DynamicTable';
// Access the base API URL from the environment variable
const apiUrl = import.meta.env.VITE_API_URL;

// Define the full API URLs by concatenating apiUrl with the specific endpoint paths
const USER_URL = `${apiUrl}/api/v1/user`;
class ErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false };
    }

    static getDerivedStateFromError(error) {
        return { hasError: true };
    }

    componentDidCatch(error, errorInfo) {
        console.error("Error caught by ErrorBoundary: ", error, errorInfo);
    }

    render() {
        if (this.state.hasError) {
            return <h1>Something went wrong.</h1>;
        }

        return this.props.children;
    }
}

const ActivityLog = () => {

    const [data, setData] = useState([]);
    const [totalItems, setTotalItems] = useState(0);
    const [page, setPage] = useState(0);
    const [pageSize, setPageSize] = useState(10);
    useEffect(() => {
        const fetchData = async () => {
            try {

                const response = await fetch(`${USER_URL}/activity/?page=${page}&limit=${pageSize}`, {
                    method: 'GET',
                    headers: { 'Content-Type': 'application/json' },
                    credentials: 'include',
                });

                const data = await response.json();
                console.log(data.data.activity)
                console.log(data.data.totalRecords)
                if (data.message) {
                    // const activityArray = Object.values(data.data.activity);
                    // console.log(activityArray)
                    // setData(activityArray);
                    setData(data.data.activity);
                    setTotalItems(data.data.totalRecords);
                }




            } catch (error) {
                console.error('Error fetching data:', error);
            }
        };

        fetchData();
    }, [page, pageSize]);

    const columns = useMemo(() => [
        // {
        //     id: 'select',
        //     header: ({ table }) => (
        //         <input type="checkbox" checked={table.getIsAllRowsSelected()} onChange={table.getToggleAllRowsSelectedHandler()} />
        //     ),
        //     cell: ({ row }) => (
        //         <input
        //             type="checkbox"
        //             checked={row.getIsSelected()}
        //             disabled={!row.getCanSelect()}
        //             onChange={row.getToggleSelectedHandler()}
        //         />
        //     ),
        // },
        { header: ' ActivityID', accessorKey: '_id' },
        { header: 'Action', accessorKey: 'action' },
        { header: 'Description', accessorKey: 'description' },
        { header: 'Created At', accessorKey: 'createdAt' },


        // {
        //     id: 'actions',
        //     header: 'Actions',
        //     cell: ({ row }) => (
        //         <button className='flex items-center justify-center rounded bg-blue-500 px-3 py-1.5 text-xs font-medium text-white hover:bg-blue-600 hover:text-white dark:bg-graydark dark:text-white dark:hover:bg-blue-500 dark:hover:text-white active:text-white active:bg-blue-600 active:border-blue-600 active:ring active:ring-blue-100' onClick={() => handleDownloadInvoice(row.original._id)} >
        //             Download Invoice
        //         </button>
        //     ),
        // },
    ], []);




    return (
        <>
            <Breadcrumb pageName="Activity Log" />
            <ErrorBoundary>
                <DynamicTable
                    data={data}
                    columns={columns}
                    totalItems={totalItems}
                    page={page}
                    pageSize={pageSize}
                    onPageChange={setPage}
                    onPageSizeChange={setPageSize}
                />
            </ErrorBoundary>
        </>
    );
}
export default ActivityLog;