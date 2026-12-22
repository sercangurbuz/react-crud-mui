import { describe, expect, test } from 'vitest';

import { renderWithAct, screen } from '../../../test-setup/test-utils';
import Tag from '../Tag';

describe('Tag', () => {
  test('renders tag and status variants', async () => {
    await renderWithAct(
      <>
        <Tag type="warning">Pending</Tag>
        <Tag variant="status">Active</Tag>
      </>,
    );

    expect(screen.getByText('Pending')).toBeInTheDocument();
    expect(screen.getByText('Active')).toBeInTheDocument();
  });
});
