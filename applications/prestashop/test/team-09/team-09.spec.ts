import { expect, test } from '@playwright/test';
import {
  action, addProduct, addressesStep, CART, cartRow, cartSetup, checkoutSetup, DETAIL,
  home, nav, paymentStep, placeOrder, region, STEP, success,
} from '../baseline/helpers';

test('PS09-01 同一规格再次加购应累加数量', async ({ page }) => {
  await home(page);
  await addProduct(page, CART);
  await expect(action(nav(page), 'Cart')).toContainText('1');
  await action(success(page), 'Continue shopping').click();
  await action(page, 'Add to cart').click();
  await action(success(page), 'Proceed to checkout').click();
  await expect(cartRow(page, CART).getByRole('spinbutton', { name: 'Quantity' })).toHaveValue('2');
});

test('PS09-02 键盘用户应能激活已聚焦的搜索建议', async ({ page }) => {
  await home(page);
  const search = page.getByRole('searchbox', { name: 'Search' });
  await search.fill('shirt');
  const suggestion = action(region(page, 'Search suggestions'), DETAIL);
  await expect(suggestion).toBeVisible();
  await search.press('Tab');
  await expect(suggestion).toBeFocused();
  // Allow an ordinary reading pause before activation.
  await page.waitForTimeout(500);
  await page.keyboard.press('Enter');
  await expect(page.getByRole('heading', { name: DETAIL, exact: true })).toBeVisible();
});

test('PS09-03 父分类页的全局导航仍应展开子分类', async ({ page }) => {
  await home(page);
  const clothes = action(nav(page), 'CLOTHES');
  await clothes.click();
  await expect(page.getByRole('heading', { name: 'CLOTHES', exact: true })).toBeVisible();
  await action(nav(page), 'Logo').hover();
  await clothes.hover();
  await expect(action(nav(page), 'Men')).toBeVisible();
});

test('PS09-04 在支付阶段重开地址并继续应激活配送步骤', async ({ page }) => {
  await home(page);
  await checkoutSetup(page, 'checkout_address_user', STEP);
  await paymentStep(page);
  await action(page, 'Edit Addresses').click();
  const address = region(page, 'Addresses');
  await expect(address.getByRole('radio', { name: 'Home', exact: true })).toBeChecked();
  await action(address, 'Continue').click();
  await expect(region(page, 'Shipping Method').getByRole('radio', { name: 'Delivery' })).toBeVisible();
});

test('PS09-05 两次独立结账应获得不同订单号', async ({ page }) => {
  const product = 'Hummingbird order-complete t-shirt';
  await home(page);
  await checkoutSetup(page, 'checkout_6_7_user', product);
  await paymentStep(page);
  await placeOrder(page);
  const reference = region(page, 'Order reference');
  await expect(reference).toHaveText(/\S/);
  const first = await reference.innerText();
  await action(page, 'Continue shopping').click();
  await expect(action(nav(page), 'Cart')).toContainText('(0)');
  await cartSetup(page, product);
  await action(page, 'Proceed to checkout').click();
  await addressesStep(page);
  await paymentStep(page);
  await placeOrder(page);
  await expect(reference).toHaveText(/\S/);
  expect(await reference.innerText(), '第二次独立购买的订单号').not.toBe(first);
});
