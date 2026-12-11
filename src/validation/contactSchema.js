import * as yup from "yup";

const contactSchema = yup.object().shape({
    name: yup.string().required("وارد کردن نام الزامی است"),

    lastName: yup.string().required("وارد کردن نام خانوادگی الزامی است"),

    email: yup
        .string()
        .email("فرمت ایمیل معتبر نیست")
        .required("وارد کردن ایمیل الزامی است"),
});

export default contactSchema;