import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { toast } from 'sonner';
import AuthLayout from '../components/auth/AuthLayout';
import PasswordInput from '../components/auth/PasswordInput';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import { useAuth } from '../context/AuthContext';
import { getErrorMessage } from '../api/axios';
import { usePageTitle } from '../hooks/usePageTitle';

const schema = z
  .object({
    name: z
      .string()
      .trim()
      .min(2, 'Name must be at least 2 characters')
      .max(50, 'Name must be at most 50 characters'),
    email: z.string().trim().min(1, 'Email is required').email('Enter a valid email'),
    password: z.string().min(6, 'Password must be at least 6 characters'),
    confirmPassword: z.string().min(1, 'Please confirm your password'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ['confirmPassword'],
    message: 'Passwords do not match',
  });

const strengthOf = (password) => {
  let score = 0;
  if (password.length >= 6) score += 1;
  if (password.length >= 10) score += 1;
  if (/[a-z]/.test(password) && /[A-Z]/.test(password)) score += 1;
  if (/\d/.test(password) && /[^A-Za-z0-9]/.test(password)) score += 1;
  return score; // 0-4
};
const STRENGTH_LABELS = ['Too short', 'Weak', 'Okay', 'Good', 'Strong'];

export default function Register() {
  usePageTitle('Create account');
  const { register: signUp } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [formError, setFormError] = useState(null);
  const {
    register,
    handleSubmit,
    setError,
    setFocus,
    watch,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: { name: '', email: '', password: '', confirmPassword: '' },
  });

  useEffect(() => {
    setFocus('name');
  }, [setFocus]);

  const password = watch('password') || '';
  const strength = password ? strengthOf(password) : null;
  const from = location.state?.from;
  const destination = from ? `${from.pathname}${from.search || ''}` : '/';

  const onSubmit = async ({ name, email, password: pwd }) => {
    setFormError(null);
    try {
      await signUp({ name, email, password: pwd });
      toast.success('Account created. Welcome to PrepPilot!');
      navigate(destination, { replace: true });
    } catch (error) {
      const status = error?.response?.status;
      const fieldErrors = error?.response?.data?.errors;
      if (status === 409) {
        setError('email', { message: 'An account with this email already exists' });
      } else if (status === 400 && Array.isArray(fieldErrors)) {
        fieldErrors.forEach(({ field, msg }) => {
          if (['name', 'email', 'password'].includes(field))
            setError(field, { message: msg });
        });
      } else {
        setFormError(getErrorMessage(error));
      }
    }
  };

  return (
    <AuthLayout
      title="Create your account"
      subtitle="Start practising interview questions in minutes."
      footer={
        <>
          Already have an account?{' '}
          <Link to="/login" className="font-medium text-brand hover:underline">
            Log in
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
        {formError && (
          <p
            role="alert"
            className="rounded-control bg-danger/10 px-3 py-2 text-sm text-danger"
          >
            {formError}
          </p>
        )}
        <Input
          label="Name"
          autoComplete="name"
          error={errors.name?.message}
          {...register('name')}
        />
        <Input
          label="Email"
          type="email"
          autoComplete="email"
          error={errors.email?.message}
          {...register('email')}
        />
        <PasswordInput
          label="Password"
          autoComplete="new-password"
          error={errors.password?.message}
          hint={
            strength !== null && (
              <div className="mt-2" aria-live="polite">
                <div className="flex gap-1" aria-hidden="true">
                  {[1, 2, 3, 4].map((step) => (
                    <span
                      key={step}
                      className="h-1 flex-1 rounded-full"
                      style={{
                        background: step <= strength ? 'var(--primary)' : 'var(--border)',
                      }}
                    />
                  ))}
                </div>
                <p className="mt-1 text-xs text-muted">
                  Password strength: {STRENGTH_LABELS[strength]}
                </p>
              </div>
            )
          }
          {...register('password')}
        />
        <PasswordInput
          label="Confirm password"
          autoComplete="new-password"
          error={errors.confirmPassword?.message}
          {...register('confirmPassword')}
        />
        <Button type="submit" loading={isSubmitting} className="w-full">
          Create account
        </Button>
      </form>
    </AuthLayout>
  );
}
