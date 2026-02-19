import { useState } from 'react';
import {
  Box,
  Paper,
  Typography,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  TextField,
  Button,
  Alert,
  CircularProgress,
  Grid,
  Stack,
} from '@mui/material';
import {
  useGetWhatsAppTemplatesMetaQuery,
  useGetEmailTemplatesQuery,
  useSendWhatsAppTemplateMutation,
  useSendEmailTemplateMutation,
  type WhatsAppMetaTemplate,
} from '../store/api/netsightApi';

/** Get user-facing error message from RTK mutation error (backend returns { ok: false, error: { message } }). */
function getErrorMessage(err: unknown, fallback: string): string {
  if (err == null) return fallback;
  const o = err as { data?: { error?: { message?: string }; message?: string }; message?: string };
  if (typeof o.data?.error?.message === 'string') return o.data.error.message;
  if (typeof o.data?.message === 'string') return o.data.message;
  if (typeof o.message === 'string') return o.message;
  return fallback;
}

export function SendNotificationsPage() {
  const [whatsAppTemplate, setWhatsAppTemplate] = useState('');
  const [whatsAppPhone, setWhatsAppPhone] = useState('');
  const whatsAppLang = 'en';
  const [whatsAppMsg, setWhatsAppMsg] = useState<string | null>(null);

  const [emailTemplate, setEmailTemplate] = useState('');
  const [emailTo, setEmailTo] = useState('');
  const [emailMessage, setEmailMessage] = useState('');
  const [emailSubject, setEmailSubject] = useState('');

  const { data: whatsAppMeta, isLoading: loadingWhatsApp } = useGetWhatsAppTemplatesMetaQuery();
  const { data: emailTemplatesRes, isLoading: loadingEmail } = useGetEmailTemplatesQuery();
  const [sendWhatsApp, { isLoading: sendingWhatsApp, error: errWhatsApp, isSuccess: successWhatsApp, reset: resetWhatsApp }] =
    useSendWhatsAppTemplateMutation();
  const [sendEmail, { isLoading: sendingEmail, error: errEmail, isSuccess: successEmail, reset: resetEmail }] =
    useSendEmailTemplateMutation();

  // API returns { ok: true, data: { data: [ { name, status, ... } ] } } - array at .data.data
  const whatsAppPayload = whatsAppMeta as { ok?: boolean; data?: { data?: WhatsAppMetaTemplate[] } } | undefined;
  const metaArray: WhatsAppMetaTemplate[] = Array.isArray(whatsAppPayload?.data?.data)
    ? whatsAppPayload.data.data
    : [];
  const approvedTemplates = metaArray.filter((t) => String(t.status || '').toUpperCase() === 'APPROVED');
  // Email API returns { ok: true, data: { templates: string[], count } }; RTK result.data = that body
  const emailBody = emailTemplatesRes as { data?: { templates?: string[]; data?: { templates?: string[] } } } | undefined;
  const emailTemplates: string[] =
    Array.isArray(emailBody?.data?.templates)
      ? emailBody.data.templates
      : Array.isArray(emailBody?.data?.data?.templates)
        ? emailBody.data.data.templates
        : [];

  const handleSendWhatsApp = () => {
    if (!whatsAppTemplate.trim() || !whatsAppPhone.trim()) return;
    resetWhatsApp();
    const bodyVars =
      whatsAppMsg != null && whatsAppMsg.trim() !== ''
        ? whatsAppMsg
            .split(',')
            .map((s) => s.trim())
            .filter(Boolean)
        : [];
    sendWhatsApp({
      to: whatsAppPhone.trim(),
      templateName: whatsAppTemplate,
      languageCode: whatsAppLang || 'en',
      ...(bodyVars.length > 0 ? { components: { body: bodyVars } } : undefined),
    });
  };

  const handleSendEmail = () => {
    if (!emailTemplate.trim() || !emailTo.trim()) return;
    resetEmail();
    const templateVariables: Record<string, string> = {};
    if (emailSubject.trim()) templateVariables.subject = emailSubject.trim();
    if (emailMessage.trim()) templateVariables.message = emailMessage.trim();
    if (emailTemplate === 'simple_message') {
      templateVariables.senderName = 'NetSight';
      if (!templateVariables.message) templateVariables.message = 'Hello from NetSight.';
    }
    sendEmail({
      to: emailTo.trim(),
      templateName: emailTemplate,
      templateVariables: Object.keys(templateVariables).length > 0 ? templateVariables : undefined,
      ...(emailSubject.trim() ? { subject: emailSubject.trim() } : undefined),
    });
  };

  return (
    <Box>
      <Typography variant="h5" gutterBottom>
        Send Notifications
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
        Send WhatsApp messages using approved templates or emails using app templates.
      </Typography>

      <Grid container spacing={3}>
        {/* WhatsApp */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Paper variant="outlined" sx={{ p: 2 }}>
            <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Box component="span" sx={{ color: 'success.main' }}>WhatsApp</Box>
            </Typography>
            {loadingWhatsApp ? (
              <Stack direction="row" alignItems="center" spacing={1}>
                <CircularProgress size={20} />
                <Typography variant="body2">Loading approved templates…</Typography>
              </Stack>
            ) : (
              <>
                <FormControl fullWidth size="small" sx={{ mt: 1, mb: 1 }}>
                  <InputLabel>Template</InputLabel>
                  <Select
                    value={whatsAppTemplate}
                    label="Template"
                    onChange={(e) => setWhatsAppTemplate(e.target.value)}
                  >
                    <MenuItem value="">Select template</MenuItem>
                    {approvedTemplates.map((t) => (
                      <MenuItem key={t.name} value={t.name}>
                        {t.name} {t.language ? `(${t.language})` : ''}
                      </MenuItem>
                    ))}
                    {approvedTemplates.length === 0 && !loadingWhatsApp && (
                      <MenuItem value="" disabled>No approved templates</MenuItem>
                    )}
                  </Select>
                </FormControl>
                <TextField
                  fullWidth
                  size="small"
                  label="Phone number (with country code)"
                  placeholder="e.g. 919876543210"
                  value={whatsAppPhone}
                  onChange={(e) => setWhatsAppPhone(e.target.value)}
                  helperText="Use E.164 format; number must be in Meta recipient list for test apps."
                  sx={{ mb: 1 }}
                />
                <TextField
                  fullWidth
                  size="small"
                  label="Body variables (if template has {{1}}, {{2}}…)"
                  value={whatsAppMsg ?? ''}
                  onChange={(e) => setWhatsAppMsg(e.target.value || null)}
                  placeholder="One value for {{1}}, or comma-separated for {{1}}, {{2}}, …"
                  helperText="Required if template has placeholders; otherwise leave empty."
                  sx={{ mb: 1 }}
                />
                <Button
                  variant="contained"
                  color="primary"
                  onClick={handleSendWhatsApp}
                  disabled={!whatsAppTemplate || !whatsAppPhone.trim() || sendingWhatsApp}
                  fullWidth
                >
                  {sendingWhatsApp ? 'Sending…' : 'Send WhatsApp'}
                </Button>
                {successWhatsApp && (
                  <Alert severity="success" sx={{ mt: 1 }} onClose={() => resetWhatsApp()}>
                    Message sent successfully.
                  </Alert>
                )}
                {errWhatsApp && (
                  <Alert severity="error" sx={{ mt: 1 }} onClose={() => resetWhatsApp()}>
                    {getErrorMessage(errWhatsApp, 'Failed to send WhatsApp message.')}
                  </Alert>
                )}
              </>
            )}
          </Paper>
        </Grid>

        {/* Email */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Paper variant="outlined" sx={{ p: 2 }}>
            <Typography variant="h6" gutterBottom>
              Email
            </Typography>
            {loadingEmail ? (
              <Stack direction="row" alignItems="center" spacing={1}>
                <CircularProgress size={20} />
                <Typography variant="body2">Loading templates…</Typography>
              </Stack>
            ) : (
              <>
                <FormControl fullWidth size="small" sx={{ mt: 1, mb: 1 }}>
                  <InputLabel>Template</InputLabel>
                  <Select
                    value={emailTemplate}
                    label="Template"
                    onChange={(e) => setEmailTemplate(e.target.value)}
                  >
                    <MenuItem value="">Select template</MenuItem>
                    {emailTemplates.map((name) => (
                      <MenuItem key={name} value={name}>
                        {name}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
                <TextField
                  fullWidth
                  size="small"
                  type="email"
                  label="Recipient email"
                  value={emailTo}
                  onChange={(e) => setEmailTo(e.target.value)}
                  sx={{ mb: 1 }}
                />
                {emailTemplate === 'simple_message' && (
                  <>
                    <TextField
                      fullWidth
                      size="small"
                      label="Subject (optional)"
                      value={emailSubject}
                      onChange={(e) => setEmailSubject(e.target.value)}
                      sx={{ mb: 1 }}
                    />
                    <TextField
                      fullWidth
                      size="small"
                      multiline
                      rows={2}
                      label="Message"
                      value={emailMessage}
                      onChange={(e) => setEmailMessage(e.target.value)}
                      placeholder="Message body"
                      sx={{ mb: 1 }}
                    />
                  </>
                )}
                <Button
                  variant="contained"
                  color="primary"
                  onClick={handleSendEmail}
                  disabled={!emailTemplate || !emailTo.trim() || sendingEmail}
                  fullWidth
                >
                  {sendingEmail ? 'Sending…' : 'Send Email'}
                </Button>
                {successEmail && (
                  <Alert severity="success" sx={{ mt: 1 }} onClose={() => resetEmail()}>
                    Email sent successfully.
                  </Alert>
                )}
                {errEmail && (
                  <Alert severity="error" sx={{ mt: 1 }} onClose={() => resetEmail()}>
                    {getErrorMessage(errEmail, 'Failed to send email.')}
                  </Alert>
                )}
              </>
            )}
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
}
