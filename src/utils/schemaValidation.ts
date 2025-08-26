import * as Yup from "yup";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const loginSchema = Yup.object().shape({
  email: Yup.string()
    .matches(emailRegex, "Formato de correo electrónico no válido")
    .required("El correo electrónico es obligatorio"),
  password: Yup.string().required("La contraseña es obligatoria"),
});

export const registerSchema = Yup.object().shape({
  email: Yup.string()
    .matches(emailRegex, "Formato de correo electrónico no válido")
    .required("El correo electrónico es obligatorio"),
  password: Yup.string().required("La contraseña es obligatoria"),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref("password")], "Las contraseñas no coinciden")
    .required("La confirmación de la contraseña es obligatoria"),
});

export const userSchema = Yup.object().shape({
  name: Yup.string().required("El nombre es obligatorio"),
  email: Yup.string()
    .email("Formato de correo electrónico no válido")
    .required("El correo electrónico es obligatorio"),
  password: Yup.string()
    .min(6, "La contraseña debe tener al menos 6 caracteres")
    .required("La contraseña es obligatoria"),
  phoneNumber: Yup.string().required("El número de teléfono es obligatorio"),
  company: Yup.string().required("La empresa es obligatoria"),
  position: Yup.string().required("El puesto es obligatorio"),
  permissions: Yup.array().of(
    Yup.object().shape({
      permission: Yup.object().shape({
        name: Yup.string().required("El nombre del permiso es obligatorio"),
      }),
    })
  ),
});

export const companySchema = Yup.object({
  name: Yup.string()
    .trim()
    .min(2, "Name must be at least 2 characters")
    .max(80, "Name must be at most 80 characters")
    .required("Company name is required"),
});
