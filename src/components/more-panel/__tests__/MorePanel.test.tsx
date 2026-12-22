import { fireEvent } from '@testing-library/react';
import { describe, expect, test } from 'vitest';

import { renderWithAct, screen } from '../../../test-setup/test-utils';
import MorePanel from '../MorePanel';

describe('MorePanel', () => {
  test('toggles its content', async () => {
    await renderWithAct(
      <MorePanel moreText="Show" lessText="Hide">
        <div>Extra details</div>
      </MorePanel>,
    );

    expect(screen.queryByText('Extra details')).not.toBeInTheDocument();
    fireEvent.click(screen.getByText('Show'));
    expect(screen.getByText('Extra details')).toBeInTheDocument();
    fireEvent.click(screen.getByText('Hide'));
    expect(screen.queryByText('Extra details')).not.toBeInTheDocument();
  });
});
