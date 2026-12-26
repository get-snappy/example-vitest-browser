import './index.css';
import { expect, test } from 'vitest';
import { render } from 'vitest-browser-react';
import { createVitestSnap, snap } from '@get-snappy/vitest';
import { MetricsPanel } from './MetricsPanel';

test('renders full document with serialized canvas chart', async () => {
  const screen = render(<MetricsPanel />);
  await expect.element(screen.getByRole('heading', { name: 'Build Velocity' })).toBeVisible();

  await snap('MetricsPanel - default', {
    dimensions: [
      { width: 800, height: 420 },
      { width: 375, height: 500 },
    ],
    playwright_options: { full_page: true },
  });
});

test('preserves live select state and dark mode with createVitestSnap', async () => {
  const autoSnap = createVitestSnap(() => expect.getState().currentTestName, {
    dimensions: [{ width: 800, height: 420 }],
    playwright_options: { full_page: true, dark_mode: true },
  });

  const screen = render(<MetricsPanel />);
  await screen.getByLabelText('Date range').selectOptions('Last 30 days');
  await expect.element(screen.getByText('Snapshots (Last 30 days)')).toBeVisible();

  await autoSnap();
});
