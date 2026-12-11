import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import "./FormComponent.css";

const registrationSchema = z.object({
  name: z.string().min(3, "Name must be at least 3 characters."),
  email: z.string().email("Please enter a valid email address."),
  age: z.number({ error: "Age must be a number." }),
  password: z.string().min(8, "Password must be at least 8 characters."),
});

function FormComponent() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitSuccessful },
  } = useForm({
    resolver: zodResolver(registrationSchema),
    defaultValues: {
      name: "",
      email: "",
      age: "",
      password: "",
    },
  });

  function onSubmit() {
    // This example validates the registration; connect an API here to save it.
  }

  return (
    <main className="registration-page">
      <section className="registration-card" aria-labelledby="registration-title">
        <p className="registration-eyebrow">STUDENT PORTAL</p>
        <h1 id="registration-title">Student Registration</h1>
        <p className="registration-description">
          Enter your details below to create your student registration.
        </p>

        <form className="registration-form" onSubmit={handleSubmit(onSubmit)} noValidate>
          <div className="form-field">
            <label htmlFor="name">Name</label>
            <input
              id="name"
              type="text"
              autoComplete="name"
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "name-error" : undefined}
              {...register("name")}
            />
            {errors.name && (
              <p className="field-error" id="name-error" role="alert">
                {errors.name.message}
              </p>
            )}
          </div>

          <div className="form-field">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "email-error" : undefined}
              {...register("email")}
            />
            {errors.email && (
              <p className="field-error" id="email-error" role="alert">
                {errors.email.message}
              </p>
            )}
          </div>

          <div className="form-field">
            <label htmlFor="age">Age</label>
            <input
              id="age"
              type="number"
              inputMode="numeric"
              aria-invalid={Boolean(errors.age)}
              aria-describedby={errors.age ? "age-error" : undefined}
              {...register("age", { valueAsNumber: true })}
            />
            {errors.age && (
              <p className="field-error" id="age-error" role="alert">
                {errors.age.message}
              </p>
            )}
          </div>

          <div className="form-field">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              autoComplete="new-password"
              aria-invalid={Boolean(errors.password)}
              aria-describedby={errors.password ? "password-error" : undefined}
              {...register("password")}
            />
            {errors.password && (
              <p className="field-error" id="password-error" role="alert">
                {errors.password.message}
              </p>
            )}
          </div>

          <button className="submit-button" type="submit">
            Submit registration
          </button>

          {isSubmitSuccessful && (
            <p className="success-message" role="status">
              Registration submitted successfully!
            </p>
          )}
        </form>
      </section>
    </main>
  );
}

export default FormComponent;