import { test, expect } from '@playwright/test';
import tags from '../test-data/tags.json'

test('like counter test', async({page})=>{
    await page.waitForTimeout(3000)
    await page.goto('https://conduit.bondaracademy.com/');
    await page.getByText('Global Feed').click()
    const firstLikeButton = page.locator('app-article-preview').first().locator('button')
    await expect(firstLikeButton).toContainText('0')
    await firstLikeButton.click()
    await expect(firstLikeButton).toContainText('1')

})