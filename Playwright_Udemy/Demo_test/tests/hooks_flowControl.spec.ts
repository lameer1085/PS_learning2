//hooks and flow control
import {test} from '@playwright/test';

//before all hook will run once before all tests in the file
test.beforeAll(async()=>{
    console.log('I will run before all tests');
});

//before each hook will run before every test in the file including the tests inside describe block
test.beforeEach(async ({page})=>{
   await page.goto('http://localhost:4200/');
})


test('navigate to form layout page', async({page})=>{
    await page.getByText('Forms').click();
    await page.getByText('Form Layouts').click();
});

//test.describe.skip -----> will skip the entire describe block
//test.describe.only -----> will run only the entire describe block
test.describe( ()=>{
    //this before each will run only for the tests inside this describe block
    test.beforeEach('move to form dropdown', async({page})=>{
        await page.getByText('Forms').click();
    })

    test('navigate to form layout page1', async({page})=>{
        await page.getByText('Form Layouts').click();
    });

    test('click on datepicker',async({page})=>{
        await page.getByText('Datepicker').click();
    });

});


test.afterEach(async ({page})=>{
    // await page.close();
    console.log('I will run after each test');
});