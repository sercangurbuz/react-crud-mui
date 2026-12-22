import { act, fireEvent } from '@testing-library/react';
import { afterEach, describe, expect, test, vi } from 'vitest';

import { renderWithAct, screen } from '../../../test-setup/test-utils';
import SearchInput from '../SearchInput';

describe('SearchInput', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  test('debounces the search callback after input changes', async () => {
    vi.useFakeTimers();
    const onSearch = vi.fn();
    await renderWithAct(<SearchInput onSearch={onSearch} />);

    fireEvent.change(screen.getByRole('textbox'), { target: { value: 'Alice' } });
    act(() => {
      vi.advanceTimersByTime(400);
    });

    expect(onSearch).toHaveBeenCalledWith('Alice');
  });
});
