import { Linking } from 'react-native';
import {
  type DeepLinkResultPayload,
  type DeepLinkTriggerPayload,
  type NetworkLog,
  SOCKET_EVENTS,
} from '../core';
import socket from './init';

const sendNetworkLog = (log: NetworkLog) => {
  if (socket.connected) {
    socket.emit(SOCKET_EVENTS.APP_TO_SERVER, log);
  }
};

const emitDeepLinkResult = (payload: DeepLinkResultPayload) => {
  if (socket.connected) {
    socket.emit(SOCKET_EVENTS.APP_TO_DASHBOARD_DEEP_LINK_RESULT, payload);
  }
};

const handleDeepLinkTrigger = async (payload: DeepLinkTriggerPayload) => {
  const url = String(payload?.url ?? '').trim();

  if (!url) {
    emitDeepLinkResult({
      url,
      ok: false,
      error: 'Deep link URL is empty.',
      timestamp: Date.now(),
    });
    return;
  }

  try {
    const canOpen = await Linking.canOpenURL(url);

    if (!canOpen) {
      emitDeepLinkResult({
        url,
        ok: false,
        error: 'This URL cannot be opened on the connected app/device.',
        timestamp: Date.now(),
      });
      return;
    }

    await Linking.openURL(url);
    emitDeepLinkResult({
      url,
      ok: true,
      timestamp: Date.now(),
    });
  } catch (error: any) {
    emitDeepLinkResult({
      url,
      ok: false,
      error: String(error?.message ?? error ?? 'Unknown error'),
      timestamp: Date.now(),
    });
  }
};

let deepLinkListenerInstalled = false;

const ensureDeepLinkListener = () => {
  if (deepLinkListenerInstalled) return;
  deepLinkListenerInstalled = true;

  socket.on(
    SOCKET_EVENTS.DASHBOARD_TO_APP_DEEP_LINK_TRIGGER,
    handleDeepLinkTrigger
  );
};

ensureDeepLinkListener();

export { sendNetworkLog };
