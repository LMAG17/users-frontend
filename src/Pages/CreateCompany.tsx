import { ErrorMessage, Field, Form, Formik } from "formik";
import { motion } from "framer-motion";
import { companySchema } from "../utils/schemaValidation";
import { useCreateCompanyMutation } from "../services/api";
import type { Company } from "../types/Company";
import { useNavigate } from "react-router";
import { userHasWriteCompanyPermissions } from "../utils/permissions";
import Unauthorized from "./Unauthorized";
import { useAppSelector } from "../redux";

type Props = {
  defaultName?: string;
};

export default function CompanyCreate({ defaultName = "" }: Props) {
  const { user } = useAppSelector((state) => state.auth);
  const [createCompany] = useCreateCompanyMutation();
  const navigate = useNavigate();

  const handleSubmit = async (values: Company) => {
    try {
      await createCompany(values).unwrap();
      navigate("/");
    } catch (err: any) {
      console.error("Failed to create company:", err);
      alert(err?.data?.message || "Failed to create company");
    }
  };

  if (!userHasWriteCompanyPermissions(user)) {
    navigate("/unauthorized");
    return <Unauthorized />;
  }

  return (
    <div className="min-h-[60vh] w-full grid place-items-center bg-gradient-to-b from-white to-slate-50 p-6">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="w-full max-w-md"
      >
        <div className="rounded-2xl shadow-lg bg-white border border-slate-100 overflow-hidden">
          <div className="px-6 pt-6 pb-4">
            <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
              Registrar empresa
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Ingresa el nombre de la empresa y presiona{" "}
              <kbd className="px-1 py-0.5 rounded border text-xs">Enter</kbd>{" "}
              para guardar.
            </p>
          </div>

          <div className="px-6 pb-6">
            <Formik
              initialValues={{ name: defaultName }}
              validationSchema={companySchema}
              validateOnMount
              onSubmit={handleSubmit}
            >
              {({ isSubmitting, isValid, dirty, status, handleSubmit }) => (
                <Form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-medium text-slate-700"
                    >
                      Nombre de la empresa
                    </label>
                    <Field
                      id="name"
                      name="name"
                      type="text"
                      placeholder="Acme Inc."
                      className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 placeholder-slate-400 shadow-sm focus:border-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-200"
                      autoComplete="organization"
                    />
                    <ErrorMessage
                      name="name"
                      component="p"
                      className="mt-2 text-sm text-rose-600"
                    />
                  </div>

                  {status?.message && (
                    <div
                      className={
                        "rounded-xl px-4 py-3 text-sm " +
                        (status.type === "success"
                          ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                          : "bg-rose-50 text-rose-700 border border-rose-200")
                      }
                      role="status"
                    >
                      {status.message}
                    </div>
                  )}

                  <div className="flex items-center gap-3">
                    <button
                      type="submit"
                      disabled={!isValid || !dirty || isSubmitting}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-2xl px-4 py-3 text-sm font-semibold shadow-sm border border-slate-200 bg-slate-900 text-white disabled:opacity-50 disabled:cursor-not-allowed hover:shadow transition"
                    >
                      {isSubmitting ? "Guardando…" : "Crear empresa"}
                    </button>
                  </div>
                </Form>
              )}
            </Formik>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
