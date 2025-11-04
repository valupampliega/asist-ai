
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  AuthError,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from 'firebase/auth';
import { useAuth } from '@/firebase';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Loader2, LogIn } from 'lucide-react';
import Link from 'next/link';
import { useTranslation } from '@/context/i18n-context';

const authSchema = z.object({
  email: z.string().email('Por favor, introduce un correo electrónico válido.'),
  password: z.string().min(6, 'La contraseña debe tener al menos 6 caracteres.'),
});

type AuthFormFields = z.infer<typeof authSchema>;

export default function LoginPage() {
  const router = useRouter();
  const auth = useAuth();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [isSignUp, setIsSignUp] = useState(false);
  const { t } = useTranslation();


  const { register, handleSubmit, formState: { errors } } = useForm<AuthFormFields>({
    resolver: zodResolver(authSchema),
  });

  const handleAuth: (data: AuthFormFields) => void = async (data) => {
    setIsLoading(true);
    const { email, password } = data;
    try {
      if (isSignUp) {
        await createUserWithEmailAndPassword(auth, email, password);
        toast({
          title: t('login.toast.signupSuccessTitle'),
          description: t('login.toast.signupSuccessDescription'),
        });
        setIsSignUp(false);
      } else {
        await signInWithEmailAndPassword(auth, email, password);
        router.push('/');
      }
    } catch (error) {
      const authError = error as AuthError;
      let description = t('login.toast.genericError');
      switch (authError.code) {
        case 'auth/email-already-in-use':
          description = t('login.toast.emailInUse');
          break;
        case 'auth/wrong-password':
          description = t('login.toast.wrongPassword');
          break;
        case 'auth/user-not-found':
          description = t('login.toast.userNotFound');
          break;
        case 'auth/invalid-credential':
            description = t('login.toast.invalidCredential');
            break;
        default:
          description = authError.message;
      }
      toast({
        variant: 'destructive',
        title: isSignUp ? t('login.toast.signupErrorTitle') : t('login.toast.loginErrorTitle'),
        description: description,
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="container mx-auto flex h-full items-center justify-center p-4">
      <Card className="w-full max-w-sm shadow-lg">
        <CardHeader>
          <CardTitle className="text-2xl">{isSignUp ? t('login.signupTitle') : t('login.title')}</CardTitle>
          <CardDescription>
            {isSignUp ? t('login.signupDescription') : t('login.description')}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(handleAuth)} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="email">{t('login.emailLabel')}</Label>
              <Input 
                id="email" 
                type="email" 
                placeholder={t('login.emailPlaceholder')} 
                {...register('email')}
                className="text-sm"
              />
              {errors.email && <p className="text-sm text-destructive">{t('login.emailInvalid')}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">{t('login.passwordLabel')}</Label>
              <Input 
                id="password" 
                type="password" 
                placeholder="" 
                {...register('password')}
                className="text-sm"
              />
              {errors.password && <p className="text-sm text-destructive">{t('login.passwordMinLength')}</p>}
            </div>
            <Button type="submit" className="w-full h-11 text-sm" disabled={isLoading}>
              {isLoading ? (
                <Loader2 className="mr-2 animate-spin" />
              ) : (
                isSignUp ? null : <LogIn className="mr-2" />
              )}
              {isSignUp ? t('login.submitSignup') : t('login.submitLogin')}
            </Button>
          </form>
          
          <div className="mt-6 text-center text-sm">
            <button
              onClick={() => setIsSignUp(!isSignUp)}
              className="text-primary underline underline-offset-4 hover:text-primary/80 focus:outline-none focus:ring-0"
            >
              {isSignUp
                ? t('login.toggleToLogin')
                : t('login.toggleToSignup')}
            </button>
            {!isSignUp && (
              <p className="mt-2">
                <Link href="#" className="text-muted-foreground underline underline-offset-4 hover:text-primary focus:outline-none focus:ring-0">
                  {t('login.forgotPassword')}
                </Link>
              </p>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
