import { fireEvent } from '@testing-library/react';
import { describe, expect, test } from 'vitest';

import { renderWithAct, screen } from '../../../test-setup/test-utils';
import Panel from '../Panel';

describe('Panel', () => {
  test('switches tab content when a tab is selected', async () => {
    await renderWithAct(
      <Panel
        tabs={[
          { key: 'details', value: 'details', title: 'Details', children: <div>Details content</div> },
          { key: 'notes', value: 'notes', title: 'Notes', children: <div>Notes content</div> },
        ]}
      />,
    );

    expect(screen.getByText('Details content')).toBeInTheDocument();
    fireEvent.click(screen.getByText('Notes'));
    expect(screen.getByText('Notes content')).toBeInTheDocument();
  });
});
