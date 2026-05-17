'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { signIn } from 'next-auth/react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import { loginSchema } from '@/lib/validation';
import type { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export function LoginForm() {
  const router = useRouter();
  const form = useForm<z.infer<typeof loginSchema>>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
  });

  const onSubmit = form.handleSubmit(async (values) => {
    try {
      const result = await signIn('credentials', {
        email: values.email,
        password: values.password,
        redirect: false,
        callbackUrl: '/dashboard',
      });

      if (result?.error) {
        toast.error('Invalid credentials');
        return;
      }

      toast.success('Welcome back');
      router.push('/dashboard' as never);
      router.refresh();
    } catch {
      toast.error('Unable to sign in right now');
      return;
    }
  });

  return (
    <Card className="w-full max-w-md border-brand-border/80 shadow-soft">
      <CardHeader>
        <CardTitle>Sign in</CardTitle>
        <CardDescription>Access your embedded systems dashboard, billing, and API controls.</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={onSubmit} className="space-y-5">
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" {...form.register('email')} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input id="password" type="password" {...form.register('password')} />
          </div>
          <div className="flex items-center justify-between text-sm">
            <Link href="/forgot-password" className="text-brand-blue hover:underline">Forgot password?</Link>
            <Link href="/signup" className="text-slate-500 hover:text-brand-blue">Create account</Link>
          </div>
          <Button type="submit" variant="hero" className="w-full" disabled={form.formState.isSubmitting}>
            {form.formState.isSubmitting ? 'Signing in...' : 'Sign in'}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}