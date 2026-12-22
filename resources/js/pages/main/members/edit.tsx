import MemberController from '@/actions/App/Http/Controllers/MemberController';
import MemberStatusController from '@/actions/App/Http/Controllers/MemberStatusController';
import type { Option } from '@/components/custom-ui/MultiSelect';
import { AddressFormSkeleton } from '@/components/forms/AddressFormSkeleton';
import { Form } from '@/components/forms/Form';
import { DateField } from '@/components/forms/inputs/DateField';
import { FieldsGrid } from '@/components/forms/inputs/FieldsGrid';
import { InputField } from '@/components/forms/inputs/InputField';
import { MultiSelectField } from '@/components/forms/inputs/MultiSelectField';
import { PhoneField } from '@/components/forms/inputs/PhoneField';
import { SelectField } from '@/components/forms/inputs/SelectField';
import { PageTitle } from '@/components/PageTitle';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Separator } from '@/components/ui/separator';
import { TenantPermission } from '@/enums/TenantPermission';
import { useUser } from '@/hooks/use-user';
import AppLayout from '@/layouts/app-layout';
import { convertTagsToMultiselectOptions, getMultiselecOptionsLabels } from '@/lib/mutliselect';
import useConfirmationStore from '@/stores/confirmation-store';
import type { BreadcrumbItem, SelectOption } from '@/types';
import { type AddressFormData } from '@/types/models/address';
import { type DeactivationCode } from '@/types/models/deactivation-code';
import { type Member } from '@/types/models/member';
import { type Tag } from '@/types/models/tag';
import { router, useForm } from '@inertiajs/react';
import { CheckCircleIcon, XCircleIcon } from 'lucide-react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

type EditForm = {
  name: string;
  last_name: string;
  email: string;
  phone: string;
  dob: string | null;
  baptism_date: string | null;
  salvation_date: string | null;
  gender: string;
  civil_status: string;
  skills: Option[];
  categories: Option[];
  address: AddressFormData;
};

interface EditPageProps {
  genders: SelectOption[];
  civilStatuses: SelectOption[];
  skills: Tag[];
  categories: Tag[];
  member: Member;
  deactivationCodes: DeactivationCode[];
}
export default function Edit({ member, genders, civilStatuses, skills, categories, deactivationCodes }: EditPageProps) {
  const { t: tPages } = useTranslation('pages');
  const { can: userCan } = useUser();
  const { openConfirmation } = useConfirmationStore();
  const [deactivateDialogOpen, setDeactivateDialogOpen] = useState(false);
  const [selectedDeactivationCode, setSelectedDeactivationCode] = useState<string>('');
  const { data, setData, submit, errors, processing, transform } = useForm<EditForm>({
    name: member.name,
    last_name: member.lastName,
    email: member.email ?? '',
    phone: member.phone ?? '',
    dob: member.dob,
    baptism_date: member.baptismDate,
    salvation_date: member.salvationDate,
    gender: member.gender,
    civil_status: member.civilStatus,
    skills: convertTagsToMultiselectOptions(member.skills),
    categories: convertTagsToMultiselectOptions(member.categories),
    address: {
      address_1: member.address?.address1 ?? '',
      address_2: member.address?.address2 ?? '',
      city: member.address?.city ?? '',
      state: member.address?.state ?? '',
      country: member.address?.country ?? '',
      zip_code: member.address?.zipCode ?? '',
    },
  });

  transform((data) => ({
    ...data,
    skills: getMultiselecOptionsLabels(data.skills),
    categories: getMultiselecOptionsLabels(data.categories),
  }));

  const handleSubmit = () => {
    submit(MemberController.update(member.id), { preserveScroll: true });
  };
  const breadcrumbs: BreadcrumbItem[] = [
    {
      title: tPages(($) => $.main.members.edit.members),
      href: MemberController.index().url,
    },
    {
      title: tPages(($) => $.main.members.edit.editModel, { model: tPages(($) => $.main.members.edit.member) }),
    },
  ];
  return (
    <AppLayout breadcrumbs={breadcrumbs} title={tPages(($) => $.main.members.edit.members)}>
      <PageTitle>{tPages(($) => $.main.members.edit.editModel, { model: tPages(($) => $.main.members.edit.member) })}</PageTitle>
      <div className="mx-auto mt-6 grid max-w-7xl grid-cols-1 gap-6 px-4 lg:grid-cols-3">
        {/* Main Form - Takes 2/3 of the space on large screens */}
        <div className="lg:col-span-2">
          <Form isSubmitting={processing} className="w-full" onSubmit={handleSubmit}>
            <InputField required label="Name" value={data.name} onChange={(value) => setData('name', value)} error={errors.name} />
            <InputField
              required
              label="Last Name"
              value={data.last_name}
              onChange={(value) => setData('last_name', value)}
              error={errors.last_name}
            />
            <FieldsGrid>
              <InputField label="Email" type="email" value={data.email} onChange={(value) => setData('email', value)} error={errors.email} />
              <PhoneField label="Phone" value={data.phone} onChange={(value) => setData('phone', value)} error={errors.phone} />
            </FieldsGrid>

            <DateField maxDate="today" label="Date of Birth" value={data.dob} onChange={(value) => setData('dob', value)} error={errors.dob} />

            <DateField
              maxDate="today"
              label={tPages(($) => $.main.members.edit.baptismDate)}
              value={data.baptism_date}
              onChange={(value) => setData('baptism_date', value)}
              error={errors.baptism_date}
            />

            <DateField
              maxDate="today"
              label={tPages(($) => $.main.members.edit.salvationDate)}
              value={data.salvation_date}
              onChange={(value) => setData('salvation_date', value)}
              error={errors.salvation_date}
            />

            <FieldsGrid>
              <SelectField
                required
                label={tPages(($) => $.main.members.edit.gender)}
                value={data.gender}
                onValueChange={(value) => setData('gender', value)}
                options={genders}
                error={errors.gender}
              />
              <SelectField
                required
                label={tPages(($) => $.main.members.edit.civilStatus)}
                value={data.civil_status}
                onValueChange={(value) => setData('civil_status', value)}
                options={civilStatuses}
                error={errors.civil_status}
              />
            </FieldsGrid>

            <FieldsGrid>
              <MultiSelectField
                label={tPages(($) => $.main.members.edit.skills)}
                value={data.skills}
                onChange={(value) => setData('skills', value)}
                options={skills}
                error={errors.skills}
              />
              <MultiSelectField
                label={tPages(($) => $.main.members.edit.categories)}
                value={data.categories}
                onChange={(value) => setData('categories', value)}
                options={categories}
                error={errors.categories}
              />
            </FieldsGrid>
            <Separator className="my-8" />

            <AddressFormSkeleton
              data={data.address}
              setData={(value) => {
                setData('address', value);
              }}
              errors={errors}
              errorsName="address"
            />
          </Form>
        </div>

        {/* Member Status Sidebar - Takes 1/3 of the space on large screens */}
        <div className="lg:col-span-1">
          <div className="sticky top-6 space-y-4">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-3 text-lg">
                  {member.active ? (
                    <>
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-green-100">
                        <CheckCircleIcon className="h-5 w-5 text-green-600" />
                      </div>
                      {tPages(($) => $.main.members.edit.status)}
                    </>
                  ) : (
                    <>
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-red-100">
                        <XCircleIcon className="h-5 w-5 text-red-600" />
                      </div>
                      {tPages(($) => $.main.members.edit.status)}
                    </>
                  )}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground text-sm font-medium">{tPages(($) => $.main.members.edit.status)}</span>
                    <Badge variant={member.active ? 'default' : 'destructive'} className="text-sm font-semibold">
                      {member.active ? tPages(($) => $.main.members.edit.active) : tPages(($) => $.main.members.edit.inactive)}
                    </Badge>
                  </div>

                  {!member.active && member.deactivationCode && (
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground text-sm font-medium">{tPages(($) => $.main.members.edit.deactivationCode)}</span>
                      <Badge variant="outline" className="text-sm">
                        {member.deactivationCode.name}
                      </Badge>
                    </div>
                  )}

                  {member.active && (
                    <p className="text-muted-foreground text-sm">{tPages(($) => $.main.members.edit.thisMemberIsCurrentlyActiveAndWillAppearIn)}</p>
                  )}

                  {!member.active && (
                    <p className="text-muted-foreground text-sm">{tPages(($) => $.main.members.edit.thisMemberIsInactiveAndWillNotAppearIn)}</p>
                  )}
                </div>
                <Separator />

                <div className="space-y-3">
                  <div className="space-y-2">
                    {member.active && userCan(TenantPermission.MEMBERS_DEACTIVATE) && (
                      <Dialog open={deactivateDialogOpen} onOpenChange={setDeactivateDialogOpen}>
                        <DialogTrigger asChild>
                          <Button variant="destructive" size="sm" className="w-full justify-start">
                            <XCircleIcon className="mr-2 h-4 w-4" />
                            {tPages(($) => $.main.members.edit.deactivate)} {tPages(($) => $.main.members.edit.member)}
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="sm:max-w-md">
                          <DialogHeader>
                            <DialogTitle className="flex items-center gap-2">
                              <XCircleIcon className="h-5 w-5 text-red-600" />
                              {tPages(($) => $.main.members.edit.deactivate)} {tPages(($) => $.main.members.edit.member)}
                            </DialogTitle>
                            <DialogDescription className="pt-2">
                              {tPages(($) => $.main.members.edit.areYouSureYouWantToDeactivateThisModel, {
                                model: tPages(($) => $.main.members.edit.member),
                              })}
                              <br />
                              <span className="text-muted-foreground mt-2 block text-sm">
                                {tPages(($) => $.main.members.edit.pleaseSelectAReasonForDeactivationThisWillRemove)}
                              </span>
                            </DialogDescription>
                          </DialogHeader>
                          <div className="space-y-4 py-4">
                            <SelectField
                              label={tPages(($) => $.main.members.edit.deactivationCode)}
                              value={selectedDeactivationCode}
                              onValueChange={setSelectedDeactivationCode}
                              options={deactivationCodes.map((code) => ({ value: code.id.toString(), label: code.name }))}
                              required
                            />
                          </div>
                          <DialogFooter className="gap-2">
                            <Button variant="outline" onClick={() => setDeactivateDialogOpen(false)} className="flex-1">
                              {tPages(($) => $.main.members.edit.cancel)}
                            </Button>
                            <Button
                              variant="destructive"
                              onClick={() => {
                                if (selectedDeactivationCode) {
                                  router.visit(
                                    MemberStatusController.destroy(member.id, { query: { deactivation_code_id: selectedDeactivationCode } }),
                                    {
                                      preserveState: true,
                                      preserveScroll: true,
                                      onSuccess: () => {
                                        setDeactivateDialogOpen(false);
                                        setSelectedDeactivationCode('');
                                      },
                                    },
                                  );
                                }
                              }}
                              disabled={!selectedDeactivationCode}
                              className="flex-1"
                            >
                              <XCircleIcon className="mr-2 h-4 w-4" />
                              {tPages(($) => $.main.members.edit.deactivate)}
                            </Button>
                          </DialogFooter>
                        </DialogContent>
                      </Dialog>
                    )}

                    {!member.active && userCan(TenantPermission.MEMBERS_ACTIVATE) && (
                      <Button
                        variant="default"
                        size="sm"
                        className="w-full justify-start"
                        onClick={() => {
                          openConfirmation({
                            title: tPages(($) => $.main.members.edit.activate),
                            description: tPages(($) => $.main.members.edit.areYouSureYouWantToActivateThisModel, {
                              model: tPages(($) => $.main.members.edit.member),
                            }),
                            actionLabel: tPages(($) => $.main.members.edit.activate),
                            actionVariant: 'default',
                            cancelLabel: tPages(($) => $.main.members.edit.cancel),
                            onAction: () => {
                              router.visit(MemberStatusController.update(member.id), {
                                preserveState: true,
                                preserveScroll: true,
                              });
                            },
                          });
                        }}
                      >
                        <CheckCircleIcon className="mr-2 h-4 w-4" />
                        {tPages(($) => $.main.members.edit.activate)} {tPages(($) => $.main.members.edit.member)}
                      </Button>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Info Card */}
            <Card className="border-muted bg-muted/20">
              <CardContent className="p-4">
                <h4 className="mb-2 flex items-center gap-2 text-sm font-semibold">
                  <span className="h-2 w-2 rounded-full bg-blue-500"></span>
                  {tPages(($) => $.main.members.edit.quickInfo)}
                </h4>
                <div className="text-muted-foreground space-y-2 text-xs">
                  <p>• {tPages(($) => $.main.members.edit.activeMembersAppearInMemberListsAndReports)}</p>
                  <p>• {tPages(($) => $.main.members.edit.inactiveMembersAreHiddenFromDefaultViews)}</p>
                  <p>• {tPages(($) => $.main.members.edit.deactivationReasonsHelpTrackWhyMembersLeft)}</p>
                  <p>• {tPages(($) => $.main.members.edit.membersCanBeReactivatedAtAnyTime)}</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
