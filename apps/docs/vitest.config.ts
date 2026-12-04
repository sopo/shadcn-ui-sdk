import path from 'node:path';

import { defineConfig } from 'vitest/config';

import { storybookTest } from '@storybook/addon-vitest/vitest-plugin';

import { playwright } from '@vitest/browser-playwright';

// More info at: https://storybook.js.org/docs/next/writing-tests/integrations/vitest-addon
export default defineConfig({
  test: {
    projects: [
      {
        extends: true,
        optimizeDeps: {
          // Prebundle dependencies used by generated previews to avoid reloading tests.
          include: [
            '@base-ui/react/avatar',
            '@base-ui/react/button',
            '@base-ui/react/checkbox',
            '@base-ui/react/dialog',
            '@base-ui/react/menu',
            '@base-ui/react/input',
            '@base-ui/react/merge-props',
            '@base-ui/react/radio',
            '@base-ui/react/radio-group',
            '@base-ui/react/select',
            '@base-ui/react/separator',
            '@base-ui/react/slider',
            '@base-ui/react/switch',
            '@base-ui/react/tabs',
            '@base-ui/react/use-render',
            '@ui-sdk/react/accordion',
            '@ui-sdk/react/agent',
            '@ui-sdk/react/alert-dialog',
            '@ui-sdk/react/avatar',
            '@ui-sdk/react/collapsible',
            '@ui-sdk/react/combobox',
            '@ui-sdk/react/command',
            '@ui-sdk/react/dialog',
            '@ui-sdk/react/field',
            '@ui-sdk/react/hover-card',
            '@ui-sdk/react/input',
            '@ui-sdk/react/label',
            '@ui-sdk/react/menu',
            '@ui-sdk/react/overlays',
            '@ui-sdk/react/popover',
            '@ui-sdk/react/primitive',
            '@ui-sdk/react/progress',
            '@ui-sdk/react/radio',
            '@ui-sdk/react/resizable',
            '@ui-sdk/react/scroll-area',
            '@ui-sdk/react/select',
            '@ui-sdk/react/slider',
            '@ui-sdk/react/tabs',
            '@ui-sdk/react/textarea',
            '@ui-sdk/react/toast',
            '@ui-sdk/react/toggle',
            '@ui-sdk/react/tooltip',
          ],
        },
        plugins: [
          // The plugin will run tests for the stories defined in your Storybook config
          // See options at: https://storybook.js.org/docs/next/writing-tests/integrations/vitest-addon#storybooktest
          storybookTest({ configDir: path.join(import.meta.dirname, '.storybook') }),
        ],
        test: {
          name: 'storybook',
          browser: {
            enabled: true,
            headless: true,
            provider: playwright({}),
            instances: [{ browser: 'chromium' }],
          },
        },
      },
    ],
  },
});
