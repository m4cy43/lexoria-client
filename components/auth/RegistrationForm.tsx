'use client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { EyeIcon, EyeOffIcon, LockIcon, MailIcon, UserIcon } from 'lucide-react';
import { useState } from 'react';
import clsx from 'clsx';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';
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
      console.log('Form submitted:', { name, email, password, passwordConfirm });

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
      className="bg-(--p2-gray-300) w-11/12 sm:w-[500px] space-y-4 p-5 border border-(--p2-gray-400) rounded-xl flex flex-col justify-between items-center shadow-xl"
    >
      <h2 className="text-2xl font-semibold">Sign Up</h2>

      <div className="w-full space-y-1">
        <div
          className={clsx(
            'bg-(--p2-gray-050) relative flex items-center rounded-md border pl-2',
            errors.name ? 'border-red-500' : 'focus-within:ring-1 focus-within:ring-ring'
          )}
        >
          <UserIcon className="h-5 w-5 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="border-0 focus-visible:ring-0 shadow-none"
          />
        </div>
        {errors.name && <p className="text-sm text-red-600 font-medium">{errors.name}</p>}
      </div>

      <div className="w-full space-y-1">
        <div
          className={clsx(
            'bg-(--p2-gray-050) relative flex items-center rounded-md border pl-2',
            errors.email ? 'border-red-500' : 'focus-within:ring-1 focus-within:ring-ring'
          )}
        >
          <MailIcon className="h-5 w-5 text-muted-foreground" />
          <Input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="border-0 focus-visible:ring-0 shadow-none"
          />
        </div>
        {errors.email && (
          <p className="text-sm text-red-600 font-medium">{errors.email}</p>
        )}
      </div>

      <div className="w-full space-y-1">
        <div
          className={clsx(
            'bg-(--p2-gray-050) relative flex items-center rounded-md border px-2',
            errors.password
              ? 'border-red-500'
              : 'focus-within:ring-1 focus-within:ring-ring'
          )}
        >
          <LockIcon className="h-5 w-5 text-muted-foreground" />
          <Input
            type={showPassword ? 'text' : 'password'}
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="border-0 focus-visible:ring-0 shadow-none"
          />
        </div>
        {errors.password && (
          <p className="text-sm text-red-600 font-medium">{errors.password}</p>
        )}
      </div>

      <div className="w-full space-y-1">
        <div
          className={clsx(
            'bg-(--p2-gray-050) relative flex items-center rounded-md border px-2',
            errors.passwordConfirm
              ? 'border-red-500'
              : 'focus-within:ring-1 focus-within:ring-ring'
          )}
        >
          <LockIcon className="h-5 w-5 text-muted-foreground" />
          <Input
            type={showPassword ? 'text' : 'password'}
            placeholder="Confirm Password"
            value={passwordConfirm}
            onChange={(e) => setpasswordConfirm(e.target.value)}
            className="border-0 focus-visible:ring-0 shadow-none"
          />
          <button type="button" onClick={togglePasswordVisibility}>
            {showPassword ? (
              <EyeOffIcon className="h-5 w-5 text-muted-foreground" />
            ) : (
              <EyeIcon className="h-5 w-5 text-muted-foreground" />
            )}
          </button>
        </div>
        {errors.passwordConfirm && (
          <p className="text-sm text-red-600 font-medium">{errors.passwordConfirm}</p>
        )}
      </div>

      <Button type="submit" className="w-1/2 cursor-pointer text-xl h-10">
        {isLoading ? 'Creating user...' : ' Register'}
      </Button>
    </form>
  );
}
