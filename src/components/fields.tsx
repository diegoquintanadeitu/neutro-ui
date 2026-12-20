import { useId, useState } from "react";
import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes, TextareaHTMLAttributes } from "react";
import { ChevronDownIcon } from "../icons.js";
import { cx } from "./cx.js";

export type FieldProps = {
  /** Etiqueta visible. No se reemplaza con `placeholder`, que desaparece al escribir. */
  label: ReactNode;
  hint?: ReactNode;
  /** Mensaje de error: marca el campo como inválido y se lee junto con él. */
  error?: ReactNode;
  requiredText?: string;
};
type Control = { id?: string; required?: boolean; "aria-describedby"?: string };

/** Ids y atributos que unen un control con su ayuda y su error (WCAG 1.3.1, 3.3.1 y 3.3.2). */
export function useField({ id, required, hint, error, "aria-describedby": describedBy }: Control & Pick<FieldProps, "hint" | "error">) {
  const auto = useId();
  const fieldId = id ?? auto;
  const hintId = hint ? `${fieldId}-hint` : undefined;
  const errorId = error ? `${fieldId}-error` : undefined;
  return {
    hintId,
    errorId: `${fieldId}-error`,
    control: { id: fieldId, required, "aria-invalid": error ? true : undefined, "aria-describedby": cx(describedBy, hintId, errorId) || undefined },
  };
}

const Required = ({ text = "(obligatorio)" }: { text?: string }) => (
  <>
    {" "}
    <span className="nu-hint">{text}</span>
  </>
);
const Hint = ({ id, children }: { id?: string; children: ReactNode }) =>
  children ? (
    <span id={id} className="nu-hint">
      {children}
    </span>
  ) : null;
/** Siempre montado: los lectores solo anuncian cambios dentro de una región que ya existía. */
const FieldError = ({ id, children }: { id: string; children: ReactNode }) => (
  <div aria-live="polite">
    {children && (
      <p id={id} className="nu-error">
        {children}
      </p>
    )}
  </div>
);

export function Field({ label, hint, error, requiredText, className, field, children }: FieldProps & { className?: string; field: ReturnType<typeof useField>; children: ReactNode }) {
  return (
    <div className={cx("nu-field", className)}>
      <label className="nu-label" htmlFor={field.control.id}>
        {label}
        {field.control.required && requiredText !== "" && <Required text={requiredText} />}
      </label>
      <Hint id={field.hintId}>{hint}</Hint>
      {children}
      <FieldError id={field.errorId}>{error}</FieldError>
    </div>
  );
}

/** Varios controles con un nombre en común: opciones, o una fecha y su hora. */
export function FieldGroup({ label, hint, error, requiredText, className, field, children }: FieldProps & { className?: string; field: ReturnType<typeof useField>; children: ReactNode }) {
  return (
    <fieldset className={cx("nu-field", className)} aria-describedby={field.control["aria-describedby"]}>
      <legend className="nu-label">
        {label}
        {field.control.required && <Required text={requiredText} />}
      </legend>
      <Hint id={field.hintId}>{hint}</Hint>
      {children}
      <FieldError id={field.errorId}>{error}</FieldError>
    </fieldset>
  );
}

export type TextFieldProps = FieldProps & InputHTMLAttributes<HTMLInputElement>;

/** Campo de una línea. Con `type` y `autoComplete` el teléfono muestra el teclado correcto y completa solo (WCAG 1.3.5). */
export function TextField({ label, hint, error, requiredText, className, ...rest }: TextFieldProps) {
  const field = useField({ ...rest, hint, error });
  return (
    <Field {...{ label, hint, error, requiredText, className, field }}>
      <input type="text" {...rest} {...field.control} className="nu-input" />
    </Field>
  );
}

export type TextAreaProps = FieldProps & TextareaHTMLAttributes<HTMLTextAreaElement>;

/** Campo de varias líneas: crece con el texto donde el navegador lo permite. */
export function TextArea({ label, hint, error, requiredText, className, rows = 4, ...rest }: TextAreaProps) {
  const field = useField({ ...rest, hint, error });
  return (
    <Field {...{ label, hint, error, requiredText, className, field }}>
      <textarea {...rest} {...field.control} rows={rows} className="nu-input" />
    </Field>
  );
}

export type SelectProps = FieldProps & SelectHTMLAttributes<HTMLSelectElement>;

/** Lista de opciones nativa: en el teléfono abre el selector del sistema. Las opciones van como `<option>`. */
export function Select({ label, hint, error, requiredText, className, ...rest }: SelectProps) {
  const field = useField({ ...rest, hint, error });
  return (
    <Field {...{ label, hint, error, requiredText, className, field }}>
      <div className="nu-select">
        <select {...rest} {...field.control} className="nu-input" />
        {/* La flecha nativa ignora el espaciado del campo y queda pegada al borde. */}
        {!rest.multiple && <ChevronDownIcon />}
      </div>
    </Field>
  );
}

export type CheckboxProps = FieldProps & Omit<InputHTMLAttributes<HTMLInputElement>, "type">;

/** Casilla: se toca en toda la etiqueta, no solo en el cuadrado. */
export function Checkbox({ label, hint, error, requiredText, className, ...rest }: CheckboxProps) {
  const field = useField({ ...rest, hint, error });
  return (
    <div className={cx("nu-field", className)}>
      <label className="nu-choice">
        <input {...rest} {...field.control} type="checkbox" />
        <span>
          {label}
          {rest.required && <Required text={requiredText} />}
        </span>
      </label>
      <Hint id={field.hintId}>{hint}</Hint>
      <FieldError id={field.errorId}>{error}</FieldError>
    </div>
  );
}

/** Encender o apagar algo que se aplica en el momento. Si hay que guardar después, va `Checkbox`. */
export function Switch({ label, hint, error, className, ...rest }: Omit<CheckboxProps, "requiredText" | "required">) {
  const field = useField({ ...rest, hint, error });
  return (
    <div className={cx("nu-field", className)}>
      <label className="nu-choice">
        {/* El estado sale del propio checkbox: agregar aria-checked podría contradecirlo. */}
        {/* oxlint-disable-next-line jsx-a11y/role-has-required-aria-props */}
        <input {...rest} {...field.control} type="checkbox" role="switch" className="nu-switch" />
        <span>{label}</span>
      </label>
      <Hint id={field.hintId}>{hint}</Hint>
      <FieldError id={field.errorId}>{error}</FieldError>
    </div>
  );
}

export type SliderProps = Omit<FieldProps, "requiredText"> & Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "onChange" | "value" | "defaultValue"> & {
  value?: number;
  defaultValue?: number;
  onChange?: (value: number) => void;
  /** Cómo se escribe y se lee el valor: `(v) => "$ " + v`. */
  format?: (value: number) => string;
};

/** Elegir un valor aproximado dentro de un rango. Si importa el número exacto, va `TextField`. */
export function Slider({ label, hint, error, className, value, defaultValue, min = 0, onChange, format = String, ...rest }: SliderProps) {
  const field = useField({ ...rest, hint, error });
  const [local, setLocal] = useState(defaultValue ?? Number(min));
  const current = value ?? local;
  return (
    <div className={cx("nu-field", className)}>
      <span className="nu-progress-head">
        <label className="nu-label" htmlFor={field.control.id}>
          {label}
        </label>
        <output htmlFor={field.control.id}>{format(current)}</output>
      </span>
      <Hint id={field.hintId}>{hint}</Hint>
      <input
        {...rest}
        id={field.control.id}
        aria-describedby={field.control["aria-describedby"]}
        type="range"
        className="nu-slider"
        min={min}
        value={current}
        aria-valuetext={format(current)}
        onChange={(e) => {
          setLocal(e.target.valueAsNumber);
          onChange?.(e.target.valueAsNumber);
        }}
      />
      <FieldError id={field.errorId}>{error}</FieldError>
    </div>
  );
}

export type FileFieldProps = FieldProps & Omit<InputHTMLAttributes<HTMLInputElement>, "type">;

/** Subir archivos. También se pueden soltar encima. Decí en `hint` qué formatos y tamaño se aceptan. */
export function FileField({ label, hint, error, requiredText, className, ...rest }: FileFieldProps) {
  const field = useField({ ...rest, hint, error });
  return (
    <Field {...{ label, hint, error, requiredText, className, field }}>
      <input {...rest} {...field.control} type="file" className="nu-input nu-file" />
    </Field>
  );
}

export type RadioGroupProps = FieldProps & {
  name?: string;
  options: { value: string; label: ReactNode; disabled?: boolean }[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  required?: boolean;
  className?: string;
};

/** Una opción entre pocas, todas a la vista. Con muchas conviene `Select`. */
export function RadioGroup({ label, hint, error, requiredText, name, options, value, defaultValue, onChange, required, className }: RadioGroupProps) {
  const field = useField({ required, hint, error });
  const groupName = name ?? field.control.id;
  return (
    <FieldGroup {...{ label, hint, error, requiredText, className, field }}>
      {options.map((o) => (
        <label key={o.value} className="nu-choice">
          <input
            type="radio"
            name={groupName}
            value={o.value}
            disabled={o.disabled}
            required={required}
            {...(value === undefined ? { defaultChecked: defaultValue === o.value } : { checked: value === o.value })}
            onChange={() => onChange?.(o.value)}
          />
          <span>{o.label}</span>
        </label>
      ))}
    </FieldGroup>
  );
}
