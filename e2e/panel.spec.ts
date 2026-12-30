import { expect, test } from '@playwright/test';
test('painel mostra Bootron e simulador', async ({ page }) => { await page.goto('/'); await expect(page.getByText('Seu grupo, com um cérebro a mais.')).toBeVisible(); await expect(page.getByText('Simulador do grupo')).toBeVisible(); });
