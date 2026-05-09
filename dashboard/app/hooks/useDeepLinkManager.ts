'use client';

import {
  type DeepLinkResultPayload,
  type DeepLinkTriggerPayload,
  type DeepLinkPreset,
  type TriggerFeedback,
  SOCKET_EVENTS,
  isValidDeepLink,
} from '../../../src/core';
import { useEffect, useMemo, useState } from 'react';
import { socket } from '../lib/socket';
import type { UseDeepLinkManagerReturn } from '../types';

const PRESETS_STORAGE_KEY = 'rn-dev-monitor:deep-link-presets';

const browserStorage =
  typeof globalThis !== 'undefined' && 'localStorage' in globalThis
    ? (globalThis as any).localStorage
    : undefined;

const createPresetName = (url: string) => {
  const trimmed = url.trim();
  try {
    const parsed = new URL(trimmed);
    return `${parsed.protocol.replace(':', '')} ${
      parsed.pathname || parsed.host
    }`.trim();
  } catch {
    return trimmed;
  }
};

const useDeepLinkManager = (): UseDeepLinkManagerReturn => {
  const [url, setUrl] = useState('');
  const [presetName, setPresetName] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [presets, setPresets] = useState<DeepLinkPreset[]>(
    browserStorage
      ? JSON.parse(browserStorage.getItem(PRESETS_STORAGE_KEY))
      : []
  );
  const [feedback, setFeedback] = useState<TriggerFeedback>({
    status: 'idle',
    message: '',
  });

  useEffect(() => {
    const onResult = (result: DeepLinkResultPayload) => {
      setFeedback({
        status: result.ok ? 'success' : 'error',
        message: result.ok
          ? `Opened ${result.url}`
          : result.error || `Failed to open ${result.url}`,
        result,
      });
    };

    socket.on(SOCKET_EVENTS.APP_TO_DASHBOARD_DEEP_LINK_RESULT, onResult);

    return () => {
      socket.off(SOCKET_EVENTS.APP_TO_DASHBOARD_DEEP_LINK_RESULT, onResult);
    };
  }, []);

  const persistPresets = (nextPresets: DeepLinkPreset[]) => {
    setPresets(nextPresets);
    if (!browserStorage) return;
    browserStorage.setItem(PRESETS_STORAGE_KEY, JSON.stringify(nextPresets));
  };

  const addToHistory = (nextUrl: string) => {
    const normalizedUrl = nextUrl.trim();
    const nextHistory = [
      normalizedUrl,
      ...history.filter((item) => item !== normalizedUrl),
    ];

    setHistory(nextHistory);
  };

  const triggerDeepLink = () => {
    const normalizedUrl = url.trim();

    if (!normalizedUrl) {
      setFeedback({
        status: 'error',
        message: 'Enter a deep link URL first.',
      });
      return;
    }

    if (!isValidDeepLink(normalizedUrl)) {
      setFeedback({
        status: 'error',
        message: 'Deep links should look like myapp://screen?id=123',
      });
      return;
    }

    const payload: DeepLinkTriggerPayload = { url: normalizedUrl };
    socket.emit(SOCKET_EVENTS.DASHBOARD_TO_APP_DEEP_LINK_TRIGGER, payload);
    addToHistory(normalizedUrl);
    setFeedback({
      status: 'pending',
      message: `Sent ${normalizedUrl} to the connected app...`,
    });
  };

  const savePreset = () => {
    const normalizedUrl = url.trim();

    if (!normalizedUrl) {
      setFeedback({
        status: 'error',
        message: 'Enter a deep link URL before saving a preset.',
      });
      return;
    }

    const nextPreset: DeepLinkPreset = {
      id: `${Date.now()}`,
      name: presetName.trim() || createPresetName(normalizedUrl),
      url: normalizedUrl,
    };

    const nextPresets = [nextPreset, ...presets];
    persistPresets(nextPresets);
    setPresetName('');
    setFeedback({
      status: 'success',
      message: `Saved preset "${nextPreset.name}"`,
    });
  };

  const removePreset = (id: string) => {
    persistPresets(presets.filter((item) => item.id !== id));
  };

  const removeHistoryItem = (item: string) => {
    setHistory(history.filter((entry) => entry !== item));
  };

  const validationMessage = useMemo(() => {
    const normalizedUrl = url.trim();
    if (!normalizedUrl) return 'Paste a custom scheme or universal link.';
    return isValidDeepLink(normalizedUrl)
      ? 'Looks valid. Trigger it on the connected device.'
      : 'Expected a URL like myapp://screen?foo=bar';
  }, [url]);

  const clearFeedback = () => {
    setFeedback({
      status: 'idle',
      message: '',
    });
  };

  const handleUsePreset = (preset: DeepLinkPreset) => {
    setUrl(preset.url);
    setPresetName(preset.name);
  };

  return {
    url,
    setUrl,
    presetName,
    setPresetName,
    history,
    presets,
    feedback,
    clearFeedback,
    validationMessage,
    triggerDeepLink,
    savePreset,
    removePreset,
    removeHistoryItem,
    handleUsePreset,
  };
};

export { useDeepLinkManager };
