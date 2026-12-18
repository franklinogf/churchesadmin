import ExpenseTypeController from '@/actions/App/Http/Controllers/ExpenseTypeController';
import { InputField } from '@/components/forms/inputs/InputField';
import { ResponsiveModal, ResponsiveModalFooterSubmit } from '@/components/responsive-modal';
import type { ExpenseType } from '@/types/models/expense-type';
import { useForm } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';
import { FieldGroup } from '../ui/field';
import { CurrencyField } from './inputs/CurrencyField';

type ExpenseTypeFormData = {
  name: string;
  default_amount: string;
};

export function ExpenseTypeForm({ expenseType, open, setOpen }: { expenseType?: ExpenseType; open: boolean; setOpen: (open: boolean) => void }) {
  const { t: tCommon } = useTranslation('common');
  const MODEL = tCommon(($) => $.components.forms.expenseTypeForm.expenseType);
  const { data, setData, submit, errors, processing } = useForm<ExpenseTypeFormData>({
    name: expenseType?.name ?? '',
    default_amount: expenseType?.defaultAmount?.toString() ?? '',
  });

  function handleSubmit(e: React.SyntheticEvent) {
    e.preventDefault();
    submit(expenseType ? ExpenseTypeController.update(expenseType.id) : ExpenseTypeController.store(), {
      only: ['expenseTypes'],
      onSuccess: () => {
        setOpen(false);
      },
    });
  }

  return (
    <ResponsiveModal
      open={open}
      setOpen={setOpen}
      title={
        expenseType
          ? tCommon(($) => $.components.forms.expenseTypeForm.editModel, { model: MODEL })
          : tCommon(($) => $.components.forms.expenseTypeForm.addModel, { model: MODEL })
      }
      description={
        expenseType
          ? tCommon(($) => $.components.forms.expenseTypeForm.editTheDetailsOfThisModel, { model: MODEL })
          : tCommon(($) => $.components.forms.expenseTypeForm.createANewModel, { model: MODEL })
      }
    >
      <form onSubmit={handleSubmit}>
        <FieldGroup>
          <InputField
            required
            label={tCommon(($) => $.components.forms.expenseTypeForm.name)}
            name="name"
            value={data.name}
            onChange={(value) => setData('name', value)}
            error={errors.name}
          />
          <CurrencyField
            label={tCommon(($) => $.components.forms.expenseTypeForm.defaultAmount)}
            name="default_amount"
            value={data.default_amount}
            onValueChange={(value) => setData('default_amount', value ?? '')}
            error={errors.default_amount}
          />

          <ResponsiveModalFooterSubmit isSubmitting={processing} label={tCommon(($) => $.components.forms.expenseTypeForm.save)} />
        </FieldGroup>
      </form>
    </ResponsiveModal>
  );
}
