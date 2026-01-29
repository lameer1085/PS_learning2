import {test as setup, expect} from '@playwright/test'

setup('new article', async({request})=>{
    const articleResponse =await request.post('https://conduit-api.bondaracademy.com/api/articles/', {
        data: {
          "article": {
            "title": "title for test like 34",
            "description": "summa 2",
            "body": "summa eluthi paapomae 2",
            "tagList": [
              "onnum illa 2"
            ]
          }
        },
      })
    
      expect(articleResponse.status()).toEqual(201)
      const repsonse =await articleResponse.json()
      const slugId = repsonse.article.slug
      process.env['SLUGID'] = slugId
})