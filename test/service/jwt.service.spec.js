import {generateUserToken} from "../../app/service/aaa/jwt.service.js";

describe('jwt.service.spec.js', () => {
  it('test', async () => {
    console.log(await generateUserToken({
      userId: 1, companyId: 1
    }))
  });
});
