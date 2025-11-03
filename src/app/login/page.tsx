
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  AuthError,
  GoogleAuthProvider,
  signInWithPopup,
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
import { Loader2, Mail, KeyRound } from 'lucide-react';
import { AppLogo } from '@/components/app-logo';

const loginSchema = z.object({
  email: z.string().email('Por favor, introduce un correo electrónico válido.'),
  password: z.string().min(6, 'La contraseña debe tener al menos 6 caracteres.'),
});

type LoginFormFields = z.infer<typeof loginSchema>;

function GoogleIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="24px" height="24px">
      <path fill="#FFC107" d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12s5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24s8.955,20,20,20s20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z" />
      <path fill="#FF3D00" d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z" />
      <path fill="#4CAF50" d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.202,0-9.619-3.317-11.283-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z" />
      <path fill="#1976D2" d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.574l6.19,5.238C42.022,35.244,44,30.036,44,24C44,22.659,43.862,21.35,43.611,20.083z" />
    </svg>
  );
}

export default function LoginPage() {
  const router = useRouter();
  const auth = useAuth();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState<'google' | 'email' | false>(false);
  const [isSignUp, setIsSignUp] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm<LoginFormFields>({
    resolver: zodResolver(loginSchema),
  });

  const handleGoogleSignIn = async () => {
    setIsLoading('google');
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
      toast({
        title: '¡Bienvenido!',
        description: 'Has iniciado sesión correctamente.',
      });
      router.push('/profile');
    } catch (error) {
      const authError = error as AuthError;
      toast({
        variant: 'destructive',
        title: 'Error de inicio de sesión',
        description: authError.message || 'No se pudo iniciar sesión con Google.',
      });
      setIsLoading(false);
    }
  };

  const handleEmailAuth: (data: LoginFormFields) => void = async (data) => {
    setIsLoading('email');
    const { email, password } = data;
    try {
      if (isSignUp) {
        await createUserWithEmailAndPassword(auth, email, password);
        toast({
          title: '¡Cuenta creada!',
          description: 'Tu cuenta ha sido creada exitosamente.',
        });
      } else {
        await signInWithEmailAndPassword(auth, email, password);
        toast({
          title: '¡Bienvenido de nuevo!',
          description: 'Has iniciado sesión correctamente.',
        });
      }
      router.push('/profile');
    } catch (error) {
      const authError = error as AuthError;
      let description = 'Ha ocurrido un error. Por favor, inténtalo de nuevo.';
      switch (authError.code) {
        case 'auth/email-already-in-use':
          description = 'Este correo electrónico ya está en uso. Intenta iniciar sesión.';
          break;
        case 'auth/wrong-password':
          description = 'La contraseña es incorrecta. Por favor, inténtalo de nuevo.';
          break;
        case 'auth/user-not-found':
          description = 'No se encontró ninguna cuenta con este correo. ¿Quieres registrarte?';
          break;
        case 'auth/invalid-credential':
            description = 'Las credenciales son inválidas. Revisa tu correo y contraseña.';
            break;
        default:
          description = authError.message;
      }
      toast({
        variant: 'destructive',
        title: isSignUp ? 'Error de registro' : 'Error de inicio de sesión',
        description: description,
      });
      setIsLoading(false);
    }
  };

  return (
    <div className="container mx-auto flex min-h-[calc(100vh-4rem)] items-center justify-center p-4">
      <Card className="w-full max-w-sm shadow-lg">
        <CardHeader className="text-center">
            <div className="flex justify-center items-center gap-2 mb-2">
                <AppLogo className="size-10" />
            </div>
          <CardTitle className="text-2xl">{isSignUp ? 'Crear una cuenta' : 'Iniciar Sesión'}</CardTitle>
          <CardDescription>
            {isSignUp ? 'Ingresa tus datos para empezar.' : 'Accede a tu cuenta de AsistAI.'}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <Button
              variant="outline"
              className="w-full h-11"
              onClick={handleGoogleSignIn}
              disabled={!!isLoading}
            >
              {isLoading === 'google' ? (
                <Loader2 className="mr-2 animate-spin" />
              ) : (
                <GoogleIcon />
              )}
              {isLoading === 'google' ? 'Redirigiendo...' : 'Continuar con Google'}
            </Button>
            
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-background px-2 text-muted-foreground">
                  O continúa con
                </span>
              </div>
            </div>

            <form onSubmit={handleSubmit(handleEmailAuth)} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Correo Electrónico</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input 
                    id="email" 
                    type="email" 
                    placeholder="tu@email.com" 
                    {...register('email')}
                    className="pl-9"
                  />
                </div>
                {errors.email && <p className="text-sm text-destructive">{errors.email.message}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Contraseña</Label>
                <div className="relative">
                  <KeyRound className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input 
                    id="password" 
                    type="password" 
                    placeholder="••••••••" 
                    {...register('password')}
                    className="pl-9"
                  />
                </div>
                {errors.password && <p className="text-sm text-destructive">{errors.password.message}</p>}
              </div>
              <Button type="submit" className="w-full h-11" disabled={!!isLoading}>
                {isLoading === 'email' && <Loader2 className="mr-2 animate-spin" />}
                {isSignUp ? 'Crear Cuenta' : 'Iniciar Sesión'}
              </Button>
            </form>
            
            <p className="px-8 text-center text-sm text-muted-foreground">
              <button
                onClick={() => setIsSignUp(!isSignUp)}
                className="underline underline-offset-4 hover:text-primary"
              >
                {isSignUp
                  ? '¿Ya tienes una cuenta? Inicia sesión'
                  : '¿No tienes una cuenta? Regístrate'}
              </button>
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
