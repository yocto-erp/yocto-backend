import db from "../../../app/db/index.js";


describe('recursive query.queue.js', () => {
  it('test', async () => {
    console.log(await db.User.findAll({
      limit: 5
    }))
  });
});
