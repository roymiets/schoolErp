import React from 'react'
import { useEffect, useState } from 'react';
import Breadcrumb from '../components/Breadcrumbs/Breadcrumb';
import DynamicTable from '../components/DynamicTable';
// Access the base API URL from the environment variable
const apiUrl = import.meta.env.VITE_API_URL;

// Define the full API URLs by concatenating apiUrl with the specific endpoint paths
const ORDER_URL = `${apiUrl}/api/v1/order`;
const INVENTORY_URL = `${apiUrl}/api/v1/inventory`;

function Archive() {
  const [data, setData] = useState([]);
  const [totalItems, setTotalItems] = useState(0);
  const [page, setPage] = useState(0);
  const [pageSize, setPageSize] = useState(10);
  const [message, setMessage] = useState('');
  const [isAnySelected, setIsAnySelected] = useState(false);

  useEffect(() => {

    const fetchData = async () => {
        try {
            const response = await fetch(`${ORDER_URL}/deletedOrder?page=${page+1}&limit=${pageSize}`, {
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
          
            setTotalItems(result.totalRecords);
            
        } catch (error) {
            console.error('Error fetching data:', error);
        }
    };
    fetchData();

}, [page, setPage, setPageSize]);

const restoreOrder = async (orderId) => {
  try {
      const response = await fetch(`${ORDER_URL}/restore`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          credentials: 'include',
          body: JSON.stringify({ orderId }),
      });

      if (!response.ok) {
          throw new Error(response.status === 404 ? 'Order not found.' : 'Failed to restore order');
      }

      const result = await response.json();
      console.log(result.message);
      return result.order;
  } catch (error) {
      console.error('restore order error:', error);
      throw error;
  }
};
  
const handleRestore = async (order) => {
  try {
    console.log(order)
      await restoreOrder(order.orderId);

      // alert('Order restored successfully.');
      setMessage('Order restored successfully.');


      setData(prevOrders => prevOrders.filter(item => item.orderId !== order.orderId));
      setTotalItems(totalItems => totalItems - 1);
  } catch (error) {
      // alert(error.message);
      setMessage(error.message);
  }
};
  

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
          

        </div>
      ),
    },
    { header: 'DID', accessorKey: 'inventoryId.did' },

    { header: 'Region', accessorKey: 'inventoryId.region' },
    { header: 'Provider', accessorKey: 'inventoryId.provider' },
  
    { header: 'Route', accessorKey: 'route' },
    {
      id: 'actions',
      header: 'Actions',
      cell: ({ row }) =>
      (
        <div className='flex items-center gap-2'>
          {row.original.inventoryId ? (
            <button disabled={isAnySelected}  className={`${isAnySelected ? 'opacity-50 cursor-not-allowed' : 'hover:bg-blue-600'}flex items-center justify-center rounded bg-blue-500 px-3 py-1.5 text-xs font-medium text-white hover:bg-blue-600 hover:text-white`} onClick={() => handleRestore(row.original)}>
              Restore
            </button>
            
          ) : (
            <button className='flex items-center justify-center rounded bg-red-500 px-3 py-1.5 text-xs font-medium text-white hover:bg-red-600 hover:text-white'>
              something went wrong
            </button>
          )}
        </div>
      ),
    },
  ];


  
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
    <Breadcrumb pageName="Archive" />
    {message && <div className="p-4 mb-4 text-sm text-blue-800 rounded-lg bg-blue-50 dark:bg-gray-800 dark:text-blue-400 transition-transform duration-500 ease-in-out translate-y-0">{message} </div> }
    <DynamicTable
        columns={columns}
        data={data}
        totalItems={totalItems}
        page={page}
        pageSize={pageSize}
        onPageChange={setPage}
        onPageSizeChange={setPageSize}
        // rowActions={rowActions}  // Dynamic row actions
        // topButtonLabel="Add to Cart"
        // onTopButtonClick={handleAddSelectedToCart}
        // onTopButtonClick2={handleAddSelectedToInventroy}
        exportConfig={exportConfig}
        onSelectionChange={handleSelectionChange}
        // route={route}
        // setRoutes={setRoutes}
        // routes={routes}
        
    />
</>
  )
}

export default Archive