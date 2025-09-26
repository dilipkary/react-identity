
import React, { useEffect, useState } from 'react';
import {
	Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TablePagination, TextField, Paper, Typography,
} from '@mui/material';
import { getRoles } from './api';

const RolesTable: React.FC = () => {
	const [roles, setRoles] = useState<any[]>([]);
	const [total, setTotal] = useState(0);
	const [page, setPage] = useState(0);
	const [rowsPerPage, setRowsPerPage] = useState(10);
	const [search, setSearch] = useState('');
	const [loading, setLoading] = useState(false);

	const fetchRoles = async () => {
		setLoading(true);
		try {
			const data = await getRoles({ page: page + 1, pageSize: rowsPerPage, search });
			setRoles(data.roles || data.items || data || []);
			setTotal(data.totalCount || (data.roles ? data.roles.length : (data.items ? data.items.length : data.length || 0)));
		} catch (err) {
			setRoles([]);
			setTotal(0);
		} finally {
			setLoading(false);
		}
	};

	useEffect(() => {
		fetchRoles();
	}, [page, rowsPerPage, search]);

	const handleChangePage = (_: any, newPage: number) => setPage(newPage);
	const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
		setRowsPerPage(parseInt(event.target.value, 10));
		setPage(0);
	};
	const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
		setSearch(event.target.value);
		setPage(0);
	};

	return (
		<Paper sx={{ p: 2 }}>
			<Typography variant="h5" color="primary" gutterBottom>Roles</Typography>
			<TextField label="Search Roles" value={search} onChange={handleSearchChange} fullWidth sx={{ mb: 2 }} />
			<TableContainer>
				<Table>
					<TableHead>
						<TableRow>
							<TableCell>Role Name</TableCell>
							<TableCell>Description</TableCell>
						</TableRow>
					</TableHead>
					<TableBody>
						{loading ? (
							<TableRow><TableCell colSpan={2}>Loading...</TableCell></TableRow>
						) : roles.length === 0 ? (
							<TableRow><TableCell colSpan={2}>No roles found.</TableCell></TableRow>
						) : (
							roles.map((role) => (
								<TableRow key={role.id || role.name}>
									<TableCell>{role.name || 'No name'}</TableCell>
									<TableCell>{role.description || 'N/A'}</TableCell>
								</TableRow>
							))
						)}
					</TableBody>
				</Table>
			</TableContainer>
			<TablePagination
				component="div"
				count={total}
				page={page}
				onPageChange={handleChangePage}
				rowsPerPage={rowsPerPage}
				onRowsPerPageChange={handleChangeRowsPerPage}
			/>
		</Paper>
	);
};

export default RolesTable;
