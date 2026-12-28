
npx playwright codegen <url> shows the locator Playwright suggests when you click things. Compare it with yours and ask why it chose that one.
await page.pause() stops the test so you can try locators live in the Inspector.
npx playwright test --ui shows each step with the DOM snapshot.

    Error: locator.fill: Error: Element is not an <input>, <textarea>, <select> or [contenteditable] and does not have a role allowing [aria-readonly]
    Call log:
      - waiting for locator('.card').filter({ has: getByRole('heading', { name: '12. Employee Directory' }) }).locator('.body').filter({ has: locator('#table-filter') })
        - locator resolved to <div class="body">…</div>
        - fill("HR")
      - attempting fill action
        - waiting for element to be visible, enabled and editable
        
 Reason:
 card12.locator('.body') matches the <div class="body">.
.filter({ has: input[type="text"] }) asks: "does this div contain a text input?" Yes, so the div is kept.
The locator still points at the <div class="body">, not the input.
.fill() runs on the div, and Playwright says "Element is not an <input>..."


filter never changes the target always use locator chaining to move to the targeted element
page.locator() moves down to the input, so .fill() runs on an <input>.

You must always end on the element you want to act on (fill, click, etc.), so the last step before the action should be a chain, not a filter.

########
    Error: locator.innerText: Error: strict mode violation: locator('.card').filter({ has: getByRole('heading', { name: '12. Employee Directory' }) }).locator('#employee-table').locator('#employee-tbody').getByRole('row').locator('td:first-child') resolved to 2 elements:
        1) <td>Lucy Chen</td> aka getByRole('cell', { name: 'Lucy Chen' })
        2) <td>Chris Nakamura</td> aka getByRole('cell', { name: 'Chris Nakamura' })
   ##########
            Error: expect(locator).toHaveText(expected) failed
    Locator: locator('.card').filter({ has: getByRole('heading', { name: '12. Employee Directory' }) }).locator('#employee-table').locator('#employee-tbody').getByRole('row')
    Timeout: 10000ms
    - Expected  - 2
    + Received  + 2
      Array [
    -   "Chris Nakamura",
    -   "Lucy Chen",
    +   "Lucy ChenHR£32,000active2024-04-22",
    +   "Chris NakamuraHR£29,000inactive2023-02-28",