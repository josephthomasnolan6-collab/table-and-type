const {test,expect}=require('@playwright/test');
for(const viewport of [{width:1440,height:900},{width:390,height:844}]){
 test('preview journey '+viewport.width,async({page})=>{
  await page.setViewportSize(viewport);
  await page.goto(process.env.SITE_URL || 'https://josephthomasnolan6-collab.github.io/table-and-type/');
  await expect(page.locator('h1')).toBeVisible();
  await page.locator('[data-pack="Essential"]').click();
  await expect(page.locator('[name=package]')).toHaveValue('Essential');
  await page.locator('[name=business]').fill('Fictional cafe');
  await page.locator('[name=goals]').fill('Demo content');
  const download=page.waitForEvent('download');
  await page.locator('form button').click();
  expect((await download).suggestedFilename()).toBe('table-and-type-brief.json');
  await expect(page.locator('#status')).toContainText('Nothing has been sent');
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();
 });
}
