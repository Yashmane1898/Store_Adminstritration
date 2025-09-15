import React, { useEffect, useState } from "react";
import { TextField, Table, TableBody, TableCell, TableHead, TableRow } from "@mui/material";
import axios from "axios";

const UserList = () => {
  const [users, setUsers] = useState([]);
  const [filters, setFilters] = useState({ name: "", email: "", address: "", role: "" });

  const fetchUsers = async () => {
    const params = {};
    Object.keys(filters).forEach(key => {
      if (filters[key]) params[key] = filters[key];
    });
    const res = await axios.get("http://localhost:5000/api/admin/users", { params });
    setUsers(res.data);
  };

  useEffect(() => { fetchUsers(); }, []);

  return (
    <>
      <h3>Users</h3>
      {["name", "email", "address", "role"].map(field => (
        <TextField key={field} label={field} name={field} onChange={(e) => setFilters({ ...filters, [field]: e.target.value })} />
      ))}
      <button onClick={fetchUsers}>Apply Filters</button>

      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Name</TableCell><TableCell>Email</TableCell><TableCell>Address</TableCell><TableCell>Role</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {users.map(u => (
            <TableRow key={u.id}>
              <TableCell>{u.name}</TableCell>
              <TableCell>{u.email}</TableCell>
              <TableCell>{u.address}</TableCell>
              <TableCell>{u.role}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </>
  );
};

export default UserList;
