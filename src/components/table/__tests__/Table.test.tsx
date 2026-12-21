import { useState } from 'react';

import { fireEvent } from '@testing-library/react';
import { alpha } from '@mui/material/styles';
import { GroupingState } from '@tanstack/react-table';
import { describe, expect, test } from 'vitest';

import { act, renderWithAct, screen } from '../../../test-setup/test-utils';
import Provider from '../../crud-mui-provider/CrudMuiProvider';
import { darkPalette, lightPalette } from '../../theme/colors';
import Table, { TableColumn } from '../Table';

interface Product {
  id: number;
  category: string;
  name: string;
}

const data: Product[] = [
  { id: 1, category: 'Fruit', name: 'Apple' },
  { id: 2, category: 'Fruit', name: 'Pear' },
  { id: 3, category: 'Vegetable', name: 'Carrot' },
];

const columns: TableColumn<Product>[] = [
  { accessorKey: 'name', header: 'Name' },
  { accessorKey: 'category', header: 'Category' },
];

function GroupableTable() {
  const [grouping, setGrouping] = useState<GroupingState>([]);

  return (
    <Table
      columns={columns}
      data={data}
      enableGrouping
      state={{ grouping }}
      onGroupingChange={setGrouping}
    />
  );
}

function GroupedTableWithoutButtons() {
  const grouping: GroupingState = ['category'];

  return (
    <Table
      columns={columns}
      data={data}
      enableGrouping
      showGroupingButtons={false}
      state={{ grouping }}
    />
  );
}

describe('Table grouping', () => {
  test('hides grouping buttons without disabling active grouping', async () => {
    await renderWithAct(<GroupedTableWithoutButtons />);

    expect(
      screen.queryByRole('button', {
        name: /remove grouping by category|category gruplamasını kaldır/i,
      }),
    ).not.toBeInTheDocument();
    expect(screen.getByText('Fruit')).toBeInTheDocument();
    expect(screen.queryByText('Apple')).not.toBeInTheDocument();
  });

  test('groups by a column and expands grouped rows', async () => {
    await renderWithAct(<GroupableTable />);

    await act(async () => {
      await Promise.resolve(
        fireEvent.click(
          screen.getByRole('button', { name: /category ile grupla|group by category/i }),
        ),
      );
    });

    await act(async () => {
      await Promise.resolve(
        fireEvent.click(screen.getByRole('button', { name: /name ile grupla|group by name/i })),
      );
    });

    const headerLabels = screen
      .getAllByRole('columnheader')
      .map((header) => header.textContent?.trim());
    expect(headerLabels.slice(0, 2)).toEqual(['Category', 'Name']);
    expect(screen.getByText('Fruit')).toBeInTheDocument();
    expect(screen.queryByText('Apple')).not.toBeInTheDocument();
    const groupedCell = screen.getByText('Fruit').closest('td');
    expect(groupedCell).not.toBeNull();
    expect(getComputedStyle(groupedCell!.firstElementChild as HTMLElement).justifyContent).not.toBe(
      'center',
    );

    await act(async () => {
      await Promise.resolve(
        fireEvent.click(
          screen.getAllByRole('button', { name: /expand group|grubu genişlet/i })[0],
        ),
      );
    });

    expect(screen.getByText('Apple')).toBeInTheDocument();
    expect(screen.getByText('Pear')).toBeInTheDocument();
  });
});

describe('Table pinning', () => {
  const backgroundImageFor = (cell: HTMLElement) =>
    Array.from(document.styleSheets)
      .flatMap((sheet) => Array.from(sheet.cssRules))
      .filter(
        (rule): rule is CSSStyleRule =>
          rule instanceof CSSStyleRule &&
          !!rule.style.getPropertyValue('background-image') &&
          cell.matches(rule.selectorText),
      )
      .map((rule) => rule.style.getPropertyValue('background-image'))
      .join(', ');

  test.each(['light', 'dark'] as const)(
    'gives pinned headers and cells an opaque backing in the %s theme',
    async (theme) => {
      await renderWithAct(
        <Provider theme={theme}>
          <Table
            columns={columns}
            data={data}
            enableColumnPinning
            initialState={{
              columnPinning: { left: ['name'], right: ['category'] },
              sorting: [{ id: 'name', desc: false }],
            }}
          />
        </Provider>,
      );

      const palette = theme === 'dark' ? darkPalette : lightPalette;
      const headers = screen
        .getAllByRole('columnheader')
        .filter((cell) => ['Name', 'Category'].includes(cell.textContent?.trim() ?? ''));
      for (const header of headers) {
        expect(header).toHaveStyle({ position: 'sticky' });
        expect(getComputedStyle(header).opacity).not.toBe('0.95');
        expect(backgroundImageFor(header)).toContain(palette.background.paper);
        expect(getComputedStyle(header).getPropertyValue('--table-row-background')).toBe(
          palette.background.header,
        );
      }

      for (const cell of [
        screen.getByText('Apple').closest('td')!,
        screen.getAllByText('Fruit')[0].closest('td')!,
      ]) {
        expect(cell).toHaveStyle({ position: 'sticky' });
        expect(getComputedStyle(cell).opacity).not.toBe('0.95');
        expect(backgroundImageFor(cell)).toContain(palette.background.paper);
        expect(backgroundImageFor(cell)).toContain('--table-row-background');
      }

      expect(
        getComputedStyle(screen.getByText('Apple').closest('td')!).getPropertyValue(
          '--table-cell-background',
        ),
      ).toBe(alpha(palette.primary.main, theme === 'dark' ? 0.04 : 0.07));
    },
  );
});
