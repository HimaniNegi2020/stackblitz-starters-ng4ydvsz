'use client';

import Box from '@mui/material/Box';
import { DataGrid } from '@mui/x-data-grid';
import { useEffect, useMemo, useState } from 'react';

function useDebounceHook(value, delay) {
  const [debounceValue, setDebounceValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebounceValue(value);
    }, delay);

    return () => clearTimeout(timer);
  }, [value, delay]);

  return debounceValue;
}

export default function FilterUsers() {
  const [rows, setRows] = useState([]);
  const [searchText, setSearchText] = useState('');

  const debouncedSearch = useDebounceHook(searchText, 500);

  useEffect(() => {
    const fetchUserData = async () => {
      const response = await fetch(
        'https://jsonplaceholder.typicode.com/users'
      );
      const userData = await response.json();
      setRows(userData);
    };
    fetchUserData();
  }, []);

  const filteredRows = useMemo(() => {
    if (!debouncedSearch) return rows;

    return rows?.filter((row) =>
      Object.values(row)
        .join(' ')
        .toLowerCase()
        .includes(debouncedSearch.toLowerCase())
    );
  }, [rows, debouncedSearch]);

  const columns = [
    {
      field: 'id',
      headerName: 'Id',
      width: 150,
    },
    {
      field: 'name',
      headerName: 'Name',
      width: 250,
    },
    {
      field: 'email',
      headerName: 'Email',
      width: 250,
    },
    {
      field: 'phone',
      headerName: 'Phone',
      width: 250,
    },
  ];

  return (
    <>
      <h1>Users Listing :</h1>
      <Box>
        <input
          type="text"
          placeholder="Search User"
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          style={{ width: '300px', marginBottom: '10px', padding: '8px' }}
        />
        <DataGrid columns={columns} rows={filteredRows} />
      </Box>
    </>
  );
}
