import { zodResolver } from '@hookform/resolvers/zod'
import {
  feedInputSchema,
  type FeedInputSchemaType,
} from '@kalpa-web/core/consts/fields/web'
import { useApiClient } from '@kalpa-web/core/hooks/useApiClient'
import urlToBase64 from '@kalpa-web/core/utils/urlToBase64'
import Action from '@kalpa-web/ui/web/Feed/Dialog/Feed/Action'
import Content, {
  type MediaItem,
} from '@kalpa-web/ui/web/Feed/Dialog/Feed/Content'
import Title from '@kalpa-web/ui/web/Feed/Dialog/Feed/Title'
import { useSnackbar } from '@kalpa-web/ui/web/Provider/Snackbar'
import { Dialog } from '@mui/material'
import { useEffect, useMemo, useRef, useState } from 'react'
import { useForm } from 'react-hook-form'

export interface PostDialogProps {
  open: boolean
  onClose: () => void
  isEdit?: boolean
  currentMediaList?: MediaItem[]
  currentBody?: string
  feedId?: number | null
}

const PostDialog: React.FC<PostDialogProps> = ({
  open,
  onClose,
  currentMediaList = [],
  currentBody = '',
  isEdit = false,
  feedId,
}) => {
  const { $api } = useApiClient()
  const { openSnackbar } = useSnackbar()
  const {
    setValue,
    register,
    formState: { errors },
    handleSubmit,
    reset,
    trigger,
    watch,
  } = useForm<FeedInputSchemaType>({
    resolver: zodResolver(feedInputSchema),
    defaultValues: { message: currentBody, file: [] },
  })
  const currentMessage = watch('message')

  const [mediaList, setMediaList] = useState<MediaItem[]>(currentMediaList)
  const isChanged = useMemo(() => {
    const currentIds = currentMediaList.map((item) => item.id)
    const newIds = mediaList.map((item) => item.id)
    const isSameList =
      currentIds.length === newIds.length &&
      currentIds.every((id, i) => newIds[i] === id)
    const isTextChanged = currentBody !== currentMessage
    return !isSameList || isTextChanged
  }, [currentBody, currentMessage, currentMediaList, mediaList])

  const deleteImageIds = useMemo(() => {
    if (!isEdit) return []
    const currentIds = currentMediaList.map((item) => item.id)
    const newIds = mediaList.map((item) => item.id)
    const ids: number[] = currentIds.filter((id) => !newIds.includes(id))
    return ids
  }, [currentMediaList, mediaList, isEdit])

  const { mutateAsync: postFeed, isPending: isPostingFeed } = $api.useMutation(
    'post',
    '/api/service/v1/feeds'
  )
  const { mutateAsync: updateFeed, isPending: isUpdatingFeed } =
    $api.useMutation('put', '/api/service/v1/me/feeds/{feedId}')
  const isInitialized = useRef(false)

  /**
   * メディアファイルを処理する
   * 画像と動画を分類し、適切な形式に変換する
   */
  const processMediaFiles = async () => {
    // base64形式の新しい画像を抽出
    const base64Images: string[] = mediaList
      .filter((m) => m.type === 'image' && m.src.includes('base64'))
      .map((m) => m.src.match(/^data:image\/\w+;base64,(.+)$/)?.[1] ?? '')

    // 既存の画像URLを抽出し、base64に変換
    const existingImagesPromises = mediaList
      .filter((m) => m.type === 'image' && !m.src.includes('base64'))
      .map(async (m) => {
        try {
          // URLをbase64に変換
          const base64 = await urlToBase64(m.src)
          // プレフィックスを削除してbase64データのみを返す
          return base64.match(/^data:image\/\w+;base64,(.+)$/)?.[1] ?? ''
        } catch (error) {
          console.error('画像の変換に失敗しました', error)
          return ''
        }
      })

    // すべての変換を待機
    const existingImagesBase64 = await Promise.all(existingImagesPromises)
    // 空文字列を除外
    const filteredExistingImages = existingImagesBase64.filter(
      (base64) => base64 !== ''
    )

    // 動画ファイルを抽出
    const videos: string[] = mediaList
      .filter((m) => m.type === 'video' && m.src.includes('base64'))
      .map((m) => m.src.match(/^data:video\/\w+;base64,(.+)$/)?.[1] ?? '')

    // すべての画像を結合
    const allImages = [...base64Images, ...filteredExistingImages]

    return { allImages, videos }
  }

  /**
   * メディアの検証を行う
   * 少なくとも1つのメディアが必要
   */
  const validateMedia = (images: string[], videos: string[]) => {
    if (
      images.length === 0 &&
      videos.length === 0 &&
      deleteImageIds.length === 0
    ) {
      openSnackbar('投稿メディアを一つ以上選択してください。', 'error')
      return false
    }
    return true
  }

  /**
   * フォーム送信処理
   */
  const handleFormSubmit = async (data: FeedInputSchemaType) => {
    try {
      // メディアファイルを処理（非同期）
      const { allImages, videos } = await processMediaFiles()

      // メディアを検証
      if (!validateMedia(allImages, videos)) {
        return
      }

      // 後は変更なし
      if (isEdit) {
        if (feedId) {
          await updateFeed({
            params: {
              path: { feedId: String(feedId) },
            },
            body: {
              body: data.message,
              images: allImages,
              deleteImageIds: deleteImageIds,
            },
          })
        } else {
          console.error('編集モードにはfeedIdが必要です')
          openSnackbar('更新に失敗しました', 'error')
          return
        }

        openSnackbar('投稿を更新しました', 'success')
      } else {
        await postFeed({
          body: { body: data.message, images: allImages, videos },
        })
        openSnackbar('投稿しました', 'success')
      }
    } catch (e) {
      console.error('送信中にエラーが発生しました', e)
      openSnackbar(
        isEdit ? '更新に失敗しました' : '投稿に失敗しました',
        'error'
      )
    }

    resetForm()
    onClose()
  }

  /**
   * フォームをリセットする
   */
  const resetForm = () => {
    setMediaList([])
    reset()
  }

  /**
   * 現在のメディアリストを更新する（変更がある場合のみ）
   */
  const updateMediaListIfChanged = (newMediaList: MediaItem[]) => {
    setMediaList((currentList) => {
      // 同じリストかどうかチェック
      const isSameList =
        currentList.length === newMediaList.length &&
        currentList.every(
          (item, i) => newMediaList[i] && item.src === newMediaList[i].src
        )

      // 変更がなければ現在のリストを維持、あれば新しいリストで更新
      return isSameList ? currentList : [...newMediaList]
    })
  }

  /**
   * ダイアログの開閉状態に応じてフォームを初期化
   */
  useEffect(() => {
    if (open && !isInitialized.current) {
      if (isEdit && currentBody) {
        setValue('message', currentBody)
      }

      if (currentMediaList && currentMediaList.length > 0) {
        updateMediaListIfChanged(currentMediaList)
      }

      isInitialized.current = true
    }

    if (!open) {
      isInitialized.current = false
      if (!isEdit) {
        resetForm()
      }
    }
  }, [open, isEdit])

  return (
    <Dialog
      open={open}
      onClose={onClose}
      aria-labelledby="post-dialog-title"
      aria-hidden={!open}
      maxWidth="sm"
      fullWidth
      PaperProps={{
        sx: { maxWidth: { xs: 327, sm: 900 }, borderRadius: 2 },
      }}
    >
      <Title />
      <Content
        mediaList={mediaList}
        setMediaList={setMediaList}
        register={register}
        errors={errors}
        trigger={trigger}
        setFormValue={setValue}
      />
      <Action
        onSubmit={handleSubmit(handleFormSubmit)}
        onClose={onClose}
        isPostingFeed={isPostingFeed || isUpdatingFeed}
        isDisabled={!isChanged}
      />
    </Dialog>
  )
}

export default PostDialog
