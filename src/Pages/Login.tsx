import { Formik } from "formik";
import { useLoginMutation } from "../services/api";
import { loginSchema } from "../utils/schemaValidation";
import { useAppDispatch } from "../redux";
import { loginAction } from "../redux/slices/AuthSlice";
import WitchImage from "../assets/witch.png";

export default function Login() {
  const dispatch = useAppDispatch();
  const [login] = useLoginMutation();
  const handleSubmit = async ({
    email,
    password,
  }: {
    email: string;
    password: string;
  }) => {
    try {
      const response = await login({ email, password }).unwrap();
      dispatch(loginAction(response));
    } catch (error: any) {
      alert(
        "Login failed. Please try again. \n" + (error?.data?.message ?? "")
      );
    }
  };
  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      <div className="hidden md:flex w-1/2 bg-gradient-to-br from-[#5bb5dc] to-[#3f66a7] items-center justify-center text-white p-10">
        <div className="max-w-md">
          <img
            src={WitchImage}
            alt="Witch"
            className="w-48 h-48 mx-auto mb-6"
          />
          <h1 className="text-4xl font-bold mb-4">¡Bienvenido!</h1>
          <p className="text-lg">
            Inicia sesión para acceder a tu cuenta y continuar donde lo dejaste.
          </p>
        </div>
      </div>

      <div className="flex w-full md:w-1/2 items-center justify-center p-8">
        <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-2xl font-bold mb-6 text-gray-800 text-center">
            Iniciar Sesión
          </h2>
          <Formik
            initialValues={{ email: "", password: "" }}
            validationSchema={loginSchema}
            onSubmit={handleSubmit}
          >
            {({
              handleChange,
              handleSubmit,
              handleBlur,
              values,
              errors,
              touched,
            }) => (
              <form className="space-y-5" onSubmit={handleSubmit}>
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Correo Electrónico
                  </label>
                  <input
                    name="email"
                    onChange={handleChange}
                    onBlur={handleBlur}
                    value={values.email}
                    type="email"
                    className="w-full mt-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-[#5bb5dc] focus:outline-none"
                    placeholder="you@example.com"
                  />
                  {!!errors.email && !!touched.email && (
                    <div className="text-red-500 text-sm mt-1">
                      {errors.email}
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Contraseña
                  </label>
                  <input
                    name="password"
                    onChange={handleChange}
                    onBlur={handleBlur}
                    value={values.password}
                    type="password"
                    className="w-full mt-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-[#5bb5dc] focus:outline-none"
                    placeholder="********"
                  />
                  {!!errors.password && !!touched.password && (
                    <div className="text-red-500 text-sm mt-1">
                      {errors.password}
                    </div>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full py-2 px-4 bg-[#5bb5dc] hover:bg-[#3f66a7] text-white font-semibold rounded-lg shadow-md focus:ring-2 focus:ring-[#5bb5dc] focus:outline-none"
                >
                  Login
                </button>
              </form>
            )}
          </Formik>
        </div>
      </div>
    </div>
  );
}
