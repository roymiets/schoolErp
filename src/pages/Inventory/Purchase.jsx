import React, { useEffect, useState } from 'react';
import Breadcrumb from '../../components/Breadcrumbs/Breadcrumb';
import NewTable from '../../components/NewTable';
import { useCart } from '../../components/Header/CartContext';
import { LuChevronRight, LuChevronDown,LuPackagePlus, LuPackageMinus } from "react-icons/lu";
// Access the base API URL from the environment variable
const apiUrl = import.meta.env.VITE_API_URL;

// Define the full API URLs by concatenating apiUrl with the specific endpoint paths
const USER_URL = `${apiUrl}/api/v1/user`;
const INVENTORY_URL = `${apiUrl}/api/v1/inventory`;

const ORDER_URL = `${apiUrl}/api/v1/order`;

function Purchase() {
    const { addToCart, addToCartV2 } = useCart();
    const [data, setData] = useState([]);
    const [totalItems, setTotalItems] = useState(0);
    const [page, setPage] = useState(0);
    const [pageSize, setPageSize] = useState(10);
    const [startDigits, setStartDigits] = useState('');
  const [endDigits, setEndDigits] = useState('');
  const[containsValue, setContainsValue] = useState('');
  const[provider, setProvider] = useState('');
  const[providers, setProviders] = useState(['Vodafone', 'Airtel', 'TATA','Jio','BSNL']);
  const[region, setRegion] = useState('');
  const[regions, setRegions] = useState(['Bangalore','Hyderabad','Mumbai','Chennai','Delhi']);

  const [error, setError] = useState('');

  useEffect(() => {
     
    const timer = setTimeout(() => {
      setError(""); 
    }, 2000);
  
    return () => clearTimeout(timer);
  }, [error]);
  

 
   const handlePurchase = async (item) => {
    console.log('Purchasing item:', item);
    try {
        console.log('Purchasing item:', item);
       const response = await fetch(`${ORDER_URL}/purchase`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ productId: item._id, amount: item.price, }),

       });

       if (!response.ok) {
        throw new Error('Failed to fetch products');
      }
      

      const products = await response.json();
      setData(prevData => prevData.map(d => d.did === item.did ? { ...d, isPurchased: true } : d));

      // alert(`Product purchased successfully! Remaining balance: ${products.remainingBalance}`);
      setError(`Product purchased successfully! Remaining balance: ${products.remainingBalance}`);
       

    } catch (error) {
       
        console.error('Error purchasing product', error);
        // alert('Purchase failed. Check your wallet balance or try again later.');
        setError(error.message || 'Purchase failed. Check your wallet balance or try again later.');
    }
   };

    // const handleAddToCart = async (item) => {
    //     try {
    //         const response = await fetch(`${INVENTORY_URL}/block`, {
    //             method: 'POST',
    //             headers: { 'Content-Type': 'application/json' },
    //             credentials: 'include',
    //             body: JSON.stringify({ inventoryId: item.DID }),
    //         });

    //         if (!response.ok) throw new Error('Failed to block item');

    //         addToCart(item);
    //         setData(prevData => prevData.map(d => d.DID === item.DID ? { ...d, blocked: true } : d));
    //     } catch (error) {
    //         console.error('Error blocking item:', error);
    //     }
    // };

    // const handleRemoveFromCart = async (item) => {
    //     try {
    //         const response = await fetch(`${INVENTORY_URL}/checaavailability`, {
    //             method: 'POST',
    //             headers: { 'Content-Type': 'application/json' },
    //             credentials: 'include',
    //             body: JSON.stringify({ inventoryId: item.DID }),
    //         });

    //         if (!response.ok) throw new Error('Failed to check availability');

    //         removeFromCart(item);
    //         setData(prevData => prevData.map(d => d.DID === item.DID ? { ...d, blocked: false } : d));
    //     } catch (error) {
    //         console.error('Error checking availability:', error);
    //     }
    // };


    // Table Columns Configuration
    const columns = [
        // {
        //     id: 'select',
        //     header: ({ table }) => (
        //         <input type="checkbox" checked={table.getIsAllRowsSelected()} onChange={table.getToggleAllRowsSelectedHandler()} />
        //     ),
        //     header:' Expand',
        //     cell: ({ row }) => (
        //         <div className='flex items-center gap-3 ' >
        //             <input
        //                 type="checkbox"
        //                 checked={row.getIsSelected()}
        //                 disabled={!row.getCanSelect()}
        //                 onChange={row.getToggleSelectedHandler()}
        //             />
        //             <button className='p-0.5 bg-gray rounded' onClick={() => row.toggleExpanded()} >

        //                 <span style={{ cursor: 'pointer' }}>
        //                     {row.getIsExpanded() ? <LuChevronDown /> : <LuChevronRight />}
        //                 </span>
        //             </button>
        //         </div>
              
        //     ),
        // },
        { header: 'DID', accessorKey: 'did' },
        { header: 'Provider Name', accessorKey: 'provider' },
        { header: 'Region', accessorKey: 'region' },
        // { header: 'Status', accessorKey: 'status' },
          { header: 'Price', accessorKey: 'price' },
        // { header: 'Server IP', accessorKey: 'server_ip' },
        // {header:'isBlocked', accessorKey: 'blockedBy'},
        {
            id: 'actions',
            header: 'Actions',
            cell: ({ row }) => (
                <div className='flex items-center gap-2'>
                    {row.original.isPurchased && row.original.purchasedBy !== 'currentUserId' ? (
                        <button className='flex items-center justify-center rounded bg-red-500 px-3 py-1.5 text-xs font-medium text-white hover:bg-red-600 hover:text-white'>
                            Item is sold out
                        </button>
                    ) : (
                        <button className='flex items-center justify-center rounded bg-blue-500 px-3 py-1.5 text-xs font-medium text-white hover:bg-blue-600 hover:text-white' onClick={() => handlePurchase(row.original)}>
                            <LuPackagePlus size={15} />
                        </button>
                    )}
                </div>
            ),
        },
    ];

    // Dynamic Row Actions
    // const rowActions = [
    //     {
    //         label: 'Add to Cart',
    //         onClick: (rowData) => {
    //             addToCart(rowData);
    //         },
    //     },
    // ];

    // Handle search input from the table component
    const handleSearch = (searchValue) => {
        setSearchTerm(searchValue);  // Update search term and trigger data fetching
    };

    // Handle the dynamic button click (could be used for adding a new item, etc.)

    const handleAddSelectedToCart = (selectedRows) => {
        addToCartV2(selectedRows);
    };

    const exportConfig = {
        excludedColumns: ['select','actions' ], // Columns to exclude during export
        fileName: 'user_data.pdf',
      };

      
      const handleFilter = async (filters) => {

        try {
           
            const query = new URLSearchParams(filters).toString();
            console.log(query)
            const response = await fetch(`${INVENTORY_URL}/?${query}`,{
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                credentials: 'include',
            });
            const data = await response.json();
            setData(data);
            
            
        } catch (error) {
            // setError(error.message);
            setError(error.message);
        }
     
      };


      const fetchInventory = async () => { 
       
        try {
          let apiUrl = `${INVENTORY_URL}/?`;
          
          
          const response = await fetch(apiUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            credentials: 'include',
        });

          if (!response.ok) {
            throw new Error('Error fetching inventory data');
          }
    
          const data = await response.json();
          setData(data); 
          
          setError(''); 
        } catch (err) {
          setError(err.message); 
          
        }
      };
    
    
    


      const handleClearFilters = () => {
            setRegion('');
            setProvider('');
            setContainsValue('');
            setEndDigits('');
            setStartDigits('');
            handleFilter();

      };

      const handleRefresh=() =>{
        handleFilter();
      }

      useEffect(() => {
        handleFilter();     
    }, []);
   

    return (
        <>
          <Breadcrumb pageName="DID Purchase" />
      {error && <div className="p-4 mb-4 text-sm text-blue-800 rounded-lg bg-blue-50 dark:bg-gray-800 dark:text-blue-400 transition-transform duration-500 ease-in-out translate-y-0">{error}</div>}
            <NewTable
                columns={columns}
                data={data}
                totalItems={totalItems}
                page={page}
                pageSize={pageSize}
                onPageChange={setPage}
                onPageSizeChange={setPageSize}
                // rowActions={rowActions}  // Dynamic row actions
                topButtonLabel="Add to Cart"
                onTopButtonClick={handleAddSelectedToCart}
                exportConfig={exportConfig}
                startDigits={startDigits}
                endDigits={endDigits}
                setStartDigits={setStartDigits}
                setEndDigits={setEndDigits}
                containsValue={containsValue}
                setContainsValue={setContainsValue}
                provider={provider}
                setProvider={setProvider}
                region={region}
                setRegion={setRegion}
                providers={providers}
                regions={regions}
                onFilter={handleFilter}
                fetchInventory={fetchInventory}
                handleClearFilters={handleClearFilters}
                handleRefresh={handleRefresh}
            />
        </>
    );
}

export default Purchase;


