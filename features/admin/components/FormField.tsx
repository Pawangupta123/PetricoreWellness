'use client';

interface FormFieldProps {
  label: string;
  labelHindi?: string;
  tooltip?: string;
  required?: boolean;
  error?: string;
  children: React.ReactNode;
}

export function FormField({ label, labelHindi, tooltip, required, error, children }: FormFieldProps) {
  return (
    <div className="space-y-1.5">
      <label className="flex items-center gap-1.5 text-[13px] font-semibold text-gray-700">
        {label}
        {labelHindi && (
          <span className="text-gray-400 font-normal">({labelHindi})</span>
        )}
        {required && <span className="text-red-500">*</span>}
        {tooltip && (
          <span
            className="material-symbols-outlined text-gray-300 hover:text-gray-500 text-[16px] cursor-help"
            title={tooltip}
          >
            help
          </span>
        )}
      </label>
      {children}
      {error && (
        <p className="text-[12px] text-red-500 font-medium flex items-center gap-1">
          <span className="material-symbols-outlined text-[14px]">error</span>
          {error}
        </p>
      )}
    </div>
  );
}
