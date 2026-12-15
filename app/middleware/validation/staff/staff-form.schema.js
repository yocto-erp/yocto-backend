import yup from 'yup'
import {phoneNumber} from "../../../util/yup.util.js";

export const staffFormSchema = yup.object({
  fullName: yup.string().required('fullName is required'),
  gender: yup.number().required('Gender is required'),
  gsm: phoneNumber().required('Phone is required'),
  email: yup.string().email().required('Email is required'),
  birthday: yup.date().required('Birthday is required'),
  status: yup.number().required('Status is required'),
  workingType: yup.number().required('Working type is required'),
  salary: yup.number().required('Salary is required')
});
