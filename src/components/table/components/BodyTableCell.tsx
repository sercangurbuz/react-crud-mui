import styled from '@mui/material/styles/styled';
import TableCell from '@mui/material/TableCell';

export const BodyTableCell = styled(TableCell, {
  shouldForwardProp: (prop) => prop !== 'ellipsis' && prop !== 'pinned',
})<{ ellipsis?: boolean; pinned?: boolean }>(({ theme, ellipsis, pinned }) => ({
  padding: '1rem',
  borderBottom: `1px solid ${theme.palette.divider}`,
  ':first-of-type': { paddingLeft: 16 },
  ...(pinned && {
    // Keep translucent cell and row tints over an opaque surface while scrolling.
    backgroundImage: [
      'linear-gradient(var(--table-cell-background, transparent), var(--table-cell-background, transparent))',
      'linear-gradient(var(--table-row-background, transparent), var(--table-row-background, transparent))',
      `linear-gradient(${theme.palette.background.paper}, ${theme.palette.background.paper})`,
    ].join(', '),
  }),
  ...(ellipsis && {
    overflow: 'hidden',
    whiteSpace: 'nowrap',
    textOverflow: 'ellipsis',
    wordBreak: 'keep-all',
    overflowWrap: 'break-word',
  }),
  variants: [
    {
      props({ size }) {
        return size === 'small';
      },
      style: {
        padding: '0.5rem',
      },
    },
  ],
}));
