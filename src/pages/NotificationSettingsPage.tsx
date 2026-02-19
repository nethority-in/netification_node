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
import { useGetNotificationSettingsQuery } from '../store/api/netsightApi';

export function NotificationSettingsPage() {
  const { data, isLoading, error } = useGetNotificationSettingsQuery();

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
        {(err.data as { message?: string })?.message ?? 'Failed to load notification settings.'}
      </Alert>
    );
  }

  const settings = data?.data ?? [];

  return (
    <Box>
      <Typography variant="h5" gutterBottom>
        Notification Settings
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
        Total: {data?.count ?? 0}
      </Typography>
      <TableContainer component={Paper}>
        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell>ID</TableCell>
              <TableCell>Type</TableCell>
              <TableCell>Active</TableCell>
              <TableCell>Email</TableCell>
              <TableCell>WhatsApp</TableCell>
              <TableCell>Last Sent</TableCell>
              <TableCell>Created</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {settings.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} align="center">
                  No settings found
                </TableCell>
              </TableRow>
            ) : (
              settings.map((row) => (
                <TableRow key={row.id} hover>
                  <TableCell>{row.id}</TableCell>
                  <TableCell>{row.notification_type ?? '—'}</TableCell>
                  <TableCell>
                    <Chip
                      label={row.is_active ? 'Yes' : 'No'}
                      size="small"
                      color={row.is_active ? 'success' : 'default'}
                    />
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={row.email_enabled ? 'Yes' : 'No'}
                      size="small"
                      color={row.email_enabled ? 'primary' : 'default'}
                    />
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={row.whatsapp_enabled ? 'Yes' : 'No'}
                      size="small"
                      color={row.whatsapp_enabled ? 'secondary' : 'default'}
                    />
                  </TableCell>
                  <TableCell>
                    {row.last_sent_at ? new Date(row.last_sent_at).toLocaleString() : '—'}
                  </TableCell>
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
