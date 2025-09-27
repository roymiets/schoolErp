import React, { useMemo, useState, useEffect } from 'react';
import Breadcrumb from '../components/Breadcrumbs/Breadcrumb';
import DynamicTable from '../components/DynamicTable';

const apiUrl = import.meta.env.VITE_API_URL;
const transaction_URL = `${apiUrl}/api/v1/transaction`;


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

const Transaction = () => {
    const currentYear = new Date().getFullYear().toString();
    const currentMonth = new Date().toLocaleString('default', { month: 'long' });
    const [data, setData] = useState([]);
    const [totalItems, setTotalItems] = useState(0);
    const [page, setPage] = useState(0);
    const [pageSize, setPageSize] = useState(10);
    const [selectedYear, setSelectedYear] = useState(currentYear);
    const [selectedMonth, setSelectedMonth] = useState(currentMonth);

    useEffect(() => {
        const fetchData = async () => {
            try {
                console.log("transaction api call");
                const response = await fetch(`${transaction_URL}/all?page=${page}&limit=${pageSize}&year=${selectedYear}&month=${selectedMonth}`, {
                    method: 'GET',
                    headers: { 'Content-Type': 'application/json' },
                    credentials: 'include',
                });

                if (!response.ok) throw new Error('Failed to fetch data');

                const result = await response.json();
                console.log(result);
                setData(result.data.transaction);
                setTotalItems(result.data.totalRecords);
            } catch (error) {
                console.error('Error fetching data:', error);
            }
        };
        if (selectedYear && selectedMonth) {
            fetchData();
        }
    }, [page, pageSize, selectedYear, selectedMonth]);

    const years = ['2024', '2023', '2022', '2021', '2020'];
    const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

    const columns = useMemo(() => [
        {
            id: 'select',
            header: ({ table }) => (
                <input type="checkbox" checked={table.getIsAllRowsSelected()} onChange={table.getToggleAllRowsSelectedHandler()} />
            ),
            cell: ({ row }) => (
                <input
                    type="checkbox"
                    checked={row.getIsSelected()}
                    disabled={!row.getCanSelect()}
                    onChange={row.getToggleSelectedHandler()}
                />
            ),
        },
        { header: 'Transaction ID', accessorKey: '_id' },
        { header: 'description', accessorKey: 'description' },
        { header: 'Date', accessorKey: 'transactionAt' },
        { header: 'Total Amount', accessorKey: 'amount' },
        { header: 'Fees', accessorKey: 'fees' },
    ], []);

    return (
        <>
            <Breadcrumb pageName="Transaction" />
            <div className="mb-4 flex flex-wrap gap-4">
                {/* Year Filter */}
                <div>
                    <label className="block mb-2 text-sm font-medium text-gray-700">Year</label>
                    <div className="flex gap-2 flex-wrap border-spacing-0">
                        {years.map((year) => (
                            <button
                                key={year}
                                onClick={() => setSelectedYear(year)}
                                className={`px-4 py-2 text-sm rounded ${selectedYear === year ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-800 hover:bg-blue-100'}`}
                            >
                                {year}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Month Filter */}
                <div>
                    <label className="block mb-2 text-sm font-medium text-gray-700">Month</label>
                    <div className="flex gap-2 flex-wrap">
                        {months.map((month) => (
                            <button
                                key={month}
                                onClick={() => setSelectedMonth(month)}
                                className={`px-4 py-2 text-sm rounded ${selectedMonth === month ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-800 hover:bg-blue-100'}`}
                            >
                                {month}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            <ErrorBoundary>
                <DynamicTable
                    columns={columns}
                    data={data}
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

export default Transaction;
