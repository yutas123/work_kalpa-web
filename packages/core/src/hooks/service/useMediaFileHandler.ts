import { type FeedInputSchemaType } from '@kalpa-web/core/consts/fields/web'
import fileToBase64 from '@kalpa-web/core/utils/fileToBase64'
import type { UseFormSetValue, UseFormTrigger } from 'react-hook-form'

export type MediaItemTypes = 'image' | 'video' | string | ''

export interface MediaItem {
  id: number
  type: MediaItemTypes
  src: string
  name?: string
  file?: File | null
  duration?: string
}

interface MediaFileHandlerOptions {
  maxImages?: number
  maxVideos?: number
  openSnackbar: (
    message: string,
    severity: 'success' | 'error' | 'info' | 'warning'
  ) => void
}

/**
 * メディアファイル（画像・動画）処理用ユーティリティ関数
 */
export const useMediaFileHandler = (
  mediaList: MediaItem[],
  setMediaList: React.Dispatch<React.SetStateAction<MediaItem[]>>,
  setFormValue: UseFormSetValue<FeedInputSchemaType>,
  trigger: UseFormTrigger<FeedInputSchemaType>,
  options: MediaFileHandlerOptions
) => {
  const { maxImages = 3, maxVideos = 1, openSnackbar } = options

  const isVideo = (file: MediaItem | File): boolean => {
    return file instanceof File
      ? file.type.startsWith('video/')
      : file.type === 'video'
  }

  const isImage = (file: MediaItem | File): boolean => {
    return file instanceof File
      ? file.type.startsWith('image/')
      : file.type === 'image'
  }

  /**
   * ファイル選択イベントを処理する関数
   */
  const handleMediaFileChange = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    if (!e.target.files) return
    const files = e.target.files
    const allFiles = [...mediaList, ...Array.from(files)]

    // 画像ファイルの数をチェック
    const imgFiles = allFiles.filter((file) => isImage(file))
    if (imgFiles.length > maxImages) {
      openSnackbar(`投稿できる画像は${maxImages}つまでです。`, 'error')
      return
    }

    // 動画ファイルの数をチェック
    const videoFiles = allFiles.filter((file) => isVideo(file))
    if (videoFiles.length > maxVideos) {
      openSnackbar(`動画は${maxVideos}本まで投稿できます`, 'error')
      return
    }

    const newFiles = Array.from(files)
    console.log('newFiles', newFiles)

    // React Hook Formの値を更新
    setFormValue('file', newFiles, { shouldValidate: true })

    // バリデーションを実行
    const isValid = await trigger('file')

    // エラーがある場合は処理を中断
    if (!isValid) return

    // 新しいメディアリストを作成
    const newMediaList = await Promise.all(
      newFiles.map(async (file, index) => ({
        id: Date.now() + index,
        type: isVideo(file) ? 'video' : 'image',
        src: await fileToBase64(file),
        name: file.name,
        file: file,
        duration: file.type.includes('video') ? '00:00' : undefined,
      }))
    )

    // 状態を更新
    setMediaList((prev) => [...prev, ...newMediaList])
  }

  /**
   * メディアを削除する関数
   */
  const handleRemoveMedia = (index: number) => {
    setMediaList((prev) => prev.toSpliced(index, 1))
  }

  return {
    handleMediaFileChange,
    handleRemoveMedia,
    isVideo,
    isImage,
  }
}
