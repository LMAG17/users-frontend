import { ErrorMessage, Field, Form, Formik } from "formik";
import { Asterisk } from "lucide-react";
import { useNavigate } from "react-router";
import { useAppSelector } from "../redux";
import { useCreateUserMutation, type CreateUserDTO } from "../services/api";
import { userHasWritePermissions } from "../utils/permissions";
import { userSchema } from "../utils/schemaValidation";
import Unauthorized from "./Unauthorized";

const initialValues: CreateUserDTO = {
  name: "",
  email: "",
  password: "",
  phoneNumber: "",
  company: "",
  position: "",
};

export default function CreateUser() {
  const [createUserApi] = useCreateUserMutation();
  const { user } = useAppSelector((state) => state.auth);
  const navigate = useNavigate();
  const handleSubmit = async (values: CreateUserDTO) => {
    try {
      await createUserApi(values).unwrap();
      navigate("/");
    } catch (error) {
      console.error("Failed to create user:", error);
    }
  };

  if (!userHasWritePermissions(user)) {
    navigate("/unauthorized");
    return <Unauthorized />;
  }
  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-50">
      <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-2xl">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Crear Usuario</h2>

        <Formik
          initialValues={initialValues}
          validationSchema={userSchema}
          onSubmit={handleSubmit}
        >
          {() => (
            <Form className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Nombre
                  <Asterisk className="inline text-red-500" size={12} />
                </label>
                <Field
                  name="name"
                  className="w-full mt-1 p-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Ingrese nombre"
                />
                <ErrorMessage
                  name="name"
                  component="div"
                  className="text-red-500 text-sm mt-1"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Correo Electrónico
                  <Asterisk className="inline text-red-500" size={12} />
                </label>
                <Field
                  type="email"
                  name="email"
                  className="w-full mt-1 p-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Ingrese correo electrónico"
                />
                <ErrorMessage
                  name="email"
                  component="div"
                  className="text-red-500 text-sm mt-1"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Contraseña
                  <Asterisk className="inline text-red-500" size={12} />
                </label>
                <Field
                  type="password"
                  name="password"
                  className="w-full mt-1 p-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Ingrese contraseña"
                />
                <ErrorMessage
                  name="password"
                  component="div"
                  className="text-red-500 text-sm mt-1"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Número de Teléfono
                  <Asterisk className="inline text-red-500" size={12} />
                </label>
                <Field
                  name="phoneNumber"
                  className="w-full mt-1 p-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Ingrese número de teléfono"
                />
                <ErrorMessage
                  name="phoneNumber"
                  component="div"
                  className="text-red-500 text-sm mt-1"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Empresa
                  <Asterisk className="inline text-red-500" size={12} />
                </label>
                <Field
                  name="company"
                  className="w-full mt-1 p-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Ingrese empresa"
                />
                <ErrorMessage
                  name="company"
                  component="div"
                  className="text-red-500 text-sm mt-1"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Puesto
                  <Asterisk className="inline text-red-500" size={12} />
                </label>
                <Field
                  name="position"
                  className="w-full mt-1 p-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Ingrese puesto"
                />
                <ErrorMessage
                  name="position"
                  component="div"
                  className="text-red-500 text-sm mt-1"
                />
              </div>

              <div className="pt-4">
                <button
                  type="submit"
                  className="w-full py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
                >
                  Crear Usuario
                </button>
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
}
