import { forwardRef, ForwardRefRenderFunction, ReactNode } from 'react';

/**
 * `forwardRef` for polymorphic components. Their render function types `ref`
 * from the element chosen by a generic, which React's own `forwardRef`
 * signature cannot express, so the result is typed by the annotation on the
 * component instead.
 */
export const polymorphicForwardRef = <C>(
  render: (props: never, ref: never) => ReactNode
): C => forwardRef(render as unknown as ForwardRefRenderFunction<unknown, object>) as C;
