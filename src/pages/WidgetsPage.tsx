import {
  Box,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  Chip,
  CircularProgress,
  Alert,
} from '@mui/material';
import { useGetWidgetsQuery } from '../store/api/netsightApi';

export function WidgetsPage() {
  const { data, isLoading, error } = useGetWidgetsQuery();

  if (isLoading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight={320}>
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    const err = error as { data?: { message?: string } };
    return (
      <Alert severity="error" sx={{ mt: 2 }}>
        {(err.data as { message?: string })?.message ?? 'Failed to load widgets.'}
      </Alert>
    );
  }

  const widgets = data?.data ?? [];

  return (
    <Box>
      <Typography variant="h5" gutterBottom>
        Widgets
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
        Total: {data?.count ?? 0}
      </Typography>
      <TableContainer component={Paper}>
        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell>ID</TableCell>
              <TableCell>Key</TableCell>
              <TableCell>Title</TableCell>
              <TableCell>Type</TableCell>
              <TableCell>Category</TableCell>
              <TableCell>Active</TableCell>
              <TableCell>Sort</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {widgets.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} align="center">
                  No widgets found
                </TableCell>
              </TableRow>
            ) : (
              widgets.map((row) => (
                <TableRow key={row.id} hover>
                  <TableCell>{row.id}</TableCell>
                  <TableCell>{row.key}</TableCell>
                  <TableCell>{row.title}</TableCell>
                  <TableCell>{row.type}</TableCell>
                  <TableCell>{row.category}</TableCell>
                  <TableCell>
                    <Chip
                      label={row.is_active ? 'Active' : 'Inactive'}
                      size="small"
                      color={row.is_active ? 'success' : 'default'}
                    />
                  </TableCell>
                  <TableCell>{row.sort_order}</TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
}
