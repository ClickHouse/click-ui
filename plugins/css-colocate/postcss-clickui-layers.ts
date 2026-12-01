import { AtRule, type ChildNode, type Plugin } from 'postcss';

/**
 * PostCSS plugin: wrap a stylesheet's contents in a single `clickui` cascade
 * layer.
 *
 *   @layer clickui {
 *     .alert { … }
 *   }
 *
 * Cascade-layer precedence is `unlayered > layered`, so any style a consumer
 * writes outside a layer — or in a layer they declare after `clickui` — beats
 * every click-ui style regardless of stylesheet order or specificity. Inside
 * the layer, precedence is ordinary CSS (specificity + source order).
 *
 * Everything is wrapped, including the theme token files, so the whole library
 * sits behind the one boundary consumers override. Only the block-less
 * statement at-rules — `@charset`, `@import`, `@namespace` — are hoisted out
 * above the layer, since CSS forbids them inside `@layer`.
 */

const LAYER = 'clickui';

/**
 * UI SDK injects its behavioral CSS at runtime in a layer named `ui-sdk`,
 * including a reset of popover padding, border and background. Layers take
 * precedence in declaration order, so declare `ui-sdk` before `clickui` in
 * every stylesheet: whichever loads first then fixes the order, and click-ui's
 * popup styles win over that reset.
 */
const LAYER_ORDER = 'ui-sdk, clickui';

/**
 * A block-less "statement" at-rule, which PostCSS reports with
 * `nodes === undefined` (`@charset`/`@import`/`@namespace`, and a bare
 * `@layer …;`). CSS forbids these inside `@layer`, and being block-less they
 * carry no style rules, so they are hoisted above it. Testing the structure
 * rather than a name list is forward-compatible with any future statement
 * at-rule.
 */
const isHoisted = (node: ChildNode): boolean =>
  node.type === 'atrule' && (node as AtRule).nodes === undefined;

export const wrapInClickuiLayers = (): Plugin => ({
  postcssPlugin: 'postcss-clickui-layers',
  Once(root) {
    const nodes = root.nodes as ChildNode[];
    if (nodes.length === 0) {
      return;
    }

    // Idempotency guard: a top-level `@layer clickui { … }` block means we
    // already wrapped this root (the plugin can see a file more than once —
    // e.g. HMR). Require the block form: a bare `@layer clickui;` order
    // statement (postcss `nodes === undefined`) declares the layer but wraps
    // nothing, so it is not proof of wrapping and must not short-circuit.
    const alreadyWrapped = nodes.some(
      node =>
        node.type === 'atrule' &&
        (node as AtRule).name === 'layer' &&
        (node as AtRule).params === LAYER &&
        (node as AtRule).nodes !== undefined
    );
    if (alreadyWrapped) {
      return;
    }

    const hoisted = nodes.filter(isHoisted);
    const layered = nodes.filter(node => !isHoisted(node));
    if (layered.length === 0) {
      return;
    }

    root.removeAll();
    // Hoisted at-rules stay at the top; everything else moves into the layer
    // in source order (so comments stay next to the rules they annotate).
    for (const node of hoisted) {
      root.append(node);
    }
    root.append(new AtRule({ name: 'layer', params: LAYER_ORDER }));
    const layer = new AtRule({ name: 'layer', params: LAYER });
    for (const node of layered) {
      layer.append(node);
    }
    root.append(layer);
  },
});

wrapInClickuiLayers.postcss = true;

export default wrapInClickuiLayers;
