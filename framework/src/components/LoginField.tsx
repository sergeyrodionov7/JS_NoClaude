type LoginFieldProps = {
  id: string;
  label: string;
  type: 'tel' | 'password';
  placeholder: string;
  autoComplete: string;
  defaultValue?: string;
  invalid: boolean;
  onChange: () => void;
};

export function LoginField(props: LoginFieldProps) {
  return (
    <div className="field">
      <label htmlFor={props.id}>{props.label}</label>
      <input
        className={props.invalid ? 'form form--error' : 'form'}
        id={props.id}
        name={props.id}
        type={props.type}
        placeholder={props.placeholder}
        autoComplete={props.autoComplete}
        defaultValue={props.defaultValue}
        onChange={props.onChange}
        aria-invalid={props.invalid || undefined}
        required
      />
    </div>
  );
}
