'use client';

import clsx from 'clsx';
import { EyeIcon, EyeOffIcon, LockIcon, MailIcon } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { toast } from 'sonner';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useLoginMutation } from '@/lib/api/authApi';

export default function LoginForm() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<{ email?: string; password?: string }>(
    {},
  );

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const [login, { isLoading }] = useLoginMutation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const newErrors: typeof errors = {};
    if (!email.trim()) newErrors.email = 'Email is required';
    if (!password.trim()) newErrors.password = 'Password is required';

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      try {
        await login({ email, password }).unwrap();
        toast.success('Successfuly logged in.');
        // router.push('/');
      } catch (err) {
        // err: any
        toast.error('Invalid email or password');
      }
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex w-11/12 flex-col items-center justify-between space-y-4 rounded-xl border border-(--p2-gray-400) bg-(--p2-gray-300) p-5 shadow-xl sm:w-[500px]"
    >
      <h2 className="text-2xl font-semibold">Sign In</h2>

      <div className="w-full space-y-1">
        <div
          className={clsx(
            'relative flex items-center rounded-md border bg-(--p2-gray-050) pl-2',
            errors.email
              ? 'border-red-500'
              : 'focus-within:ring-ring focus-within:ring-1',
          )}
        >
          <MailIcon className="text-muted-foreground h-5 w-5" />
          <Input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="border-0 shadow-none focus-visible:ring-0"
          />
        </div>
        {errors.email && (
          <p className="text-sm font-medium text-red-600">{errors.email}</p>
        )}
      </div>

      <div className="w-full space-y-1">
        <div
          className={clsx(
            'relative flex items-center rounded-md border bg-(--p2-gray-050) px-2',
            errors.password
              ? 'border-red-500'
              : 'focus-within:ring-ring focus-within:ring-1',
          )}
        >
          <LockIcon className="text-muted-foreground h-5 w-5" />
          <Input
            type={showPassword ? 'text' : 'password'}
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="border-0 shadow-none focus-visible:ring-0"
          />
          <button type="button" onClick={togglePasswordVisibility}>
            {showPassword ? (
              <EyeOffIcon className="text-muted-foreground h-5 w-5" />
            ) : (
              <EyeIcon className="text-muted-foreground h-5 w-5" />
            )}
          </button>
        </div>
        {errors.password && (
          <p className="text-sm font-medium text-red-600">{errors.password}</p>
        )}
      </div>

      <Button type="submit" className="h-10 w-1/2 cursor-pointer text-xl">
        {isLoading ? 'Logging in...' : 'Log In'}
      </Button>
    </form>
  );
}
