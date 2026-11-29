import {
  Button as ChakraButton,
  type ButtonProps as ChakraButtonProps,
} from '@chakra-ui/react';
import {
  cloneElement,
  isValidElement,
  type ComponentProps,
  type MouseEvent,
  type ReactElement,
  type Ref,
  type RefAttributes,
} from 'react';

export type ButtonProps = ChakraButtonProps;

function isAnchorButton(props: ButtonProps) {
  if (props.as === 'a') return true;
  if (!props.asChild || !isValidElement(props.children)) return false;
  const child = props.children as ReactElement<{ href?: unknown }>;
  return child.type === 'a' || typeof child.props.href === 'string';
}

export function Button(props: ButtonProps) {
  if (!props.disabled || !isAnchorButton(props)) {
    return <ChakraButton {...props} />;
  }

  // Chakra merges the child's handler with the button's handler for asChild.
  const child = props.children;
  const children =
    props.asChild && isValidElement<Pick<ButtonProps, 'onClick'>>(child)
      ? cloneElement(child, { onClick: undefined })
      : child;

  // Anchors need explicit pointer, keyboard, and scripted click handling.
  return (
    <ChakraButton
      {...props}
      aria-disabled
      pointerEvents="none"
      tabIndex={-1}
      onClick={(event: MouseEvent<HTMLButtonElement>) => {
        event.preventDefault();
      }}
    >
      {children}
    </ChakraButton>
  );
}

export function ButtonSecondary(
  props: Omit<ButtonProps, 'fill' | 'intent'> & RefAttributes<HTMLButtonElement>
) {
  return <Button fill="filled" intent="neutral" {...props} />;
}

export function ButtonBorder(
  props: Omit<ButtonProps, 'fill' | 'intent'> & RefAttributes<HTMLButtonElement>
) {
  return <Button fill="border" intent="neutral" {...props} />;
}

export function ButtonWarning(
  props: Omit<ButtonProps, 'fill' | 'intent'> & RefAttributes<HTMLButtonElement>
) {
  return <Button fill="filled" intent="danger" {...props} />;
}

export function ButtonWarningBorder(
  props: Omit<ButtonProps, 'fill' | 'intent'> & RefAttributes<HTMLButtonElement>
) {
  return <Button fill="border" intent="danger" {...props} />;
}

export function ButtonText(
  props: Omit<ButtonProps, 'fill' | 'intent'> & RefAttributes<HTMLButtonElement>
) {
  return <Button fill="minimal" intent="neutral" {...props} />;
}

export function ButtonLink({
  ref,
  ...props
}: Omit<ButtonProps, 'fill' | 'intent'> & ComponentProps<'a'>) {
  return (
    <Button
      as="a"
      fill="link"
      intent="neutral"
      ref={ref as Ref<HTMLButtonElement>}
      {...props}
    />
  );
}
