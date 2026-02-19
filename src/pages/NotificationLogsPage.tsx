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
import { useGetNotificationLogsQuery } from '../store/api/netsightApi';

export function NotificationLogsPage() {
  const { data, isLoading, error } = useGetNotificationLogsQuery();

  if (isLoading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight={320}>
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    const err = error as { status?: number; data?: { message?: string } };
    return (
      <Alert severity="error" sx={{ mt: 2 }}>
        {(err.data as { message?: string })?.message ?? 'Failed to load notification logs.'}
      </Alert>
    );
  }

  const logs = data?.data ?? [];

  return (
    <Box>
      <Typography variant="h5" gutterBottom>
        Notification Logs
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
        Total: {data?.count ?? 0}
      </Typography>
      <TableContainer component={Paper}>
        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell>ID</TableCell>
              <TableCell>Channel</TableCell>
              <TableCell>Recipient</TableCell>
              <TableCell>Type</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Sent At</TableCell>
              <TableCell>Created</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {logs.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} align="center">
                  No logs found
                </TableCell>
              </TableRow>
            ) : (
              logs.map((row) => (
                <TableRow key={row.id} hover>
                  <TableCell>{row.id}</TableCell>
                  <TableCell>{row.channel ?? '—'}</TableCell>
                  <TableCell>{row.recipient ?? '—'}</TableCell>
                  <TableCell>{row.notification_type ?? '—'}</TableCell>
                  <TableCell>
                    <Chip
                      label={row.status ?? '—'}
                      size="small"
                      color={row.status === 'sent' ? 'success' : 'default'}
                    />
                  </TableCell>
                  <TableCell>{row.sent_at ? new Date(row.sent_at).toLocaleString() : '—'}</TableCell>
                  <TableCell>{new Date(row.created_at).toLocaleString()}</TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
}
