/**
 * LoginPage Container - Orchestrates authentication flow
 * 
 * Connects to auth service and handles login logic.
 * Passes all data down to presentational LoginPageView.
 */

import { useState } from 'react'
import { toast } from 'sonner'
import { useAuthStore } from './auth.store'
import { AuthService } from './auth.service'
import { LoginPageView } from './components/LoginPageView'
import type { AxiosError } from 'axios'

export function LoginPage() {
  const [isLoading, setIsLoading] = useState(false)
  const setTokens = useAuthStore((s) => s.setTokens)

  const handleSubmit = async (email: string, password: string) => {
    setIsLoading(true)
    
    try {
      const { accessToken, refreshToken, user } = await AuthService.login(email, password)
      setTokens(accessToken, refreshToken, user)
      
      toast.success('Login realizado com sucesso!', {
        description: `Bem-vindo, ${user.name}!`,
      })
      
      // Small delay to show success before redirect
      await new Promise(resolve => setTimeout(resolve, 500))
    } catch (error) {
      const axiosError = error as AxiosError<{ message?: string }>
      const message = axiosError.response?.data?.message ?? 'Erro ao fazer login'
      
      toast.error('Falha no login', {
        description: message,
      })
      setIsLoading(false)
    }
  }

  return <LoginPageView onSubmit={handleSubmit} isLoading={isLoading} />
}
