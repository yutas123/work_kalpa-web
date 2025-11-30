/**
 * 画像URLをbase64文字列に変換する
 * @param url 画像URL
 * @returns Promise<string> base64形式の文字列
 */
const urlToBase64 = async (url: string): Promise<string> => {
  try {
    // 画像をフェッチ
    const response = await fetch(url)
    const blob = await response.blob()

    // blobをbase64に変換
    return new Promise((resolve, reject) => {
      const reader = new FileReader()
      reader.readAsDataURL(blob)
      reader.onload = () => resolve(reader.result as string)
      reader.onerror = (error) => reject(error)
    })
  } catch (error) {
    console.error('URLからbase64への変換に失敗しました', error)
    return ''
  }
}

export default urlToBase64
