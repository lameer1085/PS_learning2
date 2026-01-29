import { test, expect } from '@playwright/test';
import tags from '../test-data/tags.json'

//user credentials for conduit
//username =ameer , mail= ameer@123.com , password=  Ameer@1085

test.beforeEach(async ({ page }) => {

  await page.route('*/**/api/tags', async route => {
    await route.fulfill({
      body: JSON.stringify(tags)
    })
  })

  await page.goto('https://conduit.bondaracademy.com/');

  // await page.getByText('Sign in').click()
  // await page.getByRole('textbox',{name:'Email'}).fill('ameer@123.com')
  // await page.getByRole('textbox',{name:'Password'}).fill('Ameer@1085')
  // await page.getByRole('button').click()

})


test('has title', async ({ page }) => {

  await page.route('*/**/api/articles*', async route => {
    const response = await route.fetch()
    const responseBody = await response.json()

    responseBody.articles[0].title = "this is the test title"
    responseBody.articles[0].description = "this is the description"

    await route.fulfill({
      body: JSON.stringify(responseBody)
    })
  })

  await expect(page.locator('a[class="navbar-brand"]')).toHaveText('conduit')
  await expect(page.locator('app-article-list h1').first()).toContainText('this is the test title')
  await expect(page.locator('app-article-list p').first()).toContainText('this is the description')

});

test('delet article', async ({ page, request }) => {
  // const response = await request.post('https://conduit-api.bondaracademy.com/api/users/login', {
  //   data: {
  //     "user": {
  //       "email": "ameer@123.com",
  //       "password": "Ameer@1085"
  //     }
  //   }
  // })
  // const responseBody = await response.json()
  // const token = responseBody.user.token
  // don't need above because we have setup the login in auth.setup.ts file it will use that access token to below request 
  // so we going to reomve the header section in below request

  const articleResponse =await request.post('https://conduit-api.bondaracademy.com/api/articles/', {
    data: {
      "article": {
        "title": "title for test",
        "description": "summa 2",
        "body": "summa eluthi paapomae 2",
        "tagList": [
          "onnum illa 2"
        ]
      }
    },
    // headers:{
    //   authorization: `Token ${token}`
    // }
  })

  expect(articleResponse.status()).toEqual(201)

  await page.getByText('Global Feed').click()
  await page.getByText('title for test').click()
  await page.getByRole('button', {name:'Delete Article'}).first().click()
  await page.getByText('Global Feed').click()

  await expect(page.locator('app-article-list h1').first()).not.toContainText('this is the test title')

})

test('create article and delet it with api', async ({ page, request }) => {
  await page.getByText('New Article').click()
  await page.getByRole('textbox', {name:'Article Title'}).fill('playright test')
  await page.getByRole('textbox', {name:'What\'s this article about?'}).fill('article about')
  await page.getByRole('textbox', {name:'Write your article (in markdown)'}).fill('full details')
  await page.getByRole('button', {name:'Publish Article'}).click()
  const createdArticleRespoonse = await page.waitForResponse('https://conduit-api.bondaracademy.com/api/articles/')
  const createdArticleRespoonseJson=await createdArticleRespoonse.json()
  const slugId = createdArticleRespoonseJson.article.slug

  await expect(page.locator('.article-page h1')).toContainText('playright test')
  await page.getByText('Home').click()
  await page.getByText('Global Feed').click()

  // const response = await request.post('https://conduit-api.bondaracademy.com/api/users/login', {
  //   data: {
  //     "user": {
  //       "email": "ameer@123.com",
  //       "password": "Ameer@1085"
  //     }
  //   }
  // })

  // const responseBody = await response.json()
  // const token = responseBody.user.token

  const deletedResponse =await request.delete(`https://conduit-api.bondaracademy.com/api/articles/${slugId}`,{
    // headers:{
    //   authorization: `Token ${token}`
    // }
  })

  expect(deletedResponse.status()).toEqual(204)

})
