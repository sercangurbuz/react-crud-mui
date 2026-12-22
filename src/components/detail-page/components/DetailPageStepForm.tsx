import { PropsWithChildren } from 'react';
import {
  DefaultValues,
  FieldValues,
  FormProvider,
  Path,
  useFormState,
  useWatch,
} from 'react-hook-form';

import { z } from 'zod';

//import FormProvider from '../../form/components/FormProvider';
import ValidationAlerts from '../../form/components/ValidationAlerts';
import ValidationOptionsProvider from '../../form/components/ValidationOptionsProvider';
import { useFormInitEffect } from '../../form/hooks';
import useForm, { ValidationOptions } from '../../form/hooks/useForm';
import useRegisterForm from '../../form/hooks/useRegisterForm';

interface DetailPageStepContentProps<TModel extends FieldValues> {
  schema?: z.ZodType<TModel, TModel>;
  defaultValues?: DefaultValues<TModel>;
  name: Path<TModel>;
  validationOptions?: ValidationOptions;
}

/**
 * This component is used to create a form for each step in the detail page.
 */
function DetailPageStepForm<TModel extends FieldValues>({
  schema,
  name,
  children,
  defaultValues,
  validationOptions,
  active,
}: DetailPageStepContentProps<TModel> & PropsWithChildren<{ active: boolean }>) {
  /**
   * Get model slice from parent model schema
   */
  const stepModel = useWatch({ name });
  const { defaultValues: parentDefaultValues } = useFormState();

  /**
   *  Create form for the current step
   */
  const form = useForm<TModel>({
    context: name,
    disabled: !active,
    schema,
    values: stepModel,
    defaultValues: (defaultValues ??
      (parentDefaultValues ? parentDefaultValues[name] : null)) as DefaultValues<TModel>,
  });

  /**
   * Register the form as a child in the form collection so that main form can access it
   */
  useRegisterForm({ name, form });

  /**
   * Ensure to trigger the form validation when the component is mounted
   */
  useFormInitEffect(() => {
    if (validationOptions?.runValidationsOnDataChange !== false && active) {
      void form.trigger();
    }
  }, [active]);

  return (
    <FormProvider {...form}>
      <ValidationOptionsProvider {...validationOptions}>
        <ValidationAlerts />
        {children}
      </ValidationOptionsProvider>
    </FormProvider>
  );
}

export default DetailPageStepForm;
