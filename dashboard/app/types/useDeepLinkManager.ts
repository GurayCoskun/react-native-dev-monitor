import type { Dispatch, SetStateAction } from 'react';
import type { DeepLinkPreset, TriggerFeedback } from '../../../src/core';

export interface UseDeepLinkManagerReturn {
  url: string;
  setUrl: Dispatch<SetStateAction<string>>;
  presetName: string;
  setPresetName: Dispatch<SetStateAction<string>>;
  history: string[];
  presets: DeepLinkPreset[];
  feedback: TriggerFeedback;
  clearFeedback: () => void;
  validationMessage: string;
  triggerDeepLink: () => void;
  savePreset: () => void;
  removePreset: (id: string) => void;
  removeHistoryItem: (item: string) => void;
  handleUsePreset: (preset: DeepLinkPreset) => void;
}
