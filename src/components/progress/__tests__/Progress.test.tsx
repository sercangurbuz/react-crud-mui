import { describe, expect, test } from 'vitest';

import { renderWithAct } from '../../../test-setup/test-utils';
import Progress from '../Progress';

describe('Progress', () => {
  test('renders nothing when idle and not visible', async () => {
    await renderWithAct(<Progress loading={false} />);

    expect(document.querySelector('[role="progressbar"]')).not.toBeInTheDocument();
  });

  test('renders when visible', async () => {
    await renderWithAct(<Progress loading visible />);

    expect(document.querySelector('[role="progressbar"]')).toBeInTheDocument();
  });
});
