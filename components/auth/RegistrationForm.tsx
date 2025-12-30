'use client';

import clsx from 'clsx';
import {
  EyeIcon,
  EyeOffIcon,
  LockIcon,
  MailIcon,
  UserIcon,
} from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { toast } from 'sonner';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useRegisterMutation } from '@/lib/api/authApi';

export default function RegistrationForm() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [passwordConfirm, setpasswordConfirm] = useState('');
  const [errors, setErrors] = useState<{
    name?: string;
    email?: string;
    password?: string;
    passwordConfirm?: string;
  }>({});

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const [register, { isLoading }] = useRegisterMutation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const newErrors: typeof errors = {};
    if (!name.trim()) newErrors.name = 'Full name is required';
    if (!email.trim()) newErrors.email = 'Email is required';
    if (!password.trim()) newErrors.password = 'Password is required';
    if (!passwordConfirm.trim()) {
      newErrors.passwordConfirm = 'Please confirm your password';
    } else if (password !== passwordConfirm) {
      newErrors.passwordConfirm = 'Passwords do not match';
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      console.log('Form submitted:', {
        name,
        email,
        password,
        passwordConfirm,
      });

      try {
        await register({
          name,
          email,
          password,
          passwordConfirm,
        }).unwrap();
        toast.success('Successfuly registered.');
        router.push('/sign-in');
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
      <h2 className="text-2xl font-semibold">Sign Up</h2>

      <div className="w-full space-y-1">
        <div
          className={clsx(
            'relative flex items-center rounded-md border bg-(--p2-gray-050) pl-2',
            errors.name
              ? 'border-red-500'
              : 'focus-within:ring-ring focus-within:ring-1',
          )}
        >
          <UserIcon className="text-muted-foreground h-5 w-5" />
          <Input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="border-0 shadow-none focus-visible:ring-0"
          />
        </div>
        {errors.name && (
          <p className="text-sm font-medium text-red-600">{errors.name}</p>
        )}
      </div>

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
        </div>
        {errors.password && (
          <p className="text-sm font-medium text-red-600">{errors.password}</p>
        )}
      </div>

      <div className="w-full space-y-1">
        <div
          className={clsx(
            'relative flex items-center rounded-md border bg-(--p2-gray-050) px-2',
            errors.passwordConfirm
              ? 'border-red-500'
              : 'focus-within:ring-ring focus-within:ring-1',
          )}
        >
          <LockIcon className="text-muted-foreground h-5 w-5" />
          <Input
            type={showPassword ? 'text' : 'password'}
            placeholder="Confirm Password"
            value={passwordConfirm}
            onChange={(e) => setpasswordConfirm(e.target.value)}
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
        {errors.passwordConfirm && (
          <p className="text-sm font-medium text-red-600">
            {errors.passwordConfirm}
          </p>
        )}
      </div>

      <Button type="submit" className="h-10 w-1/2 cursor-pointer text-xl">
        {isLoading ? 'Creating user...' : ' Register'}
      </Button>
    </form>
  );
}
