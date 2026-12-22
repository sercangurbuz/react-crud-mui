import { describe, expect, test } from 'vitest';

import { renderWithAct, screen } from '../../../test-setup/test-utils';
import { FlexBetween, FlexBox, FlexRowAlign } from '..';

describe('flexbox components', () => {
  test('render their children', async () => {
    await renderWithAct(
      <FlexBox>
        <FlexBetween>
          <span>left</span>
          <span>right</span>
        </FlexBetween>
        <FlexRowAlign>aligned</FlexRowAlign>
      </FlexBox>,
    );

    expect(screen.getByText('left')).toBeInTheDocument();
    expect(screen.getByText('right')).toBeInTheDocument();
    expect(screen.getByText('aligned')).toBeInTheDocument();
  });
});
