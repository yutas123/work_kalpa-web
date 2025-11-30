const errrorMap: Record<string, string> = {
  '404': 'お探しのページが見つかりません。',
  '500': 'サーバーエラーが発生しました。',
  '403': 'アクセスが拒否されました。',
  '401': '認証が必要です。',
  '400': '不正なリクエストです。',
}

export const errorMap = errrorMap
export const errorStatus = Object.keys(errrorMap)
