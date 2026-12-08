import type { Config } from 'tailwindcss';
const config: Config = { content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'], theme: { extend: { colors: { ink: '#07111f', panel: '#101d2d', line: '#223247', mint: '#35d39a' } } }, plugins: [] };
export default config;
