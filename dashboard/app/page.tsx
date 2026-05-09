'use client';

import { useState } from 'react';
import { Grid, Tab, Tabs } from '@mui/material';
import { Sidebar } from './components/sidebar/component';
import { type NetworkLog } from '../../src/core';
import { LogsTable } from './components/logsTable/component';
import { DeepLinkPanel } from './components/deepLink/component';
import { useApiLogs } from './hooks/useApiLogsService';
import { useDeepLinkManager } from './hooks/useDeepLinkManager';

export default function Home() {
  const [selectedApiLog, setSelectedApiLog] = useState<NetworkLog | undefined>(
    undefined
  );
  const [activeTab, setActiveTab] = useState<'network' | 'deep-links'>(
    'network'
  );

  const apiLogsService = useApiLogs();
  const deepLinkService = useDeepLinkManager();

  return (
    <div className="bg-[#081028] h-screen p-4 box-border overflow-hidden flex flex-col relative text-white">
      <h1 className="text-2xl font-bold mb-2 text-white">
        React Native Dev Monitor
      </h1>
      <div className="h-full flex flex-col">
        <Tabs
          value={activeTab}
          onChange={(_, value) => setActiveTab(value)}
          textColor="inherit"
          indicatorColor={'transparent' as never}
          sx={{
            'mt': 1,
            'minHeight': 44,
            '& .MuiTab-root': {
              color: 'rgba(255,255,255,0.72)',
              fontWeight: 'bold',
              fontFamily: 'Nunito',
            },
            '& .Mui-selected': { color: '#fff' },
          }}
          className="border-b border-gray-500"
        >
          <Tab value="network" label="Network Logs" />
          <Tab value="deep-links" label="Deep Links" />
        </Tabs>

        {activeTab === 'network' ? (
          <Grid
            className="mt-2"
            sx={{ flex: 1, minHeight: 0, overflow: 'hidden' }}
            container
            spacing={2}
          >
            <LogsTable
              onClickRow={setSelectedApiLog}
              selectedApiLog={selectedApiLog}
              service={apiLogsService}
            />
          </Grid>
        ) : (
          <div className="mt-2 flex-1 min-h-0 overflow-auto">
            <DeepLinkPanel service={deepLinkService} />
          </div>
        )}

        {activeTab === 'network' && selectedApiLog && (
          <div
            className="fixed inset-0 z-[1000] bg-black/40 backdrop-blur-sm"
            onClick={() => setSelectedApiLog(undefined)}
          >
            <div
              className="absolute top-0 right-0 h-full w-full max-w-2xl bg-slate-900 shadow-2xl"
              onClick={(event) => event.stopPropagation()}
            >
              <Sidebar
                apilog={selectedApiLog}
                onClose={() => setSelectedApiLog(undefined)}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
