// `Icon` looks a name up in the flag, logo and payment registries, so a module
// that imports it brings every image of those sets into the bundle of an app.
// The components below draw only icons. Loading one of them must not load a
// registry: each mock fails the import if it does.
// Temporary: CUI-333 removes this test with `IconLite` and `IconButtonLite`.
vi.mock('@/components/Assets/Flags/system/FlagsLight', () => {
  throw new Error('loaded the flag registry');
});
vi.mock('@/components/Assets/Logos/system/LogosLight', () => {
  throw new Error('loaded the logo registry');
});
vi.mock('@/components/Assets/Payments/system/PaymentsLight', () => {
  throw new Error('loaded the payment registry');
});

const ICON_ONLY_MODULES = {
  ClickUIProvider: () => import('@/providers/ClickUIProvider'),
  Accordion: () => import('@/components/Accordion'),
  Alert: () => import('@/components/Alert'),
  Button: () => import('@/components/Button'),
  ButtonGroup: () => import('@/components/ButtonGroup'),
  CardPromotion: () => import('@/components/CardPromotion'),
  Checkbox: () => import('@/components/Checkbox'),
  CodeBlock: () => import('@/components/CodeBlock'),
  ConfirmationDialog: () => import('@/components/ConfirmationDialog'),
  Dialog: () => import('@/components/Dialog'),
  FileUpload: () => import('@/components/FileUpload'),
  Flyout: () => import('@/components/Flyout'),
  Link: () => import('@/components/Link'),
  MultiAccordion: () => import('@/components/MultiAccordion'),
  NumberField: () => import('@/components/NumberField'),
  PasswordField: () => import('@/components/PasswordField'),
  ProgressBar: () => import('@/components/ProgressBar'),
  SearchField: () => import('@/components/SearchField'),
  Table: () => import('@/components/Table'),
  TextField: () => import('@/components/TextField'),
  Toast: () => import('@/components/Toast'),
  VerticalStepper: () => import('@/components/VerticalStepper'),
};

describe('icon-only components', () => {
  beforeEach(() => {
    vi.resetModules();
  });

  it.each(Object.entries(ICON_ONLY_MODULES))(
    '%s does not load the flag, logo or payment registry',
    async (_, load) => {
      await expect(load()).resolves.toBeDefined();
    }
  );

  it('Icon loads them, so the mocks above take effect', async () => {
    await expect(import('@/components/Icon')).rejects.toThrow();
  });
});
