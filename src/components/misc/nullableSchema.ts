import { z } from 'zod';

export default function nullable<TSchema extends z.ZodObject>(schema: TSchema) {
  const entries = Object.entries(schema.shape) as [
    keyof TSchema['shape'],
    TSchema['shape'][keyof TSchema['shape']],
  ][];

  const newProps = entries.reduce(
    (acc, [key, value]) => {
      acc[key] = value.nullable();
      return acc;
    },
    {} as {
      [key in keyof TSchema['shape']]: z.ZodNullable<TSchema['shape'][key]>;
    },
  );

  return z.object(newProps);
}
