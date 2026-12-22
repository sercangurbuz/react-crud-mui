import { describe, expect, test } from 'vitest';

import { renderWithAct, screen } from '../../../test-setup/test-utils';
import { H1, H6, Paragraph, Small } from '..';

describe('typography components', () => {
  test('render the expected semantic elements', async () => {
    await renderWithAct(
      <>
        <H1>Title</H1>
        <H6>Subtitle</H6>
        <Paragraph>Body</Paragraph>
        <Small>Small</Small>
      </>,
    );

    expect(screen.getByRole('heading', { name: 'Title', level: 1 })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Subtitle', level: 6 })).toBeInTheDocument();
    expect(screen.getByText('Body').tagName).toBe('P');
    expect(screen.getByText('Small').tagName).toBe('SMALL');
  });
});
