import type { Dispatch, SetStateAction } from 'react';
import type { FilterCriteria, NetworkLog } from '../../../src/core';

export type SortKey =
  | 'startTime'
  | 'url'
  | 'status'
  | 'method'
  | 'responseTime';
export type SortDirection = 'asc' | 'desc';

export interface UseApiLogsReturn {
  logs: NetworkLog[];
  clearLogs: () => void;
  searchQuery: string;
  setSearchQuery: Dispatch<SetStateAction<string>>;
  applyFilters: (filters: FilterCriteria) => void;
  filterCriteria: FilterCriteria;
  sortKey: SortKey;
  sortDirection: SortDirection;
  toggleSort: (nextKey: SortKey) => void;
}
