'use client'
import useProfile from '@kalpa-web/core/hooks/service/useProfile'
import { useAuthStore } from '@kalpa-web/core/store/useAuthStore'
import React, { useEffect } from 'react'

const RootTemplate = ({ children }: { children: React.ReactNode }) => {
  const authStore = useAuthStore()
  const setProfile = useAuthStore((state) => state.setProfile)
  const { profile } = useProfile()
  /**
   * アプリケーション内の初期化処理
   */
  useEffect(() => {
    authStore.initialize()
  }, [])
  /**
   * アプリケーション内のプロフィールの取得
   */
  useEffect(() => {
    if (!profile || !profile.cognitoUserName) return
    setProfile(profile)
  }, [profile, setProfile])

  return <>{children}</>
}

export default RootTemplate
