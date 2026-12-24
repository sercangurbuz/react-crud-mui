import { Stack } from '@mui/material';
import { Meta, StoryObj } from '@storybook/react';
import { z } from 'zod';

import DetailPage from '../../components/detail-page/pages/DetailPage';
import Field from '../../components/form/Field';
import MaskedInput from '../../components/masked-input/MaskedInput';

const meta: Meta<typeof MaskedInput> = {
  title: 'Components/MaskedInput',
  component: MaskedInput,
  args: {},
};
export default meta;

type Story = StoryObj<typeof MaskedInput>;

const ipv4Mask = /^\d{0,3}(?:\.\d{0,3}){0,3}$/;
const ipv4CidrMask = /^\d{0,3}(?:\.\d{0,3}){0,3}(?:\/\d{0,2})?$/;

export const Simple: Story = {
  render() {
    return (
      <DetailPage
        defaultValues={{
          phone: '',
          repeat: null,
          ip: '',
          cidr: '',
        }}
        bordered
        schema={z.object({
          repeat: z.coerce.number(),
          phone: z.string().regex(/^\+905[0-9]{2}[1-9][0-9]{6}$/),
          ip: z.union([z.literal(''), z.ipv4()]),
          cidr: z.union([z.literal(''), z.cidrv4()]),
        })}
        showHeader={false}
        onSave={console.log}
      >
        <Stack gap={2} width={400} p={4}>
          <Field.MaskedInput
            name="phone"
            label="Phone"
            mask="+9\0(500) 000-00-00"
            storeValue="stripped"
          />
          <Field.Watch name="phone" render={(value) => <div>Value: {value}</div>} />
          <Field.MaskedInput
            name="repeat"
            label="Repeat Sample"
            mask={'0'.repeat(10)}
            placeholderChar="#"
            helperText="Repeated 10 times with number char"
          />
          <Field.MaskedInput
            name="ip"
            label="IPv4 address"
            mask={ipv4Mask}
            placeholder="192.168.1.1"
            helperText="Enter an IPv4 address"
          />
          <Field.MaskedInput
            name="cidr"
            label="IPv4 CIDR block"
            mask={ipv4CidrMask}
            placeholder="192.168.1.0/24"
            helperText="Enter an IPv4 address and prefix length (0-32)"
          />
        </Stack>
      </DetailPage>
    );
  },
};
