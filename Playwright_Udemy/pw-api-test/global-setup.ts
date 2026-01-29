import { request, expect} from "@playwright/test"
import user from '../pw-api-test/.auth/user.json'
import fs from 'fs'

async function globalSetup() {
        const authFile = '.auth/user.json'
        const context =await request.newContext()

        const responseToken = await context.post('https://conduit-api.bondaracademy.com/api/users/login', {
    data: {
      "user": {
        "email": "ameer@123.com",
        "password": "Ameer@1085"
         }
        }
    })
    const responseBody = await responseToken.json()
    const token = responseBody.user.token

    user.origins[0].localStorage[0].value = token   // we overrite the value with token received from the login api
    fs.writeFileSync(authFile, JSON.stringify(user))

    process.env['ACCESS_TOKEN'] = token 



    const articleResponse =await context.post('https://conduit-api.bondaracademy.com/api/articles/', {
            data: {
              "article": {
                "title": "Global title for test like 34",
                "description": "summa 2",
                "body": "summa eluthi paapomae 2",
                "tagList": [
                  "onnum illa 2"
                ]
              }
            },
            headers:{
                Authorization: `Token ${process.env.ACCESS_TOKEN}`
            }
          })
        
          expect(articleResponse.status()).toEqual(201)
          const repsonse =await articleResponse.json()
          const slugId = repsonse.article.slug
          process.env['SLUGID'] = slugId

}

export default globalSetup;