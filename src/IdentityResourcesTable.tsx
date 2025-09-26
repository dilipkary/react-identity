
import React, { useEffect, useState } from 'react';
import {
	Box,
	Table,
	TableBody,
	TableCell,
	TableContainer,
	TableHead,
	TableRow,
	TablePagination,
	TextField,
	Paper,
	Typography,
} from '@mui/material';
import { getIdentityResources } from './api';

const IdentityResourcesTable: React.FC = () => {
	const [resources, setResources] = useState<any[]>([]);
	const [total, setTotal] = useState(0);
	const [page, setPage] = useState(0);
	const [rowsPerPage, setRowsPerPage] = useState(10);
	const [search, setSearch] = useState('');
	const [loading, setLoading] = useState(false);

	const fetchResources = async () => {
		setLoading(true);
		try {
			// getIdentityResources does not support pagination/search by default, so filter client-side
			const data = await getIdentityResources();
			let filtered = data.identityResources || [];
			if (search) {
				filtered = filtered.filter((r: any) =>
					r.name?.toLowerCase().includes(search.toLowerCase())
				);
			}
			setTotal(filtered.length);
			setResources(filtered.slice(page * rowsPerPage, (page + 1) * rowsPerPage));
		} catch (err) {
			setResources([]);
			setTotal(0);
		} finally {
			setLoading(false);
		}
	};

	useEffect(() => {
		fetchResources();
	}, [page, rowsPerPage, search]);

	const handleChangePage = (_: any, newPage: number) => {
		setPage(newPage);
	};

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
			<Typography variant="h5" color="primary" gutterBottom>
				Identity Resources
			</Typography>
			<TextField
				label="Search Identity Resources"
				value={search}
				onChange={handleSearchChange}
				fullWidth
				sx={{ mb: 2 }}
			/>
			<TableContainer>
				<Table>
					<TableHead>
						<TableRow>
							<TableCell>Name</TableCell>
							<TableCell>Display Name</TableCell>
							<TableCell>Description</TableCell>
						</TableRow>
					</TableHead>
					<TableBody>
						{loading ? (
							<TableRow>
								<TableCell colSpan={3}>Loading...</TableCell>
							</TableRow>
						) : resources.length === 0 ? (
							<TableRow>
								<TableCell colSpan={3}>No identity resources found.</TableCell>
							</TableRow>
						) : (
							resources.map((r) => (
								<TableRow key={r.id || r.name}>
									<TableCell>{r.name || 'No name'}</TableCell>
									<TableCell>{r.displayName || 'N/A'}</TableCell>
									<TableCell>{r.description || 'N/A'}</TableCell>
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

export default IdentityResourcesTable;
