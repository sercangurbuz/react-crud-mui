import { describe, expect, test } from 'vitest';

import { renderWithAct, screen } from '../../../test-setup/test-utils';
import IconWrapper from '../IconWrapper';

describe('IconWrapper', () => {
  test('renders its child content', async () => {
    await renderWithAct(
      <IconWrapper>
        <span>icon</span>
      </IconWrapper>,
    );

    expect(screen.getByText('icon')).toBeInTheDocument();
  });
});
