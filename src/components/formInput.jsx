import { cloneElement, isValidElement, useId, useState } from "react";
import { z } from "zod";

export default function Input({ className = "", customized, type: inputType, ...props }) {
  const metadata = {
    type: "text",
    id: "",
    name: "",
    placeholder: "",
  };

  switch (inputType) {
    case "email":
      metadata.type = "email";
      metadata.id = "email";
      metadata.name = "email";
      metadata.placeholder = "Digite seu e-mail";
      break;

    case "password":
      metadata.type = "password";
      metadata.id = "password";
      metadata.name = "password";
      metadata.placeholder = "Digite sua senha";
      break;

    case "confirmPassword":
      metadata.type = "password";
      metadata.id = "confirmPassword";
      metadata.name = "confirmPassword";
      metadata.placeholder = "Confirme sua senha";
      break;

    case "customized":
      metadata.type = customized?.type || "text";
      metadata.id = customized?.id || "";
      metadata.name = customized?.name || "";
      metadata.placeholder = customized?.placeholder || "";
      break;

    default:
      metadata.type = inputType || "text";
      break;
  }

  return (
    <input
      {...metadata}
      {...props}
      type={metadata.type}
      className={`w-full bg-transparent px-1 py-2 text-slate-900 outline-none placeholder:text-slate-500 ${className}`}
    />
  );
}

const passwordConfirmationSchema = z
  .object({
    password: z.string(),
    confirmPassword: z.string(),
  })
  .refine(({ password, confirmPassword }) => password === confirmPassword, {
    message: "Passwords do not match.",
    path: ["confirmPassword"],
  });

function validatePasswordConfirmation(password, confirmPassword) {
  return passwordConfirmationSchema.safeParse({ password, confirmPassword });
}

export function PasswordInputConfirmation({
  yourInput,
  errorMessage = "",
  onInputChange,
  passwordPlaceholder = "Digite sua senha",
}) {
  const errorId = useId();
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const displayedError = errorMessage || passwordError;

  if (
    !isValidElement(yourInput) ||
    yourInput.type !== Input ||
    yourInput.props.type !== "confirmPassword"
  ) {
    throw new TypeError('yourInput must be an <Input> with type="confirmPassword".');
  }

  function updateError(nextPassword, nextConfirmPassword) {
    if (!nextConfirmPassword) {
      setPasswordError("");
      return;
    }

    const result = validatePasswordConfirmation(nextPassword, nextConfirmPassword);
    setPasswordError(result.success ? "" : result.error.issues[0].message);
  }

  function handlePasswordChange(event) {
    const nextPassword = event.currentTarget.value;
    setPassword(nextPassword);
    updateError(nextPassword, confirmPassword);
    onInputChange?.();
  }

  function handleConfirmPasswordChange(event) {
    const nextConfirmPassword = event.currentTarget.value;
    setConfirmPassword(nextConfirmPassword);
    updateError(password, nextConfirmPassword);
    yourInput.props.onChange?.(event);
    onInputChange?.();
  }

  const existingDescription = yourInput.props["aria-describedby"];
  const describedBy = displayedError
    ? [existingDescription, errorId].filter(Boolean).join(" ")
    : existingDescription;
  const confirmInput = cloneElement(yourInput, {
    value: confirmPassword,
    onChange: handleConfirmPasswordChange,
    required: yourInput.props.required ?? true,
    "aria-invalid": Boolean(displayedError),
    "aria-describedby": describedBy,
  });

  return (
    <>
      <div className="border-b-2 border-gray-300 transition-colors duration-200 focus-within:border-blue-600 motion-reduce:transition-none">
        <label htmlFor="password" className="sr-only">Password</label>
        <Input
          type="password"
          value={password}
          onChange={handlePasswordChange}
          placeholder={passwordPlaceholder}
          required
          aria-invalid={Boolean(displayedError)}
          aria-describedby={displayedError ? errorId : undefined}
        />
      </div>
      <div>
        <div className="border-b-2 border-gray-300 transition-colors duration-200 focus-within:border-blue-600 motion-reduce:transition-none">
          <label
            htmlFor={yourInput.props.id || "confirmPassword"}
            className="sr-only"
          >
            Confirm password
          </label>
          {confirmInput}
        </div>
        {displayedError && (
          <p id={errorId} role="alert" className="mt-2 text-sm text-red-600">
            {displayedError}
          </p>
        )}
      </div>
    </>
  );
}