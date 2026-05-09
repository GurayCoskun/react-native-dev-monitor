export const SOCKET_EVENTS = {
  APP_TO_SERVER: 'app:network-log',
  SERVER_TO_DASHBOARD: 'web:new-log',
  DASHBOARD_TO_APP_DEEP_LINK_TRIGGER: 'web:deep-link-trigger',
  APP_TO_DASHBOARD_DEEP_LINK_RESULT: 'app:deep-link-result',

  DISCONNECTED: 'disconnect',
} as const;
