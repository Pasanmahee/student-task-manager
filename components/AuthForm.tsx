"use client";

import { useMemo, useState, useTransition, type FormEvent } from "react";
import { signIn } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { AlertCircle, CheckCircle2, Eye, EyeOff } from "lucide-react";

type Mode = "login" | "register";
type AuthFields = {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
};
type AuthErrors = Partial<Record<keyof AuthFields | "form", string>>;

const initialValues = (mode: Mode): AuthFields => ({
  name: "",
  email: mode === "login" ? "demo@student.local" : "",
  password: mode === "login" ? "Student@123" : "",
  confirmPassword: "",
});

function validateEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

function validateAuthFields(values: AuthFields, mode: Mode): AuthErrors {
  const errors: AuthErrors = {};
  const email = values.email.trim();
  const password = values.password;

  if (mode === "register") {
    const name = values.name.trim();
    if (!name) errors.name = "Name is required.";
    else if (name.length < 2) errors.name = "Name must be at least 2 characters.";
    else if (name.length > 60) errors.name = "Name must be 60 characters or fewer.";
    else if (!/^[A-Za-z][A-Za-z\s.'-]*$/.test(name)) errors.name = "Use letters, spaces, apostrophes, dots, or hyphens only.";
  }

  if (!email) errors.email = "Email is required.";
  else if (email.length > 120) errors.email = "Email must be 120 characters or fewer.";
  else if (!validateEmail(email)) errors.email = "Enter a valid email address.";

  if (!password) errors.password = "Password is required.";
  else if (mode === "login" && password.length < 8) errors.password = "Password must be at least 8 characters.";
  else if (mode === "register") {
    if (password.length < 8) errors.password = "Password must be at least 8 characters.";
    else if (password.length > 72) errors.password = "Password must be 72 characters or fewer.";
    else if (!/[A-Z]/.test(password)) errors.password = "Add at least one uppercase letter.";
    else if (!/[a-z]/.test(password)) errors.password = "Add at least one lowercase letter.";
    else if (!/[0-9]/.test(password)) errors.password = "Add at least one number.";
    else if (!/[^A-Za-z0-9]/.test(password)) errors.password = "Add at least one symbol, such as @, #, or !.";

    if (!values.confirmPassword) errors.confirmPassword = "Confirm your password.";
    else if (values.confirmPassword !== password) errors.confirmPassword = "Passwords do not match.";
  }

  return errors;
}

function passwordStrength(password: string) {
  const checks = [
    password.length >= 8,
    /[A-Z]/.test(password),
    /[a-z]/.test(password),
    /[0-9]/.test(password),
    /[^A-Za-z0-9]/.test(password),
  ];
  const score = checks.filter(Boolean).length;
  if (!password) return { label: "Required", width: "0%", color: "bg-gray-200" };
  if (score <= 2) return { label: "Weak", width: "35%", color: "bg-red-500" };
  if (score <= 4) return { label: "Good", width: "70%", color: "bg-amber-500" };
  return { label: "Strong", width: "100%", color: "bg-emerald-500" };
}

export function AuthForm({ mode }: { mode: Mode }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [values, setValues] = useState<AuthFields>(() => initialValues(mode));
  const [errors, setErrors] = useState<AuthErrors>({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isPending, startTransition] = useTransition();
  const strength = useMemo(() => passwordStrength(values.password), [values.password]);

  function updateField(field: keyof AuthFields, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined, form: undefined }));
  }

  function validateOnBlur(field: keyof AuthFields) {
    const nextErrors = validateAuthFields(values, mode);
    if (nextErrors[field]) {
      setErrors((current) => ({ ...current, [field]: nextErrors[field] }));
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validateAuthFields(values, mode);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const payload = {
      name: values.name.trim(),
      email: values.email.trim().toLowerCase(),
      password: values.password,
    };

    startTransition(async () => {
      try {
        if (mode === "register") {
          const response = await fetch("/api/register", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          });
          const data = await response.json().catch(() => ({}));
          if (!response.ok) {
            setErrors({ form: data.error ?? "Registration failed. Please check your details." });
            return;
          }
        }

        const result = await signIn("credentials", {
          email: payload.email,
          password: payload.password,
          redirect: false,
        });

        if (result?.error) {
          setErrors({ form: "Invalid email or password." });
          return;
        }

        router.push(searchParams.get("callbackUrl") ?? "/dashboard");
        router.refresh();
      } catch {
        setErrors({ form: "Something went wrong. Please try again." });
      }
    });
  }

  const passwordInputType = showPassword ? "text" : "password";
  const confirmPasswordInputType = showConfirmPassword ? "text" : "password";

  return (
    <form onSubmit={handleSubmit} noValidate className="card mx-auto w-full max-w-md border-t-4 border-t-blue-500 p-6">
      <h1 className="text-2xl font-semibold text-gray-950">
        {mode === "login" ? "Welcome back" : "Create account"}
      </h1>
      <p className="mt-2 text-sm text-gray-500">
        {mode === "login" ? "Login to manage your study tasks." : "Register as a student and start planning."}
      </p>

      <div className="mt-5 space-y-4">
        {mode === "register" && (
          <label className="block">
            <span className="mb-1.5 block text-sm font-medium text-gray-700">Name</span>
            <input
              name="name"
              className={`input ${errors.name ? "input-error" : ""}`}
              placeholder="Jane Student"
              value={values.name}
              onChange={(event) => updateField("name", event.target.value)}
              onBlur={() => validateOnBlur("name")}
              autoComplete="name"
              maxLength={60}
              required
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "name-error" : undefined}
            />
            {errors.name && <FieldError id="name-error" message={errors.name} />}
          </label>
        )}

        <label className="block">
          <span className="mb-1.5 block text-sm font-medium text-gray-700">Email</span>
          <input
            name="email"
            type="email"
            className={`input ${errors.email ? "input-error" : ""}`}
            placeholder="student@example.com"
            value={values.email}
            onChange={(event) => updateField("email", event.target.value)}
            onBlur={() => validateOnBlur("email")}
            autoComplete="email"
            maxLength={120}
            required
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
          />
          {errors.email && <FieldError id="email-error" message={errors.email} />}
        </label>

        <label className="block">
          <span className="mb-1.5 block text-sm font-medium text-gray-700">Password</span>
          <div className={`password-shell ${errors.password ? "input-error" : ""}`}>
            <input
              name="password"
              type={passwordInputType}
              className="password-input"
              placeholder="Minimum 8 characters"
              value={values.password}
              onChange={(event) => updateField("password", event.target.value)}
              onBlur={() => validateOnBlur("password")}
              autoComplete={mode === "login" ? "current-password" : "new-password"}
              maxLength={72}
              required
              aria-invalid={Boolean(errors.password)}
              aria-describedby={errors.password ? "password-error" : mode === "register" ? "password-help" : undefined}
            />
            <button
              type="button"
              className="password-toggle"
              onClick={() => setShowPassword((value) => !value)}
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
          {errors.password && <FieldError id="password-error" message={errors.password} />}

          {mode === "register" && (
            <div id="password-help" className="mt-2">
              <div className="h-1.5 rounded-full bg-gray-100">
                <div className={`h-full rounded-full transition-all ${strength.color}`} style={{ width: strength.width }} />
              </div>
              <p className="mt-1.5 text-xs text-gray-500">
                Strength: {strength.label}. Use uppercase, lowercase, number, and symbol.
              </p>
            </div>
          )}
        </label>

        {mode === "register" && (
          <label className="block">
            <span className="mb-1.5 block text-sm font-medium text-gray-700">Confirm password</span>
            <div className={`password-shell ${errors.confirmPassword ? "input-error" : ""}`}>
              <input
                name="confirmPassword"
                type={confirmPasswordInputType}
                className="password-input"
                placeholder="Re-enter password"
                value={values.confirmPassword}
                onChange={(event) => updateField("confirmPassword", event.target.value)}
                onBlur={() => validateOnBlur("confirmPassword")}
                autoComplete="new-password"
                maxLength={72}
                required
                aria-invalid={Boolean(errors.confirmPassword)}
                aria-describedby={errors.confirmPassword ? "confirm-password-error" : undefined}
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowConfirmPassword((value) => !value)}
                aria-label={showConfirmPassword ? "Hide confirm password" : "Show confirm password"}
              >
                {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
            {errors.confirmPassword && <FieldError id="confirm-password-error" message={errors.confirmPassword} />}
          </label>
        )}
      </div>

      {errors.form && (
        <div className="mt-4 flex gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <p>{errors.form}</p>
        </div>
      )}

      {mode === "register" && !errors.form && values.password && Object.keys(validateAuthFields(values, mode)).length === 0 && (
        <div className="mt-4 flex gap-2 rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-700">
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
          <p>Account details look valid.</p>
        </div>
      )}

      <button disabled={isPending} className="btn-primary mt-5 w-full disabled:opacity-60">
        {isPending ? "Please wait..." : mode === "login" ? "Login" : "Register"}
      </button>

      <p className="mt-5 text-center text-sm text-gray-500">
        {mode === "login" ? "No account? " : "Already have an account? "}
        <Link href={mode === "login" ? "/register" : "/login"} className="font-semibold text-blue-700 hover:text-blue-800">
          {mode === "login" ? "Register" : "Login"}
        </Link>
      </p>
    </form>
  );
}

function FieldError({ id, message }: { id: string; message: string }) {
  return (
    <p id={id} className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700">
      <AlertCircle className="h-3.5 w-3.5 shrink-0" /> {message}
    </p>
  );
}
