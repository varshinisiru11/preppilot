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
import { forgetEmail, getErrorMessage, getSavedEmail } from '../api/axios';
import { usePageTitle } from '../hooks/usePageTitle';

const schema = z.object({
  email: z.string().trim().min(1, 'Email is required').email('Enter a valid email'),
  password: z.string().min(1, 'Password is required'),
  remember: z.boolean(),
});

export default function Login() {
  usePageTitle('Log in');
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [formError, setFormError] = useState(null);
  const [savedEmail, setSavedEmail] = useState(getSavedEmail);
  const {
    register,
    handleSubmit,
    setError,
    setFocus,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: { email: savedEmail, password: '', remember: true },
  });

  useEffect(() => {
    setFocus(savedEmail ? 'password' : 'email');
  }, [setFocus, savedEmail]);

  const switchAccount = () => {
    forgetEmail();
    setSavedEmail('');
    setValue('email', '');
    setFocus('email');
  };

  const from = location.state?.from;
  const destination = from ? `${from.pathname}${from.search || ''}` : '/';

  const onSubmit = async (values) => {
    setFormError(null);
    try {
      await login(values);
      toast.success('Welcome back!');
      navigate(destination, { replace: true });
    } catch (error) {
      const status = error?.response?.status;
      const fieldErrors = error?.response?.data?.errors;
      if (status === 400 && Array.isArray(fieldErrors)) {
        fieldErrors.forEach(({ field, msg }) => {
          if (field === 'email' || field === 'password')
            setError(field, { message: msg });
        });
      } else {
        setFormError(
          status === 401 ? 'Invalid email or password' : getErrorMessage(error)
        );
      }
    }
  };

  return (
    <AuthLayout
      title="Welcome back"
      subtitle={savedEmail ? `Continue as ${savedEmail}` : 'Log in to pick up where you left off.'}
      footer={
        <>
          New to PrepPilot?{' '}
          <Link to="/register" className="font-medium text-brand hover:underline">
            Create an account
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
          label="Email"
          type="email"
          autoComplete="username"
          error={errors.email?.message}
          {...register('email')}
        />
        <PasswordInput
          label="Password"
          autoComplete="current-password"
          error={errors.password?.message}
          {...register('password')}
        />
        <div className="flex items-center justify-between gap-3 text-sm">
          <label className="flex min-h-[44px] cursor-pointer items-center gap-2">
            <input type="checkbox" className="h-4 w-4 accent-[var(--primary)]" {...register('remember')} />
            Remember me on this device
          </label>
          {savedEmail && (
            <button type="button" onClick={switchAccount} className="text-brand hover:underline">
              Not you?
            </button>
          )}
        </div>
        <Button type="submit" loading={isSubmitting} className="w-full">
          Log in
        </Button>
      </form>
    </AuthLayout>
  );
}
