import { type NetworkLog } from '../../../../src/core';
import styled from 'styled-components';
import TableCell, {
  tableCellClasses,
  type TableCellProps,
} from '@mui/material/TableCell';
import type { UseApiLogsReturn, SortKey } from '../../types';

type TableHeaderCellType = {
  title: string;
  sortKey: SortKey;
  align?: TableCellProps['align'];
};

type LogsTableProps = {
  onClickRow?: (log: NetworkLog) => void;
  selectedApiLog?: NetworkLog;
  service: UseApiLogsReturn;
};

const StyledTableCell = styled(TableCell)(() => {
  return {
    backgroundColor: '#0B1739',
    color: '#ffffff',
    fontFamily: 'Nunito',
    [`&.${tableCellClasses.head}`]: {
      fontWeight: 'bold',
    },
    [`&.${tableCellClasses.body}`]: {},
  };
});

export { type LogsTableProps, type TableHeaderCellType, StyledTableCell };
