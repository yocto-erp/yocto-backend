import yup from 'yup'

export const emailAuthSchema = yup.object({
  username: yup.string().email('Invalid email format').required('Username is required'),
  password: yup.string().required('Password is required'),
});
