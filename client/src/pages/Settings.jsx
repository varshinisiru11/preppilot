import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { toast } from 'sonner';
import { Monitor, Moon, Sun } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import PasswordInput from '../components/auth/PasswordInput';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import api, { getErrorMessage } from '../api/axios';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

const profileSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Name must be at least 2 characters')
    .max(50, 'Name must be at most 50 characters'),
});

const passwordSchema = z
  .object({
    currentPassword: z.string().min(1, 'Current password is required'),
    newPassword: z.string().min(6, 'New password must be at least 6 characters'),
    confirmPassword: z.string().min(1, 'Please confirm the new password'),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    path: ['confirmPassword'],
    message: 'Passwords do not match',
  })
  .refine((data) => data.newPassword !== data.currentPassword, {
    path: ['newPassword'],
    message: 'New password must be different',
  });

function ProfileForm() {
  const { user, updateUser } = useAuth();
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting, isDirty },
    reset,
  } = useForm({
    resolver: zodResolver(profileSchema),
    defaultValues: { name: user?.name || '' },
  });

  const onSubmit = async (values) => {
    try {
      const res = await api.patch('/auth/me', values);
      updateUser(res.data.user);
      reset({ name: res.data.user.name });
      toast.success('Profile updated');
    } catch (error) {
      const fieldErrors = error?.response?.data?.errors;
      if (Array.isArray(fieldErrors))
        fieldErrors.forEach(
          ({ field, msg }) => field === 'name' && setError('name', { message: msg })
        );
      toast.error(getErrorMessage(error));
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
      <Input
        label="Name"
        autoComplete="name"
        error={errors.name?.message}
        {...register('name')}
      />
      <Input label="Email" value={user?.email || ''} readOnly disabled />
      <Button type="submit" loading={isSubmitting} disabled={!isDirty}>
        Save profile
      </Button>
    </form>
  );
}

function PasswordForm() {
  const [formError, setFormError] = useState(null);
  const {
    register,
    handleSubmit,
    setError,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(passwordSchema),
    defaultValues: { currentPassword: '', newPassword: '', confirmPassword: '' },
  });

  const onSubmit = async ({ currentPassword, newPassword }) => {
    setFormError(null);
    try {
      await api.patch('/auth/password', { currentPassword, newPassword });
      toast.success('Password changed');
      reset();
    } catch (error) {
      const status = error?.response?.status;
      if (status === 401)
        setError('currentPassword', { message: 'Current password is incorrect' });
      else setFormError(getErrorMessage(error));
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
      {formError && (
        <p
          role="alert"
          className="rounded-control bg-danger/10 px-3 py-2 text-sm text-danger"
        >
          {formError}
        </p>
      )}
      <PasswordInput
        label="Current password"
        autoComplete="current-password"
        error={errors.currentPassword?.message}
        {...register('currentPassword')}
      />
      <PasswordInput
        label="New password"
        autoComplete="new-password"
        error={errors.newPassword?.message}
        {...register('newPassword')}
      />
      <PasswordInput
        label="Confirm new password"
        autoComplete="new-password"
        error={errors.confirmPassword?.message}
        {...register('confirmPassword')}
      />
      <Button type="submit" loading={isSubmitting}>
        Change password
      </Button>
    </form>
  );
}

const THEMES = [
  { value: 'light', label: 'Light', icon: Sun },
  { value: 'dark', label: 'Dark', icon: Moon },
  { value: 'system', label: 'System', icon: Monitor },
];

export default function Settings() {
  const { theme, setTheme } = useTheme();
  return (
    <div>
      <PageHeader
        title="Settings"
        subtitle="Manage your profile, password and appearance."
      />
      <div className="grid max-w-2xl gap-6">
        <section
          aria-labelledby="profile-title"
          className="rounded-card border border-border bg-surface p-5 shadow-soft"
        >
          <h2 id="profile-title" className="mb-4 font-display text-base font-semibold">
            Profile
          </h2>
          <ProfileForm />
        </section>
        <section
          aria-labelledby="password-title"
          className="rounded-card border border-border bg-surface p-5 shadow-soft"
        >
          <h2 id="password-title" className="mb-4 font-display text-base font-semibold">
            Password
          </h2>
          <PasswordForm />
        </section>
        <section
          aria-labelledby="theme-title"
          className="rounded-card border border-border bg-surface p-5 shadow-soft"
        >
          <h2 id="theme-title" className="mb-4 font-display text-base font-semibold">
            Appearance
          </h2>
          <div role="radiogroup" aria-label="Theme" className="flex flex-wrap gap-2">
            {THEMES.map(({ value, label, icon: Icon }) => (
              <button
                key={value}
                type="button"
                role="radio"
                aria-checked={theme === value}
                onClick={() => setTheme(value)}
                className={`flex min-h-[44px] items-center gap-2 rounded-control border px-4 text-sm ${theme === value ? 'border-primary bg-primary/10 font-medium text-brand' : 'border-border'}`}
              >
                <Icon className="h-4 w-4" aria-hidden="true" /> {label}
              </button>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
