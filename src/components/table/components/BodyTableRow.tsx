import { alpha, styled } from '@mui/material/styles';
import TableRow from '@mui/material/TableRow';

export const BodyTableRow = styled(TableRow, {
  shouldForwardProp: (prop) =>
    prop !== 'indicatorColor' && prop !== 'bordered' && prop !== 'bgColor',
})<{
  indicatorColor?: string;
  bgColor?: string;
  bordered?: boolean;
}>(({ bgColor, indicatorColor, theme, bordered = true }) => ({
  ...(indicatorColor && {
    '& .MuiTableCell-root:first-of-type': {
      position: 'relative',
      '&::after': {
        top: 0,
        left: 0,
        width: '3px',
        content: '""',
        height: '100%',
        position: 'absolute',
        backgroundColor: indicatorColor,
        transition: 'all 0.2s',
      },
    },
    '&:hover:not(:has(+ tr.description-row))': {
      '& .MuiTableCell-root:first-of-type': {
        '&::after': { width: '7px' },
      },
    },
  }),
  backgroundColor: bgColor,
  '--table-row-background': bgColor ?? 'transparent',
  '& .MuiTableCell-root': {
    borderBottom: bordered ? undefined : 'none',
  },
  '& +tr.description-row': {
    backgroundColor: bgColor,
    ...(indicatorColor && {
      '& .MuiTableCell-root:first-of-type': {
        position: 'relative',
        '&::after': {
          top: 0,
          left: 0,
          width: '3px',
          content: '""',
          height: '100%',
          position: 'absolute',
          backgroundColor: indicatorColor,
        },
      },
    }),
  },
  '&:hover:not(.description-row),&:hover+tr.description-row': {
    backgroundColor: alpha(theme.palette.primary.main, 0.1),
    '--table-row-background': alpha(theme.palette.primary.main, 0.1),
  },
  '&:focus:not(.description-row),&:focus+tr.description-row': {
    backgroundColor: alpha(theme.palette.primary.main, 0.2),
    '--table-row-background': alpha(theme.palette.primary.main, 0.2),
  },
}));
