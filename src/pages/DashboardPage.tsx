import { Box, Paper, Typography, CircularProgress, Alert, Grid, Card, CardContent } from '@mui/material';
import {
  useGetNotificationLogsQuery,
  useGetNotificationSettingsQuery,
  useGetWidgetsQuery,
  useGetHealthQuery,
} from '../store/api/netsightApi';

export function DashboardPage() {
  const health = useGetHealthQuery();
  const logs = useGetNotificationLogsQuery();
  const settings = useGetNotificationSettingsQuery();
  const widgets = useGetWidgetsQuery();

  const loading = health.isLoading;
  const err = health.error;

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight={320}>
        <CircularProgress />
      </Box>
    );
  }

  if (err) {
    return (
      <Alert severity="warning">
        Backend not reachable. Start netsight_node (port 3001) and set VITE_AUTH_TOKEN in .env if required.
      </Alert>
    );
  }

  return (
    <Box>
      <Typography variant="h5" gutterBottom>
        NetSight Dashboard
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
        Backend: {health.data?.message ?? '—'}
      </Typography>
      <Grid container spacing={2}>
        <Grid item xs={12} sm={4}>
          <Card variant="outlined">
            <CardContent>
              <Typography color="text.secondary" gutterBottom>
                Notification Logs
              </Typography>
              <Typography variant="h4">
                {logs.data?.count ?? (logs.isLoading ? '…' : '—')}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={4}>
          <Card variant="outlined">
            <CardContent>
              <Typography color="text.secondary" gutterBottom>
                Notification Settings
              </Typography>
              <Typography variant="h4">
                {settings.data?.count ?? (settings.isLoading ? '…' : '—')}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={4}>
          <Card variant="outlined">
            <CardContent>
              <Typography color="text.secondary" gutterBottom>
                Widgets
              </Typography>
              <Typography variant="h4">
                {widgets.data?.count ?? (widgets.isLoading ? '…' : '—')}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}
