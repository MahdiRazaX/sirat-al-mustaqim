import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTypeScript from 'eslint-config-next/typescript';

export default [
  ...nextVitals,
  ...nextTypeScript,
  { settings: { next: { rootDir: 'apps/web/' } } },
  { ignores: ['**/.next/**', '**/out/**', '**/node_modules/**', '**/next-env.d.ts', 'outputs/**', 'design/**'] },
];
