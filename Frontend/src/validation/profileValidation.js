import yup from "yup";

export const profileSchema = yup.object().shape({
  fullName: yup.string().required("Full Name is required"),
  username: yup.string().required("Username is required"),
  address: yup.string().required("address is required"),
  city: yup.string().required("City is required"),
  phoneNo: yup.string().required("Phone number is required"),
});
