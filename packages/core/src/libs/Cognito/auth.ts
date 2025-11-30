// AmplifyのAuth系メソッドのwrapperを定義
// 参考：https://docs.amplify.aws/lib/auth/getting-started/q/platform/js/

import { CognitoHostedUIIdentityProvider, CognitoUser } from '@aws-amplify/auth'
import AwsConfigAuth from '@kalpa-web/core/libs/Cognito/aws-exports'
import { Amplify, Auth, Hub } from 'aws-amplify'

export const SocialSignInProvider = {
  GOOGLE: CognitoHostedUIIdentityProvider.Google,
  AMAZON: CognitoHostedUIIdentityProvider.Amazon,
  APPLE: CognitoHostedUIIdentityProvider.Apple,
  FACEBOOK: CognitoHostedUIIdentityProvider.Facebook,
} as const
export type SocialSignInProvider =
  (typeof CognitoHostedUIIdentityProvider)[keyof typeof CognitoHostedUIIdentityProvider]

function initialize() {
  // Amplifyの初期設定
  Amplify.configure({ Auth: AwsConfigAuth })
}

export interface SignUpParameters {
  username: string
  password: string
  email?: string
  phoneNumber?: string
}

export interface ResendConfCodeParameters {
  username: string
}

export interface ConfirmSignUpParameters {
  username: string
  code: string
}

export interface SignInParameters {
  username: string
  password: string
  isRemenberDevice?: boolean
}

export interface ChangePasswordParameters {
  oldPassword: string
  newPassword: string
}

export interface ForgotPasswordParameters {
  username: string
}

export interface ForgotPasswordSubmitParameters {
  username: string
  code: string
  newPassword: string
}

export interface SocialSignInParameters {
  provider: SocialSignInProvider
}

export interface ListenToSocialSignInEventParameters {
  onSignin: () => void
  onSignout: () => void
}

export interface CognitoResult {
  isSuccess: boolean
  name?: string
  message?: string
}

export interface UpdataMailaddressParameters {
  username: string
}

export interface UpdataMailaddressSubmitParameters {
  code: string
}

/**
 * サインアップ
 */
async function signUp({
  username,
  password,
  email,
}: SignUpParameters): Promise<CognitoResult> {
  try {
    const { user, userConfirmed, userSub } = await Auth.signUp({
      username,
      password,
      attributes: { email },
      // ,
      // autoSignIn: {
      //   // optional - enables auto sign in after user is confirmed
      //   enabled: true
      // }
    })
    console.log(user, userConfirmed, userSub)
    return { isSuccess: true }
  } catch (error) {
    if (error instanceof Error) {
      let message = ''
      switch (error.name) {
        // ユーザープール内に既に同じ username が存在する場合に起こる。
        case 'UsernameExistsException':
          message = 'このメールアドレスはすでに使用されています'
          break
        // ユーザープールのポリシーで設定したパスワードの強度を満たさない場合に起こる。
        case 'InvalidPasswordException':
          message = '不正なパスワードです'
          break
      }
      return {
        isSuccess: false,
        name: error.name,
        message: message || error.message,
      }
    }
    throw error
  }
}

/**
 * 確認コードの再送信
 */
async function resendConfirmationCode({
  username,
}: ResendConfCodeParameters): Promise<CognitoResult> {
  try {
    await Auth.resendSignUp(username)
    return { isSuccess: true }
  } catch (error) {
    if (error instanceof Error) {
      // FIXME: エラーハンドリング
      return { isSuccess: false, name: error.name, message: error.message }
    }
    throw error
  }
}

/**
 * 確認コードの入力
 */
async function confirmSignUp({
  username,
  code,
}: ConfirmSignUpParameters): Promise<CognitoResult> {
  try {
    await Auth.confirmSignUp(username, code, {
      forceAliasCreation: false,
    })
    return { isSuccess: true }
  } catch (error) {
    if (error instanceof Error) {
      let message = ''
      switch (error.name) {
        // 無効なコードが入力された場合に起こる。
        case 'CodeMismatchException':
        // コードを間違え続けた場合に起こる。
        case 'LimitExceededException':
        // コードが期限切れ（24時間をオーバー）した場合に起こる。
        // 注) username が存在しない・無効化されている場合にも起こる。
        case 'ExpiredCodeException':
        // 既にステータスが CONFIRMED になっている場合に起こる。
        case 'NotAuthorizedException':
        // 検証コードの送信に失敗した場合に起こる。
        // ユーザープール内に既に同じ username が存在する場合に起こる。
        case 'CodeDeliveryFailureException':
          message = '無効な確認コードです'
          break
      }
      return {
        isSuccess: false,
        name: error.name,
        message: message || error.message,
      }
    }
    throw error
  }
}

/**
 * パスワード変更
 */
async function changePassword({
  oldPassword,
  newPassword,
}: ChangePasswordParameters): Promise<CognitoResult> {
  try {
    const user = await Auth.currentAuthenticatedUser()
    await Auth.changePassword(user, oldPassword, newPassword)
    return { isSuccess: true }
  } catch (error) {
    if (error instanceof Error) {
      // FIXME: エラーハンドリング
      return { isSuccess: false, name: error.name, message: error.message }
    }
    throw error
  }
}

/**
 * パスワード忘れ(確認コードの送信)
 */
async function forgotPasswordParameters({
  username,
}: ForgotPasswordParameters): Promise<CognitoResult> {
  try {
    await Auth.forgotPassword(username)
    return { isSuccess: true }
  } catch (error) {
    if (error instanceof Error) {
      // FIXME: エラーハンドリング
      return { isSuccess: false, name: error.name, message: error.message }
    }
    throw error
  }
}

/**
 * パスワード忘れ(新パスワード・確認コードの入力)
 */
async function forgotPasswordSubmitParameters({
  username,
  code,
  newPassword,
}: ForgotPasswordSubmitParameters): Promise<CognitoResult> {
  try {
    await Auth.forgotPasswordSubmit(username, code, newPassword)
    return { isSuccess: true }
  } catch (error) {
    if (error instanceof Error) {
      // FIXME: エラーハンドリング
      return { isSuccess: false, name: error.name, message: error.message }
    }
    throw error
  }
}

/**
 * サインイン
 */
async function signIn({
  username,
  password,
  isRemenberDevice,
}: SignInParameters): Promise<CognitoResult> {
  try {
    await Auth.signIn(username, password)
    // 端末を覚える
    if (isRemenberDevice) {
      await Auth.rememberDevice()
    }
    return { isSuccess: true }
  } catch (error) {
    if (error instanceof Error) {
      let message = ''
      switch (error.name) {
        // ユーザのステータスが UNCONFIRMED の場合に起こる。
        case 'UserNotConfirmedException':
        // Cognito コンソールでパスワードをリセット（ユーザープールにユーザをインポートする場合も含む）した場合に起こる。
        case 'PasswordResetRequiredException':
        // 誤ったパスワードを入力した場合に起こる。
        case 'NotAuthorizedException':
        // PASSWORD_VERIFIER は通るものの username が Cognito ユーザープールに存在しない場合に起こる。
        case 'UserNotFoundException':
        // 入力された username や password が Cognito 側で正しくパースできないとき（バリデーションエラー）に起こる。
        case 'InvalidParameterException':
          message = 'パスワード又はメールアドレスが一致しません'
          break
      }
      return {
        isSuccess: false,
        name: error.name,
        message: message || error.message,
      }
    }
    throw error
  }
}

/**
 * サインアウト
 */
async function signOut(): Promise<CognitoResult> {
  try {
    await Auth.signOut()
    return { isSuccess: true }
  } catch (error) {
    if (error instanceof Error) {
      // FIXME: エラーハンドリングs
      return { isSuccess: false, name: error.name, message: error.message }
    }
    throw error
  }
}

/**
 * ログイン状態の確認
 */
async function isLogin(): Promise<CognitoResult> {
  try {
    await Auth.currentAuthenticatedUser()
    return { isSuccess: true }
  } catch (error) {
    if (error instanceof Error) {
      // FIXME: エラーハンドリング
      return { isSuccess: false, name: error.name, message: error.message }
    }
    throw error
  }
}

/**
 * ソーシャルログイン
 */
async function socialSignIn({
  provider,
}: SocialSignInParameters): Promise<CognitoResult> {
  try {
    await Auth.federatedSignIn({ provider })
    return { isSuccess: true }
  } catch (error) {
    if (error instanceof Error) {
      // FIXME: エラーハンドリング
      return { isSuccess: false, name: error.name, message: error.message }
    }
    throw error
  }
}

/**
 * ソーシャルログインのイベントを監視
 */
function listenToSocialSignInEvent({
  onSignin,
  onSignout,
}: ListenToSocialSignInEventParameters) {
  return Hub.listen('auth', ({ payload }) => {
    const { event, data } = payload
    switch (event) {
      case 'signIn':
        console.log('social sign in', data)
        onSignin()
        break
      case 'signOut':
        console.log('social sign out', data)
        onSignout()
        break
    }
  })
}

async function getAuthorizationToken(): Promise<string | undefined> {
  const result = await isLogin()
  if (!result.isSuccess) {
    return
  }
  const user = await Auth.currentAuthenticatedUser()
  if (user instanceof CognitoUser) {
    const session = user.getSignInUserSession()
    const token = session?.getAccessToken()
    const jwtToken = token?.getJwtToken()
    return jwtToken
  }
}

// /**
//  * 自動ログイン設定時のイベントを監視
//  * TODO: 使用するか確認
//  */
// function listenToAutoSignInEvent() {
//   Hub.listen("auth", ({ payload }) => {
//     const { event } = payload
//     if (event === "autoSignIn") {
//       const user = payload.data
//       // assign user
//     } else if (event === "autoSignIn_failure") {
//       // redirect to sign in page
//     }
//   })
// }

/**
 * メールアドレス更新(確認コードの送信)
 */
async function updataMailaddressParameters({
  username,
}: UpdataMailaddressParameters): Promise<CognitoResult> {
  try {
    const user = await Auth.currentAuthenticatedUser()
    await Auth.updateUserAttributes(user, { email: username })
    return { isSuccess: true }
  } catch (error) {
    if (error instanceof Error) {
      // FIXME: エラーハンドリング
      return { isSuccess: false, name: error.name, message: error.message }
    }
    throw error
  }
}

/**
 * メールアドレス更新(確認コードの入力)
 */
async function updataMailaddressSubmit({
  code,
}: UpdataMailaddressSubmitParameters): Promise<CognitoResult> {
  try {
    await Auth.verifyCurrentUserAttributeSubmit('email', code)
    return { isSuccess: true }
  } catch (error) {
    if (error instanceof Error) {
      // FIXME: エラーハンドリング
      return { isSuccess: false, name: error.name, message: error.message }
    }
    throw error
  }
}

/**
 * メールアドレス更新(認証コードの再送信)
 */
async function updataMailaddressSubmitResend(): Promise<CognitoResult> {
  try {
    await Auth.verifyCurrentUserAttribute('email')
    return { isSuccess: true }
  } catch (error) {
    if (error instanceof Error) {
      // FIXME: エラーハンドリング
      return { isSuccess: false, name: error.name, message: error.message }
    }
    throw error
  }
}

export const CognitoAuth = {
  initialize,
  signUp,
  resendConfirmationCode,
  confirmSignUp,
  changePassword,
  forgotPasswordParameters,
  forgotPasswordSubmitParameters,
  signIn,
  signOut,
  socialSignIn,
  listenToSocialSignInEvent,
  isLogin,
  getAuthorizationToken,
  updataMailaddressParameters,
  updataMailaddressSubmit,
  updataMailaddressSubmitResend,
}
