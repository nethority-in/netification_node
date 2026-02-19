import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

const baseUrl = import.meta.env.VITE_API_BASE_URL ?? '';
const authToken = import.meta.env.VITE_AUTH_TOKEN ?? '';

export const netsightApi = createApi({
  reducerPath: 'netsightApi',
  baseQuery: fetchBaseQuery({
    baseUrl,
    prepareHeaders(headers) {
      if (authToken) {
        headers.set('Authorization', `Bearer ${authToken}`);
      }
      headers.set('Content-Type', 'application/json');
      return headers;
    },
  }),
  tagTypes: ['NotificationLogs', 'NotificationSettings', 'Widgets', 'WhatsAppTemplates', 'EmailTemplates'],
  endpoints: (builder) => ({
    getNotificationLogs: builder.query<{
      success: boolean;
      data: NotificationLog[];
      count: number;
    }, void>({
      query: () => '/api/notification-logs',
      providesTags: ['NotificationLogs'],
    }),
    getNotificationSettings: builder.query<{
      success: boolean;
      data: NotificationSetting[];
      count: number;
    }, void>({
      query: () => '/api/notification-settings',
      providesTags: ['NotificationSettings'],
    }),
    getWidgets: builder.query<{
      success: boolean;
      data: Widget[];
      count: number;
    }, void>({
      query: () => '/api/widgets',
      providesTags: ['Widgets'],
    }),
    getHealth: builder.query<{ status: string; message: string }, void>({
      query: () => '/health',
    }),
    // WhatsApp: approved templates from Meta
    getWhatsAppTemplatesMeta: builder.query<{
      ok: boolean;
      data?: { data: WhatsAppMetaTemplate[] };
      error?: { message: string; status: number; code: number };
    }, void>({
      query: () => '/api/whatsapp/templates/meta',
      providesTags: ['WhatsAppTemplates'],
    }),
    // Email: template names from app
    getEmailTemplates: builder.query<{
      ok: boolean;
      data?: { templates: string[]; count: number };
      error?: { message: string; status: number; code: number };
    }, void>({
      query: () => '/api/email/templates',
      providesTags: ['EmailTemplates'],
    }),
    sendWhatsAppTemplate: builder.mutation<ApiSendResult, SendWhatsAppTemplateBody>({
      query: (body) => ({
        url: '/api/whatsapp/send-template',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['NotificationLogs'],
    }),
    sendEmailTemplate: builder.mutation<ApiSendResult, SendEmailTemplateBody>({
      query: (body) => ({
        url: '/api/email/send-template',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['NotificationLogs'],
    }),
  }),
});

export const {
  useGetNotificationLogsQuery,
  useGetNotificationSettingsQuery,
  useGetWidgetsQuery,
  useGetHealthQuery,
  useGetWhatsAppTemplatesMetaQuery,
  useGetEmailTemplatesQuery,
  useSendWhatsAppTemplateMutation,
  useSendEmailTemplateMutation,
} = netsightApi;

export interface WhatsAppMetaTemplate {
  id?: string;
  name: string;
  status: string;
  category?: string;
  language?: string;
  components?: unknown[];
}

export interface ApiSendResult {
  ok: boolean;
  data?: unknown;
  error?: { message: string; status: number; code: number };
}

export interface SendWhatsAppTemplateBody {
  to: string;
  templateName: string;
  languageCode?: string;
  components?: { header?: string[]; body?: string[]; buttons?: Array<{ type: string; text?: string; payload?: string; index?: number }> };
}

export interface SendEmailTemplateBody {
  to: string | string[];
  templateName: string;
  templateVariables?: Record<string, string>;
  subject?: string;
  cc?: string[];
  bcc?: string[];
}

export interface NotificationLog {
  id: number;
  merchant_id: number | null;
  notification_setting_id: number | null;
  notification_type: string | null;
  channel: string | null;
  recipient: string | null;
  status: string | null;
  message: string | null;
  error_message: string | null;
  sent_at: string | null;
  data: string | null;
  created_at: string;
  updated_at: string;
}

export interface NotificationSetting {
  id: number;
  merchant_id: number | null;
  notification_type: string | null;
  is_active: boolean | null;
  email_enabled: boolean | null;
  whatsapp_enabled: boolean | null;
  last_sent_at: string | null;
  frequencies: string | null;
  created_at: string;
  updated_at: string;
}

export interface Widget {
  id: number;
  type: string;
  category: string;
  key: string;
  title: string;
  description: string | null;
  icon: string | null;
  config: string | null;
  is_active: boolean;
  free_plan_allowed: boolean;
  notification_enabled: boolean;
  sort_order: number;
  created_at: string;
  updated_at: string;
}
