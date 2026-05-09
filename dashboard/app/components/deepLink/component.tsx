'use client';

import { Save, Timelapse } from '@mui/icons-material';
import { Alert, Button, Chip, Snackbar, TextField } from '@mui/material';
import { Box } from '../box/component';
import type { DeepLinkPanelProps } from './types';

export const DeepLinkPanel = (props: DeepLinkPanelProps) => {
  const { service } = props;
  const {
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
  } = service;

  const statusTone =
    feedback.status === 'success'
      ? 'success'
      : feedback.status === 'error'
      ? 'error'
      : feedback.status === 'pending'
      ? 'info'
      : 'info';

  return (
    <div className="grid gap-4">
      <Box>
        <div className="grid gap-4">
          <div>
            <h2 className="text-xl font-semibold text-white">
              Trigger Deep Link
            </h2>
            <p className="text-sm text-slate-400 mt-1">
              Send a URL straight to the connected React Native app without
              leaving the dashboard.
            </p>
          </div>
          <TextField
            fullWidth
            label="Deep link URL"
            placeholder="myapp://event/42?ref=dashboard"
            value={url}
            onChange={(event: any) => setUrl(event.target.value)}
            helperText={validationMessage}
            sx={{
              'input': { color: 'white' },
              'label': { color: 'rgba(255,255,255,0.7)' },
              '& .MuiOutlinedInput-root': {
                '& fieldset': { borderColor: 'rgba(255,255,255,0.2)' },
                '&:hover fieldset': { borderColor: 'rgba(255,255,255,0.4)' },
              },
              '& .MuiFormHelperText-root': { color: 'rgba(255,255,255,0.5)' },
            }}
          />
          <div className="flex flex-wrap gap-3">
            <Button variant="contained" onClick={triggerDeepLink}>
              Trigger on Device
            </Button>
            <TextField
              size="small"
              label="Preset name"
              placeholder="Event detail"
              value={presetName}
              onChange={(event: any) => setPresetName(event.target.value)}
              sx={{
                'input': { color: 'white' },
                'label': { color: 'rgba(255,255,255,0.7)' },
                '& .MuiOutlinedInput-root': {
                  '& fieldset': { borderColor: 'rgba(255,255,255,0.2)' },
                  '&:hover fieldset': { borderColor: 'rgba(255,255,255,0.4)' },
                },
              }}
            />
            <Button variant="outlined" onClick={savePreset}>
              Save Preset
            </Button>
          </div>
          {feedback.message ? (
            <Alert severity={statusTone} variant="outlined">
              {feedback.message}
            </Alert>
          ) : null}
        </div>
      </Box>
      <div className="grid gap-4 lg:grid-cols-2">
        <Box>
          <div className="gap-3">
            <div className="flex items-center gap-2">
              <Timelapse />
              <div>
                <h3 className="text-lg font-semibold text-white">
                  Recent History
                </h3>
              </div>
            </div>
            <div className="mt-2">
              <p className="text-sm text-slate-400">
                Reuse the links you triggered most recently.
              </p>
            </div>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {history.length === 0 ? (
              <p className="text-sm text-slate-400">
                No deep links yet. Trigger one and it will appear here.
              </p>
            ) : (
              history.map((item) => (
                <Chip
                  key={item}
                  label={item}
                  onClick={() => setUrl(item)}
                  onDelete={() => removeHistoryItem(item)}
                  variant="outlined"
                  sx={{
                    'color': 'white',
                    'borderColor': 'rgba(255,255,255,0.2)',
                    '& .MuiChip-deleteIcon': { color: 'rgba(255,255,255,0.5)' },
                  }}
                />
              ))
            )}
          </div>
        </Box>

        <Box>
          <div className="gap-3">
            <div className="flex items-center gap-2">
              <Save />
              <div>
                <h3 className="text-lg font-semibold text-white">Presets</h3>
              </div>
            </div>
            <div className="mt-2">
              <p className="text-sm text-slate-400">
                Keep a short list of routes you hit repeatedly during
                development.
              </p>
            </div>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {presets.length === 0 ? (
              <p className="text-sm text-slate-400">
                Save a preset from the current input to build your route
                library.
              </p>
            ) : (
              presets.map((preset) => (
                <Chip
                  key={preset.id}
                  label={`${preset.name}: ${preset.url}`}
                  onClick={() => handleUsePreset(preset)}
                  onDelete={() => removePreset(preset.id)}
                  variant="outlined"
                  sx={{
                    'color': 'white',
                    'borderColor': 'rgba(255,255,255,0.2)',
                    '& .MuiChip-deleteIcon': { color: 'rgba(255,255,255,0.5)' },
                  }}
                />
              ))
            )}
          </div>
        </Box>
      </div>
      <Snackbar
        open={feedback.status === 'success' || feedback.status === 'error'}
        autoHideDuration={2400}
        onClose={clearFeedback}
        message={feedback.message}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      />
    </div>
  );
};
