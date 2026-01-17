'use client';

import { FormProvider, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';

import api from '../../lib/api';
import FormController from '@/components/form/FormController';
import StepNavigation from '@/components/form/StepNavigation';
import Stepper from '@/components/form/Stepper';

import step1Schema from '@/schemas/step1.schema';
import step2Schema from '@/schemas/step2.schema';

const schemas = [step1Schema, step2Schema];

export default function SignupPage() {
  const [step, setStep] = useState(1);
  const router = useRouter();

  const methods = useForm({
    resolver: zodResolver(schemas[step - 1]),
    mode: 'onTouched'
  });

  const next = async () => {
    const valid = await methods.trigger();
    if (!valid) {
      toast.error('Please fix validation errors');
      return;
    }

    if (step === schemas.length) {
      try {
        const data = methods.getValues();
        await api.post('/auth/register', data);

        toast.success('Registration successful');
        router.push('/login');
      } catch (err) {
        toast.error(err?.response?.data?.message || 'Registration failed');
      }
      return;
    }

    setStep(step + 1);
  };

  const back = () => setStep(step - 1);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-100 to-emerald-200 px-4">
      <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-8">
        <Stepper step={step} totalSteps={schemas.length} />

        <FormProvider {...methods}>
          <form>
            {step === 1 && (
              <FormController
                name="email"
                type="email"
                placeholder="Enter email"
              />
            )}

            {step === 2 && (
              <FormController
                name="password"
                type="password"
                placeholder="Enter password"
              />
            )}

            <StepNavigation
              step={step}
              next={next}
              back={back}
              isLast={step === schemas.length}
            />
          </form>
        </FormProvider>
      </div>
    </div>
  );
}
