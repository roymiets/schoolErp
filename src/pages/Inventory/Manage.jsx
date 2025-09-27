import React, { useEffect, useState } from 'react';
import Breadcrumb from '../../components/Breadcrumbs/Breadcrumb';
import DynamicTable from '../../components/DynamicTable';
import { useCart } from '../../components/Header/CartContext';
import { LuChevronRight, LuChevronDown, } from "react-icons/lu";
import { Route } from 'react-router-dom';
import { useInventory } from './InventoryContext';
// Access the base API URL from the environment variable
const apiUrl = import.meta.env.VITE_API_URL;

// Define the full API URLs by concatenating apiUrl with the specific endpoint paths
const ORDER_URL = `${apiUrl}/api/v1/order`;
const INVENTORY_URL = `${apiUrl}/api/v1/inventory`;

function Manage() {
    const { addToCart, addToCartV2, removeItem } = useCart();
    const [data, setData] = useState([]);
    const [totalItems, setTotalItems] = useState(0);
    const [page, setPage] = useState(0);
    const [pageSize, setPageSize] = useState(10);
    const [routes, setRoutes] = useState('');
    const [route] = useState(['Set Route', 'Set Failover Route']);
    const { selectedIds, handleSelect, handleOrderDetails } = useInventory();
    const[message, setMessage] = useState('');  
    const [isAnySelected, setIsAnySelected] = useState(false);


    useEffect(() => {

        const fetchData = async () => {
            try {
                const response = await fetch(`${ORDER_URL}/manage?page=${page+1}&limit=${pageSize}`, {
                    method: 'GET',
                    headers: { 'Content-Type': 'application/json' },
                    credentials: 'include', // Include cookies in the request
                });

                if (!response.ok) {
                    throw new Error('Failed to fetch data');
                }
                const result = await response.json();
                console.log(result)

                setData(result.orders);
                console.log(result)
                console.log(page)
                
                
                setTotalItems(result.totalRecords);

            } catch (error) {
                console.error('Error fetching data:', error);
            }
        };
        fetchData();

    }, [page,setPage ]);

    const changeStatus = async( orderId) => {
        try {
            const response = await fetch(`${ORDER_URL}/changeStatus`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                credentials: 'include',
                body: JSON.stringify({ orderId }),
            });

            if (!response.ok) {
                throw new Error(response.status === 404 ? 'Order not found.' : 'Failed to change order status');
            }

            const result = await response.json();
            console.log(result);
            return result.newStatus;
            
        } catch (error) {
            console.error('Delete order error:', error);
            throw error;
        }
    };

    const handleChangeStatus = async (order) => {
        try {
            console.log("order" , order)
          const newStatus =  await changeStatus(order.orderId);
            setData(prevOrders => prevOrders.map(o =>
                o.orderId === order.orderId ? { ...o, inventoryId: { ...o.inventoryId, status: newStatus } } : o
            ))
            setMessage('Order Status changed successfully.');
            
        } catch (error) {
            setMessage(error.message);

        }
    };

    const handleToggleCart = async (item, action) => {
        try {
            const response = await fetch(`${INVENTORY_URL}/toggleitemblock`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', },
                credentials: 'include',
                body: JSON.stringify({ inventory_id: item, action }),
            });

            const result = await response.json();
            console.log('API Response:', result); // Log the API response

            if (response.ok && result.success) {
                if (action === 'block') {
                    addToCart(item);
                    setData(prevData => {
                        const newData = prevData.map(d => d.did === item.did ? { ...d, isPurchased: true, purchasedBy: 'currentUserId' } : d);
                        console.log('Updated Data after Block:', newData); // Log the updated data
                        return newData;
                    });
                } else if (action === 'unblock') {
                    removeItem(item._id);
                    setData(prevData => {
                        const newData = prevData.map(d => d.did === item.did ? { ...d, isPurchased: false, purchasedBy: null } : d);
                        console.log('Updated Data after Unblock:', newData); // Log the updated data
                        return newData;
                    });
                }
            } else {
                console.error('Error:', result.message);
            }
        } catch (error) {
            console.error(`Error ${action}ing item:`, error);
        }
    };

    const delOrder = async (orderId) => {
        try {
            const response = await fetch(`${ORDER_URL}/delete`, {
                method: 'DELETE',
                headers: { 'Content-Type': 'application/json' },
                credentials: 'include',
                body: JSON.stringify({ orderId }),
            });

            if (!response.ok) {
                throw new Error(response.status === 404 ? 'Order not found.' : 'Failed to delete order');
            }

            const result = await response.json();
            console.log(result.message);
            return result.order;
        } catch (error) {
            console.error('Delete order error:', error);
            throw error;
        }
    };

    const handleDeleteOrder = async (order) => {
        try {
            console.log(order)
            await delOrder(order.orderId);

            // alert('Order deleted successfully.');
            setMessage('Order deleted successfully.');


            setData(prevOrders => prevOrders.filter(item => item.orderId !== order.orderId));
            setTotalItems(totalItems => totalItems - 1);
        } catch (error) {
            // alert(error.message);
            setMessage(error.message);

        }
    };


    // Table Columns Configuration
    const columns = [
        {
            id: 'select',
            header: ({ table }) => (
                <input type="checkbox" checked={table.getIsAllRowsSelected()} onChange={table.getToggleAllRowsSelectedHandler()} />
            ),
            cell: ({ row }) => (
                <div className='flex items-center gap-3 ' >
                    <input
                        type="checkbox"
                        checked={row.getIsSelected()}
                        disabled={!row.getCanSelect()}
                        onChange={row.getToggleSelectedHandler()}

                    />
                    {/* <button className='p-0.5 bg-gray rounded' onClick={() => row.toggleExpanded()} >

                    <span style={{ cursor: 'pointer' }}>
                        {row.getIsExpanded() ? <LuChevronDown /> : <LuChevronRight />}
                    </span>
                </button> */}
                </div>
            ),
        },
        { header: 'DID', accessorKey: 'inventoryId.did' },
        { header: 'Region', accessorKey: 'inventoryId.region' },
        { header: 'Provider', accessorKey: 'inventoryId.provider' },
        { header: 'Status', accessorKey: 'inventoryId.status', cell: ({ row }) => {
            const status = row.original.inventoryId.status;
            const cellStyle = {
                backgroundColor: status === 'Active' ? '#90EE90' : '#FF9999', 
                color: '#1E293B',
                 
                borderRadius: '3px',
              fontSize: '0.85rem', // Slightly smaller font for a compact look
              display: 'inline-block', // Keeps background close to text size
              textAlign: 'center',
              lineHeight: '1',
              padding: '2px 4px',
            
            };
            return (
                <div style={cellStyle}>
                    {status}
                </div>
            );
        } },
        // { header: 'Price', accessorKey: 'Price' },
        { header: 'Route', accessorKey: 'route' },
        {
            id: 'actions',
            header: 'Actions',
            cell: ({ row }) =>
            ( 
                <div className='flex items-center gap-2'>
                    { 
                    row.original.inventoryId.isPurchased && row.original.inventoryId.purchasedBy !== 'currentUserId' &&
                    row.index!==0 || data.length==1? (
                        <button  disabled={isAnySelected} className= {`${isAnySelected ? 'opacity-50 cursor-not-allowed' : 'hover:bg-red-600'}flex items-center justify-center rounded bg-red-500 px-3 py-1.5 text-xs font-medium text-white hover:bg-red-600 hover:text-white`} onClick={() => handleDeleteOrder(row.original)}>
                            remove
                        </button>
                    ) : (
                        <span className='flex items-center justify-center rounded-3xl bg-blue-500 px-3 py-1.5 text-xs font-medium text-white hover:bg-blue-600 hover:text-white' >
                            Primary
                        </span>
                    )}
                    {
                        row.original.inventoryId.status === 'Active' ? (<button disabled={isAnySelected} className={`${isAnySelected ? 'opacity-50 cursor-not-allowed' : 'hover:bg-red-600'}flex items-center justify-center rounded bg-red-500 px-3 py-1.5 text-xs font-medium text-white hover:bg-red-600 hover:text-white`} onClick={() => handleChangeStatus(row.original)}
                        >Inactive</button>)
                            : (<button disabled={isAnySelected} className={`${isAnySelected ? 'opacity-50 cursor-not-allowed' : 'hover:bg-blue-600'}flex items-center justify-center rounded bg-blue-500 px-3 py-1.5 text-xs font-medium text-white hover:bg-blue-600 hover:text-white`} onClick={() => handleChangeStatus(row.original)}>
                                Active</button>)
                    }
                </div>
            ),
        },
    ];


    // Handle search input from the table component
    const handleSearch = (searchValue) => {
        setSearchTerm(searchValue);  // Update search term and trigger data fetching
    };

    // Handle the dynamic button click (could be used for adding a new item, etc.)

    const handleAddSelectedToCart = (selectedRows) => {
        addToCartV2(selectedRows);
    };

    const handleAddSelectedToInventroy = (selectedRows) => {

        console.log("selected row ", selectedRows)
        handleOrderDetails(selectedRows);
        const selectedIds = selectedRows.map(row => row.orderId);
        console.log("event id2", selectedIds)
        handleSelect(selectedIds);
    };
    // const handleAddSelectedToInventroy = (selectedRows) => {

    //     handleSelect(selectedRows);
    // };

    const exportConfig = {
        
        excludedColumns: ['select', 'actions'], // Columns to exclude during export
        fileName: 'MyData.csv',
    };

    useEffect(() => {
     
        const timer = setTimeout(() => {
          setMessage(""); 
        }, 2000);
    
        return () => clearTimeout(timer);
      }, [message]);
     
      const handleSelectionChange = (selectedRows) => {
        setIsAnySelected(selectedRows.length > 0);
    };

    return (
        <>
            <Breadcrumb pageName="Manage" />
            {message && <div className="p-4 mb-4 text-sm text-red-800 rounded-lg bg-red-50 dark:bg-gray-800 dark:text-red-400  transition-transform duration-500 ease-in-out translate-y-0">{message} </div> }
            <DynamicTable
                columns={columns}
                data={data}
                totalItems={totalItems}
                page={page}
                pageSize={pageSize}
                onPageChange={setPage}
                onPageSizeChange={setPageSize}
                // rowActions={rowActions}  // Dynamic row actions
                topButtonLabel="Add to Cart"
                // onTopButtonClick={handleAddSelectedToCart}
                onTopButtonClick2={handleAddSelectedToInventroy}
                exportConfig={exportConfig}
                route={route}
                setRoutes={setRoutes}
                routes={routes}
                Errormessage={message}
                onSelectionChange={handleSelectionChange}

            />
        </>
    );
}

export default Manage;
