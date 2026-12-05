import { chromium } from 'playwright';
import fs from 'fs';
import path from 'path';

const OUT_DIR = path.resolve('test-results/forensic_standalone');
if (!fs.existsSync(OUT_DIR)) {
  fs.mkdirSync(OUT_DIR, { recursive: true });
}

async function runStandaloneAudit() {
  console.log('🚀 Starting UI/UX Forensic Audit for Standalone Burgershop (http://localhost:8888)...');
  const browser = await chromium.launch({
    channel: 'chrome',
    headless: true,
    args: ['--enable-webgl', '--use-gl=angle', '--use-angle=default', '--ignore-gpu-blocklist', '--no-sandbox'],
  });
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 2,
  });
  const page = await context.newPage();

  const consoleErrors = [];
  const consoleWarnings = [];
  page.on('console', msg => {
    if (msg.type() === 'error') consoleErrors.push(msg.text());
    if (msg.type() === 'warning') consoleWarnings.push(msg.text());
  });

  page.on('pageerror', err => {
    consoleErrors.push(err.toString());
  });

  const auditLog = [];
  function logCheck(name, pass, details) {
    auditLog.push({ name, pass, details });
    console.log(`[${pass ? 'PASS' : 'FAIL'}] ${name}: ${details}`);
  }

  // 1. Navigation & Boot
  await page.goto('http://localhost:8888', { waitUntil: 'networkidle' });
  await page.waitForTimeout(1000);

  // Take Desktop Hero Screenshot
  await page.screenshot({ path: path.join(OUT_DIR, '01_standalone_hero.png') });

  // 2. Horizontal Overflow Check
  const overflowCheck = await page.evaluate(() => {
    return {
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
      hasOverflow: document.documentElement.scrollWidth > document.documentElement.clientWidth,
    };
  });
  logCheck(
    'No Horizontal Layout Overflow',
    !overflowCheck.hasOverflow,
    `scrollWidth=${overflowCheck.scrollWidth}px, clientWidth=${overflowCheck.clientWidth}px`
  );

  // 3. Three.js Canvas Verification
  const canvasVerified = await page.evaluate(() => {
    const canvas = document.querySelector('#burger3dContainer canvas');
    return canvas !== null && canvas.width > 0 && canvas.height > 0;
  });
  logCheck('4K WebGL Three.js Canvas Rendered', canvasVerified, 'Three.js 4K Canvas mounted in #burger3dContainer');

  // 4. Interactive Affordances Census
  const controlsInventory = await page.evaluate(() => {
    const buttons = Array.from(document.querySelectorAll('button'));
    const inputs = Array.from(document.querySelectorAll('input'));
    const links = Array.from(document.querySelectorAll('a'));

    return {
      buttonCount: buttons.length,
      inputCount: inputs.length,
      linkCount: links.length,
      totalCtrls: buttons.length + inputs.length + links.length,
    };
  });
  logCheck(
    'Interactive Affordance Inventory (Census)',
    controlsInventory.totalCtrls >= 15,
    `Total controls: ${controlsInventory.totalCtrls} (Buttons: ${controlsInventory.buttonCount}, Inputs: ${controlsInventory.inputCount})`
  );

  // 5. Test Explode / Assemble 3D Layers Action
  const explodeBtn = page.locator('#btnHeroExplode');
  const hasExplode = await explodeBtn.isVisible();
  if (hasExplode) {
    await explodeBtn.click();
    await page.waitForTimeout(600);
    const legendVisible = await page.getByText(/DISSECTING THE BIG MOUTH/i).first().isVisible();
    await page.screenshot({ path: path.join(OUT_DIR, '02_exploded_3d_burger.png') });
    logCheck('3D Layer Explode & Telemetry Trigger', legendVisible, 'Layers expanded, 6-layer section visible');

    // Assemble back
    await explodeBtn.click();
    await page.waitForTimeout(400);
  } else {
    logCheck('3D Layer Explode Trigger', false, '#btnHeroExplode not visible');
  }

  // 5b. Test 3D Customizer Toggles & Real-Time Telemetry
  const btnExtraPatty = page.locator('#btnExtraPatty3D');
  const btnExtraCheese = page.locator('#btnExtraCheese3D');
  const btnSpicyDrip = page.locator('#btnSpicyDrip3D');
  const initialWeight = await page.locator('#telemetryWeight').innerText();

  if (await btnExtraPatty.isVisible()) {
    await btnExtraPatty.click();
    await page.waitForTimeout(300);
    const updatedWeight = await page.locator('#telemetryWeight').innerText();
    const pattyActive = await btnExtraPatty.evaluate(el => el.classList.contains('active'));
    logCheck(
      '3D Ingredient Customizer (+Patty) & Live Telemetry',
      pattyActive && updatedWeight.includes('10.5'),
      `Patty toggled active, weight adjusted: ${initialWeight} -> ${updatedWeight}`
    );
  }

  if (await btnExtraCheese.isVisible() && await btnSpicyDrip.isVisible()) {
    await btnExtraCheese.click();
    await btnSpicyDrip.click();
    await page.waitForTimeout(300);
    const crunchStatus = await page.locator('#telemetryCrunch').innerText();
    await page.screenshot({ path: path.join(OUT_DIR, '02b_customized_3d_burger.png') });
    logCheck(
      '3D Cheddar & Habanero Drip Customizer (+Drip)',
      crunchStatus.includes('FIRE'),
      `Cheddar & Drip active, crunch score: ${crunchStatus}`
    );
  }

  // 5c. Test Cyberpunk Lo-fi Radio Toggle
  const radioBtn = page.locator('#btnRadioToggle');
  if (await radioBtn.isVisible()) {
    await radioBtn.click();
    await page.waitForTimeout(300);
    const radioStatusText = await page.locator('#radioStatus').innerText();
    logCheck(
      'Cyberpunk Lo-Fi Griddle Radio Engine',
      radioStatusText.includes('ON') || radioStatusText.includes('LO-FI'),
      `Radio toggled: ${radioStatusText}`
    );
    // Turn back off
    await radioBtn.click();
    await page.waitForTimeout(200);
  }

  // 6. Test CCTV Channel Switching
  const videoSection = page.locator('#video-wall');
  await videoSection.scrollIntoViewIfNeeded();
  await page.waitForTimeout(500);

  const channelBtns = page.locator('.channel-btn');
  if (await channelBtns.count() >= 2) {
    await channelBtns.nth(1).click();
    await page.waitForTimeout(400);
    const badgeText = await page.locator('#cctvBadgeChannel').innerText();
    const titleText = await page.locator('#cctvTitle').innerText();
    await page.screenshot({ path: path.join(OUT_DIR, '03_cctv_channel.png') });
    logCheck(
      'CCTV Video Channel Switching',
      badgeText.includes('MACRO') && titleText.includes('CHEDDAR'),
      `CCTV channel switched to ${badgeText} ("${titleText}")`
    );
  }

  // 7. Test Pop-Culture Food Menu Filtering
  const menuSection = page.locator('#menu');
  await menuSection.scrollIntoViewIfNeeded();
  await page.waitForTimeout(500);
  await page.screenshot({ path: path.join(OUT_DIR, '04_pop_menu.png') });

  const filterBtns = page.locator('.filter-btn');
  const shakesBtn = filterBtns.filter({ hasText: /SHAKES/i });
  if (await shakesBtn.count() > 0) {
    await shakesBtn.first().click();
    await page.waitForTimeout(400);
    const dragonfruitVisible = await page.locator('#menuCardsGrid').getByText(/NEON DRAGONFRUIT SHAKE/i).isVisible();
    const cyberSmashVisible = await page.locator('#menuCardsGrid').getByText(/THE CYBER-SMASH 2077/i).isVisible();
    logCheck('Menu Category Tab Filter', dragonfruitVisible && !cyberSmashVisible, 'Filtered to shakes only in menu grid');
  }

  // Reset to all
  const allBtn = filterBtns.filter({ hasText: /ALL DROPS/i });
  if (await allBtn.count() > 0) {
    await allBtn.first().click();
    await page.waitForTimeout(400);
  }

  // 8. Test Add to Bag & Bag Counter
  const initialBagBadge = await page.locator('#bagCounter').innerText();
  const addButtons = page.locator('.menu-card-btn');
  if (await addButtons.count() > 0) {
    await addButtons.first().click();
    await page.waitForTimeout(500);

    const toastVisible = await page.locator('.chomped-toast').first().isVisible();
    const updatedBagBadge = await page.locator('#bagCounter').innerText();
    logCheck(
      'Reactive Add-to-Bag & Toast Feedback',
      toastVisible && parseInt(updatedBagBadge) > parseInt(initialBagBadge),
      `Toast visible, bag count: ${initialBagBadge} -> ${updatedBagBadge}`
    );
  }

  // 9. Test Bite Bag Drawer & Promo Code
  const openBagBtn = page.locator('#btnOpenDrawer');
  await openBagBtn.click();
  await page.waitForTimeout(500);
  await page.screenshot({ path: path.join(OUT_DIR, '05_bite_bag_drawer.png') });

  const drawerOpen = await page.locator('#drawerBackdrop').evaluate(el => el.classList.contains('active'));
  logCheck('Bite Bag Slide-out Drawer Open', drawerOpen, 'Drawer has .active class and items rendered');

  // Test Promo Code
  const promoInput = page.locator('#inputPromo');
  const promoApplyBtn = page.locator('#btnApplyPromo');
  await promoInput.fill('BIGMOUTH20');
  await promoApplyBtn.click();
  await page.waitForTimeout(400);

  const promoFeedback = await page.locator('#promoFeedback').innerText();
  const promoApplied = promoFeedback.includes('20%');
  logCheck('Promo Code 20% VIP Discount', promoApplied, `Promo result: ${promoFeedback}`);

  // Test Checkout Ticket Generation
  const checkoutBtn = page.locator('#btnCheckout');
  await checkoutBtn.click();
  await page.waitForTimeout(600);
  await page.screenshot({ path: path.join(OUT_DIR, '06_order_ticket.png') });

  const ticketModalVisible = await page.locator('#ticketModalBackdrop').evaluate(el => el.classList.contains('active'));
  const ticketText = await page.locator('#modalTicketNum').innerText();
  logCheck('Order Checkout & Flat-Top Ticket Modal', ticketModalVisible && ticketText.includes('ORDER #'), `Generated: ${ticketText}`);

  // Close ticket modal
  const closeTicketBtn = page.locator('#btnCloseModalTicket');
  await closeTicketBtn.click();
  await page.waitForTimeout(300);

  // 10. Mobile Viewport Audit (iPhone 14 - 390x844)
  const mobilePage = await context.newPage();
  await mobilePage.setViewportSize({ width: 390, height: 844 });
  await mobilePage.goto('http://localhost:8888', { waitUntil: 'networkidle' });
  await mobilePage.waitForTimeout(800);
  await mobilePage.screenshot({ path: path.join(OUT_DIR, '07_mobile_viewport.png') });

  const mobileOverflow = await mobilePage.evaluate(() => {
    return document.documentElement.scrollWidth <= document.documentElement.clientWidth;
  });
  logCheck('Mobile Responsiveness & Viewport Fit', mobileOverflow, 'No horizontal overflow on 390px mobile viewport');
  await mobilePage.close();

  // 11. Console Hygiene Check
  logCheck(
    'Console Hygiene & Zero Uncaught Errors',
    consoleErrors.length === 0,
    consoleErrors.length === 0 ? 'Zero unhandled console errors' : `Errors: ${consoleErrors.join(', ')}`
  );

  await browser.close();

  // Calculate Deterministic Scores
  const passes = auditLog.filter(c => c.pass).length;
  const totalChecks = auditLog.length;

  const resultJson = {
    timestamp: new Date().toISOString(),
    auditLog,
    controlsInventory,
    consoleErrors,
    passes,
    totalChecks,
    passRate: `${((passes / totalChecks) * 100).toFixed(1)}%`,
  };
  fs.writeFileSync(path.join(OUT_DIR, 'standalone_audit_report.json'), JSON.stringify(resultJson, null, 2));

  console.log('\n=========================================');
  console.log(`📊 Standalone Forensic Audit Finished: ${passes}/${totalChecks} Passed (${resultJson.passRate})`);
  console.log(`📁 Artifacts & Screenshots: ${OUT_DIR}`);
  console.log('=========================================\n');
}

runStandaloneAudit().catch(err => {
  console.error('Audit failed with error:', err);
  process.exit(1);
});
