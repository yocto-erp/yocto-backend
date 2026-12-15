import yup from 'yup'

export const staffFormSchema = yup.object({
  fullName: yup.string().required('fullName is required'),
  gender: yup.number().required('Gender is required'),
  gsm: pho().required('Gender is required'),
});
