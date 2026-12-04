// @vitest-environment jsdom
import React from 'react';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { ErrorBoundary, LAST_ERROR_KEY } from './ErrorBoundary';

function Boom({ on }: { on: boolean }) {
  if (on) throw new Error('patladı: items undefined');
  return <p>tamam</p>;
}

// V48 · ekran çizilirken hata: siyah ekran yerine hata kartı, Geri dön ile kurtulur
describe('ErrorBoundary', () => {
  afterEach(() => { cleanup(); localStorage.clear(); vi.restoreAllMocks(); });
  it('hata metnini gösterir, son hatayı saklar, Geri dön sıfırlar', () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    let on = true;
    const onReset = vi.fn(() => { on = false; });
    const { rerender } = render(<ErrorBoundary where="plan:p1:d1" onReset={onReset}><Boom on={on} /></ErrorBoundary>);
    expect(screen.getByText('Bir şeyler ters gitti')).toBeTruthy();
    expect(screen.getByRole('alert').textContent).toContain('patladı: items undefined');
    expect(screen.getByRole('alert').textContent).toContain('plan:p1:d1');
    expect(JSON.parse(localStorage.getItem(LAST_ERROR_KEY) || '{}').msg).toBe('patladı: items undefined');
    rerender(<ErrorBoundary where="plan:p1:d1" onReset={onReset}><Boom on={false} /></ErrorBoundary>);
    fireEvent.click(screen.getByRole('button', { name: 'Geri dön' }));
    expect(onReset).toHaveBeenCalled();
    expect(screen.getByText('tamam')).toBeTruthy();
  });
});
