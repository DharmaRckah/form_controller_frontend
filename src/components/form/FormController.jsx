'use client';

import { useFormContext } from 'react-hook-form';
import InputError from '../ui/InputError';

export default function FormController({
  name,
  type,
  placeholder,
  options,
  accept
}) {
  const { register, formState: { errors } } = useFormContext();

  if (type === 'select') {
    return (
      <>
        <select {...register(name)}>
          <option value="">Select</option>
          {options.map(opt => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        <InputError error={errors[name]} />
      </>
    );
  }

  if (type === 'checkbox') {
    return (
      <>
        <input type="checkbox" {...register(name)} /> {placeholder}
        <InputError error={errors[name]} />
      </>
    );
  }

  if (type === 'file') {
    return (
      <>
        <input type="file" accept={accept} {...register(name)} />
        <InputError error={errors[name]} />
      </>
    );
  }

  return (
    <>
      <input type={type} placeholder={placeholder} {...register(name)} />
      <InputError error={errors[name]} />
    </>
  );
}
