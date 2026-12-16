/** Everything on the site that goes stale when a release ships lives here. */
/**
 * Current releases: the terminal app on npm, the extension on the VS Code
 * Marketplace (check both before changing). extensionNeedsTerminal is the rule
 * between them: the oldest terminal app the extension's chat memory works with
 * (core clients/vscode/README.md, Requirements).
 */
export const VERSIONS = { terminal: '1.6.3', extension: '1.0.1', extensionNeedsTerminal: '1.6.1' } as const;
export const GITHUB_ISSUES_URL = 'https://github.com/Rav-2007/Mochiii/issues';

/** The terminal app, installed with npm. */
export const INSTALL_COMMAND = 'npm install -g mochiii';
export const NODE_REQUIREMENT = 'Needs Node.js 18 or later.';

/** Where each client runs (core README, "Platform support"). */
export const PLATFORMS = {
  terminal: 'Terminal app: Linux x64 and ARM64, macOS on Apple Silicon, and Windows x64 (Windows on ARM runs it through emulation).',
  vscode: 'VS Code extension: Linux x64 and Windows x64.',
  note: 'Intel Macs are not supported.',
} as const;

/** Where people write to us. Each address is used everywhere from here. */
export const SUPPORT_EMAIL = 'supportmochiii@gmail.com';
/** Security reports only (three i's). */
export const SECURITY_EMAIL = 'mochiiijuly@gmail.com';

/** The documentation site, linked from the nav and the footer. */
export const DOCS_URL = 'https://docs.mochiii.in';

/** The VS Code extension: its Marketplace page, and the command that installs it. */
export const MARKETPLACE_URL = 'https://marketplace.visualstudio.com/items?itemName=MochiiiAIAgent.mochiii-vscode';
export const VSCODE_INSTALL_COMMAND = 'code --install-extension MochiiiAIAgent.mochiii-vscode';

/**
 * The source code. Mochiii is open source under Apache-2.0, so the nav and the
 * footer link here, and the nav shows the repository's star count.
 */
export const GITHUB_REPO = 'Rav-2007/Mochiii';
export const GITHUB_URL = `https://github.com/${GITHUB_REPO}`;

/**
 * Footer social links. An icon is drawn only for an entry whose url is set,
 * so a new channel is one line here.
 */
export const SOCIAL_LINKS: ReadonlyArray<{ name: 'GitHub' | 'LinkedIn' | 'X' | 'Reddit' | 'Discord'; url: string }> = [
  { name: 'GitHub', url: GITHUB_URL },
  { name: 'LinkedIn', url: '' },
  { name: 'X', url: 'https://x.com/mochiiiaiagent' },
  { name: 'Reddit', url: '' },
  { name: 'Discord', url: 'https://discord.gg/YZnSvp4xE' },
];

export const PROVIDERS = [
  'OpenRouter',
  'OpenAI',
  'Anthropic',
  'Google Gemini',
  'NVIDIA',
  'Groq',
  'DeepSeek',
  'xAI',
  'Mistral',
  'Together',
  'Fireworks',
  'Cerebras',
  'Moonshot',
  'Hugging Face',
  'SambaNova',
  'DashScope',
  'Z.ai',
] as const;
