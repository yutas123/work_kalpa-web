const Auth = {
  // REQUIRED - Amazon Cognito Region
  region: process.env.NEXT_PUBLIC_REACT_APP_AUTH_REGION,

  // OPTIONAL - Amazon Cognito User Pool ID
  userPoolId: process.env.NEXT_PUBLIC_REACT_APP_AUTH_USER_POOL_ID,

  // OPTIONAL - Amazon Cognito Web Client ID (26-char alphanumeric string)
  userPoolWebClientId:
    process.env.NEXT_PUBLIC_REACT_APP_AUTH_USER_POOL_WEB_CLIENT_ID,

  // OPTIONAL - Configuration for cookie storage
  // Note: if the secure flag is set to true, then the cookie transmission requires a secure protocol
  cookieStorage: {
    // REQUIRED - Cookie domain (only required if cookieStorage is provided)
    domain: process.env.NEXT_PUBLIC_REACT_APP_AUTH_COOKIE_STORAGE_DOMAIN,
    // OPTIONAL - Cookie path
    path: '/',
    // OPTIONAL - Cookie expiration in days
    expires: 365,
    // OPTIONAL - See: https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Set-Cookie/SameSite
    sameSite: 'strict',
    // OPTIONAL - Cookie secure flag
    // Either true or false, indicating if the cookie transmission requires a secure protocol (https).
    secure: true,
  },

  // OPTIONAL - Manually set the authentication flow type. Default is 'USER_SRP_AUTH'
  authenticationFlowType: 'USER_SRP_AUTH',

  // ソーシャルログイン用設定
  oauth: {
    domain:
      process.env
        .NEXT_PUBLIC_REACT_APP_AUTH_SOCIAL_SIGN_IN_AUTHENTICATION_DOMAIN,
    redirectSignIn:
      process.env.NEXT_PUBLIC_REACT_APP_AUTH_SOCIAL_SIGN_IN_REDIRECT_DOMAIN,
    redirectSignOut:
      process.env.NEXT_PUBLIC_REACT_APP_AUTH_SOCIAL_SIGN_IN_REDIRECT_DOMAIN,
    scope: ['email', 'openid'],
    responseType: 'code',
  },
}

export default Auth
