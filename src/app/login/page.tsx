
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
          title: '¡Cuenta creada!',
          description: 'Tu cuenta ha sido creada exitosamente. Ya puedes iniciar sesión.',
        });
        setIsSignUp(false); // Switch to login view after successful sign up
      } else {
        await signInWithEmailAndPassword(auth, email, password);
        toast({
          title: '¡Bienvenido de nuevo!',
          description: 'Has iniciado sesión correctamente.',
        });
        router.push('/profile');
      }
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
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="container mx-auto flex items-center justify-center p-4">
      <Card className="w-full max-w-sm shadow-lg">
        <CardHeader>
          <CardTitle className="text-2xl">{isSignUp ? 'Crear una cuenta' : 'Iniciar Sesión'}</CardTitle>
          <CardDescription>
            {isSignUp ? 'Ingresa tus datos para empezar.' : 'Ingresa a tu cuenta para guardar tu progreso.'}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(handleAuth)} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="email">Correo Electrónico</Label>
              <Input 
                id="email" 
                type="email" 
                placeholder="tu@correo.com" 
                {...register('email')}
                className="text-sm"
              />
              {errors.email && <p className="text-sm text-destructive">{errors.email.message}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Contraseña</Label>
              <Input 
                id="password" 
                type="password" 
                placeholder="" 
                {...register('password')}
                className="text-sm"
              />
              {errors.password && <p className="text-sm text-destructive">{errors.password.message}</p>}
            </div>
            <Button type="submit" className="w-full h-11 text-sm" disabled={isLoading}>
              {isLoading ? (
                <Loader2 className="mr-2 animate-spin" />
              ) : (
                isSignUp ? null : <LogIn className="mr-2" />
              )}
              {isSignUp ? 'Crear Cuenta' : 'Iniciar Sesión'}
            </Button>
          </form>
          
          <div className="mt-6 text-center text-sm">
            <button
              onClick={() => setIsSignUp(!isSignUp)}
              className="text-primary underline underline-offset-4 hover:text-primary/80"
            >
              {isSignUp
                ? '¿Ya tienes una cuenta? Inicia sesión'
                : '¿No tienes una cuenta? Regístrate'}
            </button>
            {!isSignUp && (
              <p className="mt-2">
                <Link href="#" className="text-muted-foreground underline underline-offset-4 hover:text-primary">
                  ¿Olvidaste tu contraseña?
                </Link>
              </p>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
