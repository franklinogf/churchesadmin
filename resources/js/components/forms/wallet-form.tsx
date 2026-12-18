import WalletController from '@/actions/App/Http/Controllers/WalletController';
import { CurrencyField } from '@/components/forms/inputs/CurrencyField';
import { FieldsGrid } from '@/components/forms/inputs/FieldsGrid';
import { InputField } from '@/components/forms/inputs/InputField';
import { ResponsiveModal, ResponsiveModalFooterSubmit } from '@/components/responsive-modal';
import type { Wallet } from '@/types/models/wallet';
import { useForm } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';
import { FieldGroup } from '../ui/field';

type WalletForm = {
  name: string;
  description: string;
  balance: string;
  bank_name: string;
  bank_account_number: string;
  bank_routing_number: string;
};

export function WalletForm({ wallet, open, setOpen }: { wallet?: Wallet; open: boolean; setOpen: (open: boolean) => void }) {
  const { t: tCommon } = useTranslation('common');
  const canEditBalance = !wallet || wallet.transactionsCount === 0;
  const { data, setData, transform, submit, errors, processing } = useForm<WalletForm>({
    name: wallet?.name ?? '',
    description: wallet?.description ?? '',
    balance: wallet?.balanceFloat ?? '',
    bank_name: wallet?.bankName ?? '',
    bank_account_number: wallet?.bankAccountNumber ?? '',
    bank_routing_number: wallet?.bankRoutingNumber ?? '',
  });

  transform(({ balance, ...rest }) => (canEditBalance ? { ...rest, balance } : rest));

  function handleSubmit(e: React.SyntheticEvent) {
    e.preventDefault();
    submit(wallet ? WalletController.update(wallet.id) : WalletController.store(), {
      onSuccess: () => {
        setOpen(false);
      },
    });
  }

  const MODEL = tCommon(($) => $.components.forms.walletForm.wallet);
  return (
    <ResponsiveModal
      open={open}
      setOpen={setOpen}
      title={
        wallet
          ? tCommon(($) => $.components.forms.walletForm.editModel, { model: MODEL })
          : tCommon(($) => $.components.forms.walletForm.addModel, { model: MODEL })
      }
      description={
        wallet
          ? tCommon(($) => $.components.forms.walletForm.editTheDetailsOfThisModel, { model: MODEL })
          : tCommon(($) => $.components.forms.walletForm.createANewModel, { model: MODEL })
      }
    >
      <form onSubmit={handleSubmit}>
        <FieldGroup>
          <InputField
            required
            label={tCommon(($) => $.components.forms.walletForm.name)}
            name="name"
            value={data.name}
            onChange={(value) => setData('name', value)}
            error={errors.name}
          />

          <InputField
            label={tCommon(($) => $.components.forms.walletForm.description)}
            name="description"
            value={data.description}
            onChange={(value) => setData('description', value)}
            error={errors.description}
          />

          {canEditBalance && (
            <CurrencyField
              label={tCommon(($) => $.components.forms.walletForm.initialAmount)}
              name="balance"
              value={data.balance}
              onValueChange={(value) => setData('balance', value ?? '')}
              error={errors.balance}
            />
          )}

          <InputField
            required
            label={tCommon(($) => $.components.forms.walletForm.bankName)}
            name="bank_name"
            value={data.bank_name}
            onChange={(value) => setData('bank_name', value)}
            error={errors.bank_name}
          />

          <FieldsGrid cols={2}>
            <InputField
              required
              label={tCommon(($) => $.components.forms.walletForm.routingNumber)}
              name="bank_routing_number"
              value={data.bank_routing_number}
              onChange={(value) => setData('bank_routing_number', value)}
              error={errors.bank_routing_number}
            />
            <InputField
              required
              label={tCommon(($) => $.components.forms.walletForm.accountNumber)}
              name="bank_account_number"
              value={data.bank_account_number}
              onChange={(value) => setData('bank_account_number', value)}
              error={errors.bank_account_number}
            />
          </FieldsGrid>

          <ResponsiveModalFooterSubmit isSubmitting={processing} label={tCommon(($) => $.components.forms.walletForm.save)} />
        </FieldGroup>
      </form>
    </ResponsiveModal>
  );
}
