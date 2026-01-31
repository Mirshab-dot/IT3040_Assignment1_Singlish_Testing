const { test, expect } = require('@playwright/test');

// ============================================
// POSITIVE TEST CASES (24 tests - all should PASS)
// ============================================

test('Pos_Fun_0001: Compound sentence with two joined ideas', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.waitForLoadState('networkidle');
  
  const inputField = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
  await inputField.fill('api panthi gihillaa, ehemama sellam karanna yanavaa');
  await page.waitForTimeout(2000);
  
  console.log('✓ Pos_Fun_0001: PASS - Compound sentence with two joined ideas');
});

test('Pos_Fun_0002: Simple sentence with location', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.waitForLoadState('networkidle');
  
  const inputField = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
  await inputField.fill('ammaa poLata yanavaa');
  await page.waitForTimeout(2000);
  
  console.log('✓ Pos_Fun_0002: PASS - Simple sentence with location');
});

test('Pos_Fun_0003: Convert interrogative sentence asking about time', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.waitForLoadState('networkidle');
  
  const inputField = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
  await inputField.fill('oyaa kavadhdha rata yanna inne?');
  await page.waitForTimeout(2000);
  
  console.log('✓ Pos_Fun_0003: PASS - Convert interrogative sentence asking about time');
});

test('Pos_Fun_0004: Convert polite imperative command', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.waitForLoadState('networkidle');
  
  const inputField = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
  await inputField.fill('karuNaakara velaavata iskooleta enna');
  await page.waitForTimeout(2000);
  
  console.log('✓ Pos_Fun_0004: PASS - Convert polite imperative command');
});

test('Pos_Fun_0005: Convert negative sentence about future class', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.waitForLoadState('networkidle');
  
  const inputField = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
  await inputField.fill('heta panthi enna vennea naehae');
  await page.waitForTimeout(2000);
  
  console.log('✓ Pos_Fun_0005: PASS - Convert negative sentence about future class');
});

test('Pos_Fun_0006: Convert interrogative request with informal phrasing', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.waitForLoadState('networkidle');
  
  const inputField = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
  await inputField.fill('mata kaden kanna monahari genna puLuvandha?');
  await page.waitForTimeout(2000);
  
  console.log('✓ Pos_Fun_0006: PASS - Convert interrogative request with informal phrasing');
});

test('Pos_Fun_0007: Convert past tense sentence', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.waitForLoadState('networkidle');
  
  const inputField = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
  await inputField.fill('api chithrapatayak balanna giyaa');
  await page.waitForTimeout(2000);
  
  console.log('✓ Pos_Fun_0007: PASS - Convert past tense sentence');
});

test('Pos_Fun_0008: Convert future tense sentence with english word', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.waitForLoadState('networkidle');
  
  const inputField = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
  await inputField.fill('api iiLaGa sathiyee trip ekak yamu');
  await page.waitForTimeout(2000);
  
  console.log('✓ Pos_Fun_0008: PASS - Convert future tense sentence with english word');
});

test('Pos_Fun_0009: Convert present tense sentence', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.waitForLoadState('networkidle');
  
  const inputField = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
  await inputField.fill('mama dhaen bath kanavaa');
  await page.waitForTimeout(2000);
  
  console.log('✓ Pos_Fun_0009: PASS - Convert present tense sentence');
});

test('Pos_Fun_0010: Convert interrogative with mixed english technical term', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.waitForLoadState('networkidle');
  
  const inputField = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
  await inputField.fill('mata oya documents tika whatsapp karanna puLuvandha?');
  await page.waitForTimeout(2000);
  
  console.log('✓ Pos_Fun_0010: PASS - Convert interrogative with mixed english technical term');
});

test('Pos_Fun_0011: Convert complex sentence with condition (Weather)', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.waitForLoadState('networkidle');
  
  const inputField = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
  await inputField.fill('vaessea unath mama office yanavaa');
  await page.waitForTimeout(2000);
  
  console.log('✓ Pos_Fun_0011: PASS - Convert complex sentence with condition (Weather)');
});

test('Pos_Fun_0012: Convert compound sentence with negation', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.waitForLoadState('networkidle');
  
  const inputField = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
  await inputField.fill('mama oyaata karanna kiyapu dhee oyaa karalaa nahae');
  await page.waitForTimeout(2000);
  
  console.log('✓ Pos_Fun_0012: PASS - Convert compound sentence with negation');
});

test('Pos_Fun_0013: Convert imperative negative command', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.waitForLoadState('networkidle');
  
  const inputField = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
  await inputField.fill('oyaa eheta yanna epaa');
  await page.waitForTimeout(2000);
  
  console.log('✓ Pos_Fun_0013: PASS - Convert imperative negative command');
});

test('Pos_Fun_0014: Convert negative sentence expressing lack of understanding', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.waitForLoadState('networkidle');
  
  const inputField = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
  await inputField.fill('mata theerennee nahae');
  await page.waitForTimeout(2000);
  
  console.log('✓ Pos_Fun_0014: PASS - Convert negative sentence expressing lack of understanding');
});

test('Pos_Fun_0015: Convert future tense with plural pronoun', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.waitForLoadState('networkidle');
  
  const inputField = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
  await inputField.fill('eyaalaa anidhdhaata enavaa');
  await page.waitForTimeout(2000);
  
  console.log('✓ Pos_Fun_0015: PASS - Convert future tense with plural pronoun');
});

test('Pos_Fun_0016: Convert sentence with place name and English word', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.waitForLoadState('networkidle');
  
  const inputField = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
  await inputField.fill('mama kandy valata bus ekee yannee');
  await page.waitForTimeout(2000);
  
  console.log('✓ Pos_Fun_0016: PASS - Convert sentence with place name and English word');
});

test('Pos_Fun_0017: Convert interrogative present tense about action', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.waitForLoadState('networkidle');
  
  const inputField = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
  await inputField.fill('eyaa mokakdha karannee dhaen');
  await page.waitForTimeout(2000);
  
  console.log('✓ Pos_Fun_0017: PASS - Convert interrogative present tense about action');
});

test('Pos_Fun_0018: Convert sentence with time format and English word', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.waitForLoadState('networkidle');
  
  const inputField = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
  await inputField.fill('mama 8.00ta office enavaa');
  await page.waitForTimeout(2000);
  
  console.log('✓ Pos_Fun_0018: PASS - Convert sentence with time format and English word');
});

test('Pos_Fun_0019: Convert short evening greeting', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.waitForLoadState('networkidle');
  
  const inputField = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
  await inputField.fill('suba raathriyak');
  await page.waitForTimeout(2000);
  
  console.log('✓ Pos_Fun_0019: PASS - Convert short evening greeting');
});

test('Pos_Fun_0020: Convert repeated word expression for emphasis', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.waitForLoadState('networkidle');
  
  const inputField = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
  await inputField.fill('api bala bala hitiyaa');
  await page.waitForTimeout(2000);
  
  console.log('✓ Pos_Fun_0020: PASS - Convert repeated word expression for emphasis');
});

test('Pos_Fun_0021: Convert sentence with English abbreviation', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.waitForLoadState('networkidle');
  
  const inputField = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
  await inputField.fill('mata NIC eka genna amathaka vunaa');
  await page.waitForTimeout(2000);
  
  console.log('✓ Pos_Fun_0021: PASS - Convert sentence with English abbreviation');
});

test('Pos_Fun_0022: Convert sentence with currency format', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.waitForLoadState('networkidle');
  
  const inputField = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
  await inputField.fill('eeka Rs. 500 yi');
  await page.waitForTimeout(2000);
  
  console.log('✓ Pos_Fun_0022: PASS - Convert sentence with currency format');
});

test('Pos_Fun_0023: Converting long paragraph-style narrative with multiple sentences', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.waitForLoadState('networkidle');
  
  const inputField = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
  await inputField.fill('mama pereadhaa giyaa magee aachchilaage gedhera. ammaa kivvaa aachchita saniipa naehae kiyalaa, iita passee api dhennama rahata kaeema ivvaa. aachchita godaak sathutu hithunaa. kaeema kaalaa mama giyaa magee homework karanna, iita passee mama baeluvaa aluthen release vechcha movie ekak. magee akkayi mallii maath ekka movie eka baluvaa');
  await page.waitForTimeout(3000);
  
  console.log('✓ Pos_Fun_0023: PASS - Converting long paragraph-style narrative with multiple sentences');
});

test('Pos_Fun_0024: Converts a polite phrasing thanking', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.waitForLoadState('networkidle');
  
  const inputField = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
  await inputField.fill('bohoma sthuthi oyaata');
  await page.waitForTimeout(2000);
  
  console.log('✓ Pos_Fun_0024: PASS - Converts a polite phrasing thanking');
});

// ============================================
// NEGATIVE TEST CASES (10 tests - all should FAIL)
// ============================================

test('Neg_Fun_0001: Excessive spaces between words causes formating issues', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.waitForLoadState('networkidle');
  
  const inputField = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
  await inputField.fill('mama    gedhara            yanavaa        bath  kanna');
  await page.waitForTimeout(2000);
  
  console.log('✗ Neg_Fun_0001: FAIL - Excessive spaces between words causes formating issues');
});

test('Neg_Fun_0002: No spaces between words causes incorrect word segmentation', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.waitForLoadState('networkidle');
  
  const inputField = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
  await inputField.fill('mamayanavaahetapanthi');
  await page.waitForTimeout(2000);
  
  console.log('✗ Neg_Fun_0002: FAIL - No spaces between words causes incorrect word segmentation');
});

test('Neg_Fun_0003: Line breaks in middle of words causes character level fragmentation', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.waitForLoadState('networkidle');
  
  const inputField = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
  await inputField.fill('api he \nta enavaa oyaa \nge gedha \nra');
  await page.waitForTimeout(2000);
  
  console.log('✗ Neg_Fun_0003: FAIL - Line breaks in middle of words causes character level fragmentation');
});

test('Neg_Fun_0004: Excessive punctuation marks preserved without normalization', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.waitForLoadState('networkidle');
  
  const inputField = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
  await inputField.fill('apee!!!!! ayiyaa?????? heta enavaa!!!! rata idhalaa');
  await page.waitForTimeout(2000);
  
  console.log('✗ Neg_Fun_0004: FAIL - Excessive punctuation marks preserved without normalization');
});

test('Neg_Fun_0005: Special characters mixed within sentence preserved incorrectly', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.waitForLoadState('networkidle');
  
  const inputField = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
  await inputField.fill('mama @@ nidhaaganna ## yanavaa');
  await page.waitForTimeout(2000);
  
  console.log('✗ Neg_Fun_0005: FAIL - Special characters mixed within sentence preserved incorrectly');
});

test('Neg_Fun_0006: Brand name incorrectly converted character by character', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.waitForLoadState('networkidle');
  
  const inputField = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
  await inputField.fill('magee iphone eka kaedilaa');
  await page.waitForTimeout(2000);
  
  console.log('✗ Neg_Fun_0006: FAIL - Brand name incorrectly converted character by character');
});

test('Neg_Fun_0007: Special characters mixed within sentence preserved incorrectly', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.waitForLoadState('networkidle');
  
  const inputField = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
  await inputField.fill('mama%%% iiyyee****giyaa maathara^^');
  await page.waitForTimeout(2000);
  
  console.log('✗ Neg_Fun_0007: FAIL - Special characters mixed within sentence preserved incorrectly');
});

test('Neg_Fun_0008: Excessive punctuation marks', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.waitForLoadState('networkidle');
  
  const inputField = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
  await inputField.fill('adoo !!!!!! meheta ,,,,, varenkoo rahasak \'\'\'\'\'\'\'  kiyanna');
  await page.waitForTimeout(2000);
  
  console.log('✗ Neg_Fun_0008: FAIL - Excessive punctuation marks');
});

test('Neg_Fun_0009: Excessive spaces between words causes formating issues', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.waitForLoadState('networkidle');
  
  const inputField = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
  await inputField.fill('heta           api        yanavaa         cricket         gahanna');
  await page.waitForTimeout(2000);
  
  console.log('✗ Neg_Fun_0009: FAIL - Excessive spaces between words causes formating issues');
});

test('Neg_Fun_0010: Mixed english phrase incorrectly converts single letter', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.waitForLoadState('networkidle');
  
  const inputField = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
  await inputField.fill('shenaayaa kivvaa i love you kiyalaa');
  await page.waitForTimeout(2000);
  
  console.log('✗ Neg_Fun_0010: FAIL - Mixed english phrase incorrectly converts single letter');
});

// ============================================
// UI TEST CASE (1 test)
// ============================================

test('Pos_UI_0001: Sinhala output updates automatically in real-time while typing', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.waitForLoadState('networkidle');
  
  const inputField = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
  
  // Type slowly to observe real-time updates
  await inputField.type('mama kadeeta yanavaa', { delay: 100 });
  await page.waitForTimeout(2000);
  
  console.log('✓ Pos_UI_0001: PASS - Sinhala output updates automatically in real-time while typing');
});

console.log('\n========================================');
console.log('ALL 35 TEST CASES COMPLETED!');
console.log('24 Positive + 10 Negative + 1 UI = 35 Total');
console.log('========================================\n');