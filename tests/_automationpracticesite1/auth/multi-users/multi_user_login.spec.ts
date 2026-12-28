import{ test } from './fixture_multi_users';

test('standard user sees full inventory', async ({ standard_userPage }) => {
  await standard_userPage.goto('**/inventory.html');
});

test('problem user sees broken images', async ({ problem_userPage }) => {
  await problem_userPage.goto('**/inventory.html');     //Using fixture to automatically login and jump directly to inventory pg
});

test('visual_user can login without storageState but with a login fixture', async({ loginAs })=>{
  const page = await loginAs('visual_user', 'secret_sauce');
  await page.goto('/inventory.html')
})

test('two users can login in the same test using a ¸login fixture', async({ loginAs })=>{
  const standard_user = await loginAs('standard_user', 'secret_sauce');
  const visualUser = await loginAs('visual_user', 'secret_sauce');
})