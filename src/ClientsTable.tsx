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
  IconButton,
  TextField,
  Paper,
  Typography,
  Dialog,
  DialogTitle,
  DialogContent,
  Tabs,
  Tab,
  Button
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { getClients } from './api';

function TabPanel(props: any) {
  const { children, value, index, ...other } = props;
  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`client-tabpanel-${index}`}
      aria-labelledby={`client-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ p: 2 }}>{children}</Box>}
    </div>
  );
}

const ClientsTable: React.FC = () => {
  const [clients, setClients] = useState<any[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);
  const [editClient, setEditClient] = useState<any | null>(null);
  const [editTab, setEditTab] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);

  const fetchClients = async () => {
    setLoading(true);
    try {
      // Update getClients to accept pagination/search if needed
      const data = await getClients({ page: page + 1, pageSize: rowsPerPage, search });
      // Support both paginated and array response
      setClients(data.items || data.clients || data || []);
      setTotal(data.totalCount || (data.items ? data.items.length : (data.clients ? data.clients.length : data.length || 0)));
    } catch (err) {
      setClients([]);
      setTotal(0);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchClients();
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

  const handleEdit = (client: any) => {
    setEditClient(client);
    setEditTab(0);
    setModalOpen(true);
  };

  const handleDelete = (client: any) => {
    // TODO: Implement delete API call
    alert(`Delete client: ${client.clientId || client.id}`);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setEditClient(null);
  };

  return (
    <Paper sx={{ p: 2 }}>
      <Typography variant="h5" color="primary" gutterBottom>
        Clients
      </Typography>
      <TextField
        label="Search Clients"
        value={search}
        onChange={handleSearchChange}
        fullWidth
        sx={{ mb: 2 }}
      />
      <TableContainer>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Client Name</TableCell>
              <TableCell>Client ID</TableCell>
              <TableCell align="right">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={3}>Loading...</TableCell>
              </TableRow>
            ) : clients.length === 0 ? (
              <TableRow>
                <TableCell colSpan={3}>No clients found.</TableCell>
              </TableRow>
            ) : (
              clients.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((client) => (
                <TableRow key={client.clientId || client.id}>
                  <TableCell>{client.clientName || 'No name'}</TableCell>
                  <TableCell>{client.clientId || client.id}</TableCell>
                  <TableCell align="right">
                    <IconButton color="primary" onClick={() => handleEdit(client)}>
                      <EditIcon />
                    </IconButton>
                    <IconButton color="error" onClick={() => handleDelete(client)}>
                      <DeleteIcon />
                    </IconButton>
                  </TableCell>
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
      <Dialog open={modalOpen} onClose={handleCloseModal} maxWidth="md" fullWidth>
        <DialogTitle>Edit Client</DialogTitle>
        <DialogContent>
          <Tabs value={editTab} onChange={(_, v) => setEditTab(v)}>
            <Tab label="General" />
            <Tab label="Settings" />
            <Tab label="Scopes" />
            <Tab label="Secrets" />
            <Tab label="Advanced" />
          </Tabs>
          <TabPanel value={editTab} index={0}>
            {/* General settings for client */}
            <Typography>General settings for {editClient?.clientName}</Typography>
          </TabPanel>
          <TabPanel value={editTab} index={1}>
            {/* Client settings */}
            <Typography>Settings tab</Typography>
          </TabPanel>
          <TabPanel value={editTab} index={2}>
            {/* Scopes tab */}
            <Typography>Scopes tab</Typography>
          </TabPanel>
          <TabPanel value={editTab} index={3}>
            {/* Secrets tab */}
            <Typography>Secrets tab</Typography>
          </TabPanel>
          <TabPanel value={editTab} index={4}>
            {/* Advanced tab */}
            <Typography>Advanced tab</Typography>
          </TabPanel>
          <Box sx={{ mt: 2, display: 'flex', justifyContent: 'flex-end' }}>
            <Button onClick={handleCloseModal} color="secondary" variant="outlined">Cancel</Button>
            <Button color="primary" variant="contained" sx={{ ml: 2 }}>Save</Button>
          </Box>
        </DialogContent>
      </Dialog>
    </Paper>
  );
};

export default ClientsTable;
