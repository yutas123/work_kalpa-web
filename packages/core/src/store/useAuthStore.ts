'use client'

import {
  CognitoAuth,
  SocialSignInProvider,
} from '@kalpa-web/core/libs/Cognito/auth'
import { create } from 'zustand'

export interface Info {
  username: string
}

export interface Result {
  isSuccess: boolean
  name?: string
  message?: string
}

export interface Contact {
  contactTitle?: string
  contactName?: string
  contactMailaddress?: string
  contactBody?: string
  email?: string
}

interface AuthState {
  isLoading: boolean
  isLogin: boolean
  isUsernameExist: boolean
  contactInput: Contact
  info: Info
  profile: Schemas['UserForMe']
  initialize: () => void
  setInfo: (val: Info) => void
  resetInfo: () => void
  checkContactInput: (val: Contact) => void
  checkUsernameExist: (val: boolean) => void
  signUp: (params: {
    username: string
    password: string
    email?: string
  }) => Promise<Result>
  resendConfirmationCode: (params: { username: string }) => Promise<Result>
  confirmSignUp: (params: { username: string; code: string }) => Promise<Result>
  signIn: (params: {
    username: string
    password: string
    isRemenberDevice?: boolean
  }) => Promise<Result>
  signOut: () => Promise<Result>
  changePassword: (params: {
    oldPassword: string
    newPassword: string
  }) => Promise<Result>
  forgotPassword: (params: { username: string }) => Promise<Result>
  forgotPasswordConfirm: (params: {
    username: string
    code: string
    newPassword: string
  }) => Promise<Result>
  socialSignIn: (params: { provider: SocialSignInProvider }) => Promise<Result>
  updataMailaddress: (params: { username: string }) => Promise<Result>
  updataMailaddressSubmit: (params: { code: string }) => Promise<Result>
  updataMailaddressSubmitResend: () => Promise<Result>
  setProfile: (profile: Schemas['UserForMe']) => void
}

const initialProfile = {
  cognitoUserName: '',
  nickName: '',
  mailaddress: '',
  imageUrl: null,
}
export const useAuthStore = create<AuthState>((set, get) => ({
  isLoading: true,
  isLogin: false,
  isUsernameExist: false,
  contactInput: {},
  info: { username: '' },
  profile: initialProfile,
  initialize: () => {
    /**
     * 初期化処理
     */
    CognitoAuth.initialize()
    /**
     * 認証情報の取得
     */
    CognitoAuth.isLogin()
      .then((result) => set({ isLogin: result.isSuccess }))
      .catch(() => set({ isLogin: false }))
      .finally(() => set({ isLoading: false }))
  },

  /**
   * ステート[info]を更新する
   * @param val 更新する値
   */
  setInfo: (val) => set({ info: val }),
  /**
   * ステート[info]をリセットする
   */
  resetInfo: () => set({ info: { username: '' } }),
  /**
   * ステート[contactInput]を更新する
   * @param val 更新する値
   */
  checkContactInput: (val) => set({ contactInput: val }),
  /**
   * ステート[isUsernameExist]を更新する
   * @param val 更新する値
   */
  checkUsernameExist: (val) => set({ isUsernameExist: val }),
  /**
   * ステート[profile]を更新する
   * @param profile 更新する値
   */
  setProfile: (profile) => set({ profile }),

  /**
   * サインアップ
   */
  signUp: async ({ username, password, email }) => {
    set({ isLoading: true })
    const result = await CognitoAuth.signUp({ username, password, email })
    set({ isLoading: false })
    return result
  },

  /**
   * サインアップ確認コードの再送
   */
  confirmSignUp: async ({ username, code }) => {
    set({ isLoading: true })
    const result = await CognitoAuth.confirmSignUp({ username, code })
    set({ isLoading: false })
    return result
  },

  /**
   * サインアップ確認コードの再送
   */
  resendConfirmationCode: async ({ username }) => {
    set({ isLoading: true })
    const result = await CognitoAuth.resendConfirmationCode({ username })
    set({ isLoading: false })
    return result
  },
  /**
   * サインイン
   */
  signIn: async ({ username, password, isRemenberDevice }) => {
    set({ isLoading: true })
    const result = await CognitoAuth.signIn({ username, password })
    if (result.isSuccess) {
      set({ isLogin: true })
    }
    set({ isLoading: false })
    return result
  },
  /**
   * サインアウト
   */
  signOut: async () => {
    set({ isLoading: true })
    const result = await CognitoAuth.signOut()
    if (result.isSuccess) {
      set({ isLogin: false, profile: initialProfile })
    }
    set({ isLoading: false })
    return result
  },
  /**
   * パスワード変更
   */
  changePassword: async ({ oldPassword, newPassword }) => {
    set({ isLoading: true })
    const result = await CognitoAuth.changePassword({
      oldPassword,
      newPassword,
    })
    set({ isLoading: false })
    return result
  },
  /**
   * パスワードリセット
   */
  forgotPassword: async ({ username }) => {
    set({ isLoading: true })
    const result = await CognitoAuth.forgotPasswordParameters({ username })
    set({ isLoading: false })
    return result
  },
  /**
   * パスワードリセット確認
   */
  forgotPasswordConfirm: async ({ username, code, newPassword }) => {
    set({ isLoading: true })
    const result = await CognitoAuth.forgotPasswordSubmitParameters({
      username,
      code,
      newPassword,
    })
    set({ isLoading: false })
    return result
  },
  /**
   * ソーシャルログイン
   */
  socialSignIn: async ({ provider }) => {
    return await CognitoAuth.socialSignIn({ provider })
  },
  /**
   * ソーシャルログイン
   */
  updataMailaddress: async ({ username }) => {
    set({ isLoading: true })
    const result = await CognitoAuth.updataMailaddressParameters({ username })
    set({ isLoading: false })
    return result
  },
  /**
   * メールアドレス変更確認
   */
  updataMailaddressSubmit: async ({ code }) => {
    set({ isLoading: true })
    const result = await CognitoAuth.updataMailaddressSubmit({ code })
    set({ isLoading: false })
    return result
  },
  /**
   * メールアドレス変更確認コードの再送
   */
  updataMailaddressSubmitResend: async () => {
    set({ isLoading: true })
    const result = await CognitoAuth.updataMailaddressSubmitResend()
    set({ isLoading: false })
    return result
  },
}))
