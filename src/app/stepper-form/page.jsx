'use client';

import { FormProvider, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';

import FormController from '@/components/form/FormController';
import StepNavigation from '@/components/form/StepNavigation';
import Stepper from '@/components/form/Stepper';

import step1Schema from '@/schemas/step1.schema';
import step2Schema from '@/schemas/step2.schema';

const schemas = [step1Schema, step2Schema];

export default function StepperFormPage() {
  const [step, setStep] = useState(1);

  const methods = useForm({
    resolver: zodResolver(schemas[step - 1]),
    mode: 'onTouched'
  });

  const next = async () => {
    const valid = await methods.trigger();
    if (!valid) return;

    // FINAL SUBMIT
    if (step === schemas.length) {
      console.log('FINAL DATA:', methods.getValues());
      return;
    }

    setStep(step + 1);
  };

  const back = () => {
    if (step > 1) setStep(step - 1);
  };

  return (
    <FormProvider {...methods}>
      <Stepper step={step} totalSteps={schemas.length} />

      <form>
        {/* STEP 1 */}
        {step === 1 && (
          <FormController
            name="email"
            type="email"
            placeholder="Enter email"
          />
        )}

        {/* STEP 2 */}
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
  );
}
