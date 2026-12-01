import { TextEncoder } from 'util';

global.TextEncoder = TextEncoder;

// jsdom has no top layer or Web Animations API. UI SDK popups need these to
// render; the stubs do not exercise native popup or animation behavior.
// Some suites run without a DOM (node environment), so guard on it.
if (typeof document !== 'undefined') {
  HTMLElement.prototype.showPopover ??= function () {};
  HTMLElement.prototype.hidePopover ??= function () {};
  Element.prototype.getAnimations ??= () => [];
  // UI SDK's scroll lock reads this shortly after a modal popup opens.
  CSS.supports ??= () => false;
  document.head.append(
    Object.assign(document.createElement('style'), {
      textContent: '[popover] { display: block !important }',
    })
  );
}
