// Locator syntax
import { test, expect } from '@playwright/test';

test('locators', async ({ page }) => {
  await page.goto('https://demo.playwright.dev/todomvc/');

    //locators with tag name
    await page.locator('input')

    //Locator with id
    await page.locator('#new-todo')

    //Locator with class name
    await page.locator('.new-todo')

    //Locator with attribute
    await page.locator('[placeholder="What needs to be done?"]')

    //Locator with combination of attribute and tag name
    await page.locator('input[placeholder="What needs to be done?"]')

    //Locator with combination of class name and tag name
    await page.locator('input.new-todo')  //partial match also works like new-t
    await page.locator('[class="new-todo"]')  //exact match

    //Locator with different slectors
    await page.locator('input.new-todo[placeholder="What needs to be done?"]')
        //here, input is tag name, new-todo is class name and placeholder is attribute

    //Locator with partial text
    await page.locator(':test("partial text")')

    //Locator with exact text
    await page.locator(':text-is("exact text")')
    await page.locator('text=exact text')

    //Locator with nth element
    await page.locator('input').nth(0)  //first element

    //Locator with first element
    await page.locator('input').first() 

    //Locator with last element
    await page.locator('input').last()

    //Chaining locators
    await page.locator('section').locator('input').first()

    //xpath locator (Not recommended)
    await page.locator('//input[@class="new-todo"]')

});

// User facing locators
test('User facing locators', async ({page}) =>{
    //User facing locators are used to make the locators more readable and maintainable
    //They are not affected by the changes in the UI

    //Locator with role
    await page.getByRole('button', { name: 'Add' })  //here role is button which type of element and name is the text on the button
    await page.getByRole('textbox', { name: 'New Todo Input' }) //here role is textbox and name is the aria-label value

    //Locator with label
    await page.getByLabel('New Todo Input') //here label is the text associated with the input field

    //Locator with placeholder
    await page.getByPlaceholder('What needs to be done?') //here placeholder is the placeholder attribute value

    //Locator with text
    await page.getByText('Todo List') //here text is the text content of the element

    //Locator with title
    await page.getByTitle('My Todo List') //here title is the title attribute value

    //Locator with testId
    await page.getByTestId('todo-list') //here testId is the data-testid attribute value
        //we need to add data-testid attribute in the application code to use this locator
        //like <div data-testid="todo-list"></div>
});


test('child element locators', async ({page})=>{

    await page.locator('np-card np-card-child :text("partial text")')
    //above line is from parent to child like np-card is parent and np-card-child is child and :text("partial text") is the element inside the child

    await page.locator('np-card').locator('np-card-child').getByText('partial text')

    await page.locator('#todo-list').getByRole('button', {name: 'Add'})

    await page.locator('np-card').nth(1).getByRole('button', {name: 'Add'})
    //here nth(1) is used to select the second np-card element as index starts from 0
});

test('parent element locators', async ({page})=>{
    await page.goto('http://localhost:4200/');

    await page.getByText('Forms').click();

    await page.locator('nb-card', {hasText: 'Using the Grid'}).getByRole('textbox', {name: 'Email'}).click();
    //here hasText is used to select the parent element which contains the text 'Using the Grid'
    await page.locator('nb-card', {has: page.locator('input[placeholder="Email"]')}).getByRole('textbox', {name: 'Email'}).click();
    //here has is used to select the parent element which contains the child element input with placeholder 'Email'

    //using filter with locators
    await page.locator('nb-card').filter({hasText: 'Basic form'}).getByRole('button', {name: 'Submit'}).click();
    //here filter is used to filter the elements which contains the text 'Basic form'
    await page.locator('nb-card').filter({has: page.locator('input[placeholder="Email"]')}).getByRole('button', {name: 'Submit'}).click();
    //here filter is used to filter the elements which contains the child element input with placeholder 'Email'

    //filter chaining
    await page.locator('nb-card').filter({hasText: 'Basic form'}).filter({has: page.locator('input[placeholder="Email"]')}).getByRole('button', {name: 'Submit'}).click();
    //here filter is used to filter the elements which contains the text 'Basic form' and also contains the child element input with placeholder 'Email'    

    //locator with one step up in the DOM
    await page.locator(':text-is("Using the Grid")').locator('..').getByRole('textbox', {name: 'Email'}).click();
    //here .. is used to go one step up in the DOM from the text element to the parent element np-card  

});


test('reusing locators', async ({page})=>{
    await page.goto('http://localhost:4200/');

    const forms = page.getByText('Forms');
    await forms.click();
    const formLayout = page.getByText('Form Layouts');
    await formLayout.click();

    const basicForm = page.locator('nb-card', {hasText: 'Basic form'});
    await basicForm.getByRole('textbox', {name: 'Email'}).fill('test');


    await expect(basicForm.getByRole('textbox', {name: 'Email'})).toHaveValue('test');

    }
);