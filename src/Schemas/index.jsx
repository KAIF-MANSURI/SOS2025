import * as yup from "yup";

export const LoginSchemas = yup.object({
  Email: yup
    .string()
    .email("Email Must Be Valid Email")
    .required("Email is Required"),

  Password: yup.string().required("Password is Required "),
});

export const EditProfileSchemas = yup.object({
  email: yup
    .string()
    .email("Email Must Be Valid Email")
    .required("Email is Required"),

  FullName: yup.string().required("Please enter your first name"),
  LastName: yup.string().required("Please enter your last name"),
});
export const ForgotPasswordSchemas = yup.object({
  email: yup
    .string()
    .email("Email is must be valid")
    .required("Email is required"),
});

export const ChangePasswordSchemas = yup.object({
  CurrentPassword: yup
    .string()
    .min(4)
    .required("Please Enter  Current Password"),
  NewPassword: yup.string().min(4).required("Please Enter Your Password"),
  ConfirmNewPassword: yup
    .string()
    .required("Please confirm your password")
    .oneOf([yup.ref("NewPassword"), null], "Password Must Match"),
});
export const ProductSchemas = yup.object({
  Description: yup.string().required("Please enter your description"),
  Customer: yup.string().required("Please enter your customer"),
  Business: yup.string().required("Please enter your business"),
  Title: yup.string().required("Please enter your name"),
  BussSalesPrice: yup
    .string()
    .required("Please enter your Business Sales Price"),
  CustSalesPrice: yup
    .string()
    .required("Please enter your Customer Sales Price"),
  Stock: yup.string().required("Please enter your Stock Price"),
});
export const AddSpecialitySchemas = yup.object({
  English: yup.string().required("Please enter your english name"),
  Roman: yup.string().required("Please enter your roman name"),
});
export const AddMedicalSchemas = yup.object({
  EnTitle: yup.string().required("Please enter your english title"),
  RoTitle: yup.string().required("Please enter your roman title"),
  EnDescription: yup.string().required("Please enter your english description"),
  RoDescription: yup.string().required("Please enter your roman description"),
  Url: yup
    .string()
    .matches(
      /((https?):\/\/)?(www.)?[a-z0-9]+(\.[a-z]{2,}){1,3}(#?\/?[a-zA-Z0-9#]+)*\/?(\?[a-zA-Z0-9-_]+=[a-zA-Z0-9-%]+&?)?$/,
      "Enter correct url!"
    )
    .required("Please enter url"),
});
export const BannerSchemas = yup.object({
  EnTitle: yup.string().required("Please enter your english title"),
  RoTitle: yup.string().required("Please enter your roman title"),
  EnDescription: yup.string().required("Please enter your english description"),
  RoDescription: yup.string().required("Please enter your roman description"),
  Url: yup
    .string()
    .matches(
      /((https?):\/\/)?(www.)?[a-z0-9]+(\.[a-z]{2,}){1,3}(#?\/?[a-zA-Z0-9#]+)*\/?(\?[a-zA-Z0-9-_]+=[a-zA-Z0-9-%]+&?)?$/,
      "Enter correct url!"
    )
    .required("Please enter url"),
});
