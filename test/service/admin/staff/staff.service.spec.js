import {getStaff} from "../../../../app/service/admin/staff/staff.service.js";

describe('staff.service.spec.js', () => {
  it('getStaff', async () => {
    console.log(await getStaff({
      userId: 1, companyId: 23
    }, 1))
  });
});
