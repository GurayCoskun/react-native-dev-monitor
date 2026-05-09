type DeepLinkPreset = {
  id: string;
  name: string;
  url: string;
};

type DeepLinkTriggerPayload = {
  url: string;
};

type DeepLinkResultPayload = {
  url: string;
  ok: boolean;
  error?: string;
  timestamp: number;
};

type TriggerStatus = 'idle' | 'pending' | 'success' | 'error';

type TriggerFeedback = {
  status: TriggerStatus;
  message: string;
  result?: DeepLinkResultPayload;
};

export type {
  DeepLinkPreset,
  DeepLinkTriggerPayload,
  DeepLinkResultPayload,
  TriggerFeedback,
};
