import { useId, useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';

function FormField({
  label,
  type = 'text',
  error,
  hint,
  rightHint,
  className = '',
  ...inputProps
}) {
  const id = useId();
  const [visible, setVisible] = useState(false);
  const isPassword = type === 'password';
  const inputType = isPassword ? (visible ? 'text' : 'password') : type;

  return (
    <div className={className}>
      <div className="flex items-baseline justify-between">
        <label
          htmlFor={id}
          className="text-xs font-medium uppercase tracking-wider text-slate-400"
        >
          {label}
        </label>
        {rightHint}
      </div>
      <div className="relative mt-1.5">
        <input
          id={id}
          type={inputType}
          {...inputProps}
          className={`w-full rounded-lg border bg-white/[0.03] px-3 py-2.5 text-sm text-white placeholder:text-slate-500 transition outline-none focus:bg-white/[0.05] ${
            error
              ? 'border-red-500/50 focus:border-red-400/60 focus:ring-2 focus:ring-red-500/20'
              : 'border-white/10 focus:border-violet-400/40 focus:ring-2 focus:ring-violet-500/20'
          } ${isPassword ? 'pr-10' : ''}`}
        />
        {isPassword ? (
          <button
            type="button"
            onClick={() => setVisible((v) => !v)}
            className="absolute inset-y-0 right-2 my-1 grid h-7 w-7 place-items-center self-center rounded-md text-slate-400 hover:text-white"
            aria-label={visible ? 'Hide password' : 'Show password'}
          >
            {visible ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        ) : null}
      </div>
      {error ? (
        <p className="mt-1.5 text-xs text-red-400">{error}</p>
      ) : hint ? (
        <p className="mt-1.5 text-xs text-slate-500">{hint}</p>
      ) : null}
    </div>
  );
}

export default FormField;
