import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import { Button } from '@/shared/components/ui/button';

describe('Button', () => {
  it('uses primary medium defaults and keeps native button defaults', () => {
    const markup = renderToStaticMarkup(createElement(Button, null, 'Continue'));

    expect(markup).toContain('type="button"');
    expect(markup).toContain('sp-button--primary');
    expect(markup).toContain('sp-button--md');
    expect(markup).toContain('sp-button');
  });

  it.each([
    ['primary', 'sp-button--primary'],
    ['secondary', 'sp-button--secondary'],
    ['accent', 'sp-button--accent'],
    ['ghost', 'sp-button--ghost'],
  ] as const)('renders the %s variant', (variant, expectedClass) => {
    const markup = renderToStaticMarkup(createElement(Button, { variant }, 'Action'));

    expect(markup).toContain(expectedClass);
  });

  it.each([
    ['sm', 'sp-button--sm'],
    ['md', 'sp-button--md'],
    ['lg', 'sp-button--lg'],
  ] as const)('renders the %s size', (size, expectedClass) => {
    const markup = renderToStaticMarkup(createElement(Button, { size }, 'Action'));

    expect(markup).toContain(expectedClass);
  });

  it('forwards native attributes and merges custom classes', () => {
    const markup = renderToStaticMarkup(
      createElement(
        Button,
        { type: 'submit', name: 'continue', 'aria-label': 'Continue', className: 'w-full' },
        'Continue',
      ),
    );

    expect(markup).toContain('type="submit"');
    expect(markup).toContain('name="continue"');
    expect(markup).toContain('aria-label="Continue"');
    expect(markup).toContain('w-full');
  });

  it('renders an optional icon without dropping the label', () => {
    const markup = renderToStaticMarkup(
      createElement(
        Button,
        { icon: createElement('span', { 'data-icon': 'arrow' }) },
        'Book a consultation',
      ),
    );

    expect(markup).toContain('Book a consultation');
    expect(markup).toContain('data-icon="arrow"');
    expect(markup.indexOf('data-icon="arrow"')).toBeLessThan(markup.indexOf('Book a consultation'));
  });
});
