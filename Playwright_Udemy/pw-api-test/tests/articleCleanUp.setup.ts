import {test as setup, expect} from '@playwright/test'

setup('delete article', async({request})=>{
    const deletedResponse =await request.delete(`https://conduit-api.bondaracademy.com/api/articles/${process.env.SLUGID}`,{
  })

  expect(deletedResponse.status()).toEqual(204)
})