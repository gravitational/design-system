import { ChakraProvider } from '@chakra-ui/react';
import { createElement, type ReactNode } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import { system } from '../../themes/teleport';
import { ButtonSecondary } from './Button';

interface ClickEvent {
  defaultPrevented: boolean;
  preventDefault: () => void;
}

describe('disabled link button (#47)', () => {
  it('keeps the href but drops a disabled anchor out of the tab order', () => {
    let seen: Record<string, unknown> = {};

    function Anchor(props: Record<string, unknown>) {
      seen = props;
      return createElement('a', props, props.children as ReactNode);
    }

    const view = renderToStaticMarkup(
      <ChakraProvider value={system}>
        <ButtonSecondary asChild disabled>
          <Anchor href="https://goteleport.com">disabled</Anchor>
        </ButtonSecondary>
      </ChakraProvider>
    );

    expect(view).toContain('href="https://goteleport.com"');
    expect(seen.tabIndex).toBe(-1);
    expect(seen['aria-disabled']).toBe(true);
    expect(typeof seen.onClick).toBe('function');

    const event: ClickEvent = {
      preventDefault: () => {
        event.defaultPrevented = true;
      },
      defaultPrevented: false,
    };
    (seen.onClick as (event: ClickEvent) => void)(event);
    expect(event.defaultPrevented).toBe(true);
  });
});
