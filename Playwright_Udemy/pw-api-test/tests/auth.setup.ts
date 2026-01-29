import {test as setup} from '@playwright/test'
import user from '../.auth/user.json'
import fs from 'fs'

const authFile = '.auth/user.json'

setup( 'authenticaion',async({page, request})=>{
    // await page.goto('https://conduit.bondaracademy.com/');
    // await page.getByText('Sign in').click()
    // await page.getByRole('textbox',{name:'Email'}).fill('ameer@123.com')
    // await page.getByRole('textbox',{name:'Password'}).fill('Ameer@1085')
    // await page.getByRole('button').click()
    // await page.waitForResponse('https://conduit-api.bondaracademy.com/api/tags')

    // await page.context().storageState({path:authFile})

    // above one is-- using ui automation for login and store the login response in user.json file in .auth folder
    //then we use this authorization repsonse for every test, no need to login again and again

    // method 2
    //below one is call the login api and get the token then store it in user.json file
    // get the access token from that and feed to playwright config file to use id default authorization wherever we want that
    // no need to give in out test file

    const response = await request.post('https://conduit-api.bondaracademy.com/api/users/login', {
    data: {
      "user": {
        "email": "ameer@123.com",
        "password": "Ameer@1085"
         }
        }
    })
    const responseBody = await response.json()
    const token = responseBody.user.token

    user.origins[0].localStorage[0].value = token   // we overrite the value with token received from the login api
    fs.writeFileSync(authFile, JSON.stringify(user))

    process.env['ACCESS_TOKEN'] = token  // the env varibale to use in playwright config file so no need to give any header with auth

})