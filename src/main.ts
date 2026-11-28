/**
 * Entry point: loads fonts and tokens, applies the theme and mounts the app.
 */
import '@fontsource/outfit/400.css';
import '@fontsource/outfit/500.css';
import '$shared/styles/tokens.css';
import '$shared/styles/base.css';
import '$shared/styles/typography.css';
import { mount } from 'svelte';
import App from './app/App.svelte';
import { theme } from '$shared/theme/theme.svelte';

const target = document.getElementById('app');
if (!target) throw new Error('index.html must contain an element with id "app".');

theme.init();
mount(App, { target });
