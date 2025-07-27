'use client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { EyeIcon, EyeOffIcon, LockIcon, MailIcon } from 'lucide-react';
import { useState } from 'react';
import clsx from 'clsx';
import { toast } from 'sonner';
import { useLoginMutation } from '@/redux/api/authApi';
import { useDispatch } from 'react-redux';
import { setToken } from '@/redux/slices/authSlice';
import { redirect } from 'next/navigation';

export default function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const [login, { isLoading }] = useLoginMutation();
  const dispatch = useDispatch();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const newErrors: typeof errors = {};
    if (!email.trim()) newErrors.email = 'Email is required';
    if (!password.trim()) newErrors.password = 'Password is required';

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      console.log('Form submitted:', { email, password });

      try {
        const result = await login({ email, password }).unwrap();
        dispatch(setToken(result.token));
        toast.success('Successfuly logged in.');
        // TODO: too fast - create chain
        // redirect('/');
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
      <h2 className="text-2xl font-semibold">Sign In</h2>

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
          <button type="button" onClick={togglePasswordVisibility}>
            {showPassword ? (
              <EyeOffIcon className="h-5 w-5 text-muted-foreground" />
            ) : (
              <EyeIcon className="h-5 w-5 text-muted-foreground" />
            )}
          </button>
        </div>
        {errors.password && (
          <p className="text-sm text-red-600 font-medium">{errors.password}</p>
        )}
      </div>

      <Button type="submit" className="w-1/2 cursor-pointer text-xl h-10">
        {isLoading ? 'Logging in...' : 'Log In'}
      </Button>
    </form>
  );
}
