import yup from "yup";

export const companySelectionSchema = yup.object({
  id: yup.number().required('Company ID is required'),
});
