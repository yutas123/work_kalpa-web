'use client'

import { useAuthStore } from '@kalpa-web/core/store/useAuthStore'
import Loading from '@kalpa-web/ui/Loading'
import { redirect } from 'next/navigation'
import React, { PropsWithChildren } from 'react'
/**
 * 認証用ルーティング
 * 配下のコンポーネントを認証領域とし、ログインしていない場合はログイン画面にリダイレクトさせる
 */
const PrivateRoute: React.FC<PropsWithChildren> = ({ children }) => {
  const isLogin = useAuthStore((state) => state.isLogin)
  const isLoading = useAuthStore((state) => state.isLoading)
  if (isLoading) return <Loading fullMode />
  return isLogin ? <>{children}</> : redirect('/login')
}

export default PrivateRoute
