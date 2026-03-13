import { test} from './leadFixture';

test('Create lead', async ({page}) => {
  
  await page.goto('http://leaftaps.com/opentaps/control/main');
  await page.waitForTimeout(1000)
  await page.locator(`#username`).fill("democsr2");
  await page.locator(`#password`).fill("crmsfa");
  await page.locator(`input`).last().click();
  await page.locator(`#button`).click();
  await page.waitForTimeout(2000)
  page.locator(`//a[@href="/crmsfa/control/leadsMain"]`).click()
  page.locator(`//a[@href="/crmsfa/control/createLeadForm"]`).click()
  
  await page.locator(`[id=createLeadForm_companyName]`).fill("TestLeaf");
  await page.locator(`[id=createLeadForm_firstName]`).fill("Rahul");
  await page.locator(`[id=createLeadForm_lastName]`).fill("Gupta");
  await page.locator(`[name="dataSourceId"]`).selectOption({label: 'Employee'});
  await page.locator(`[id=createLeadForm_firstNameLocal]`).fill("TestLeaf");
  await page.locator(`[name="personalTitle"]`).fill("Hello")
  await page.locator(`[name="annualRevenue"]`).fill('100000')
  await page.locator(`[name="departmentName"]`).fill("IT")
  await page.locator(`[id="createLeadForm_primaryPhoneNumber"]`).fill('1234567899')
  await page.locator(`[name="submitButton"]`).click()
  await page.waitForTimeout(3000)

  console.log(await page.title())
  
  await page.close();


  
});

