import { z } from 'zod'

export type FileImageType =
  | 'image/png'
  | 'image/jpeg'
  | 'image/webp'
  | 'image/gif'
export type FileVideoType = 'video/mp4'
export type FileType = FileImageType | FileVideoType
const ACCEPT_IMAGE_MIME_TYPES: FileType[] = [
  'image/png',
  'image/jpeg',
  'image/gif',
]
const ACCEPT_VIDEO_MIME_TYPES: FileVideoType[] = ['video/mp4']
const ACCEPT_MIME_TYPES: FileType[] = [
  ...ACCEPT_IMAGE_MIME_TYPES,
  ...ACCEPT_VIDEO_MIME_TYPES,
]
const MAX_IMG_MB = 3
const MAX_VIDEO_MB = 30
const MAX_SIZE = 1024 * 1024 * MAX_IMG_MB
const MAX_SIZE_VIDEO = 1024 * 1024 * MAX_VIDEO_MB

export const fields = {
  username: {
    label: 'メールアドレス',
    validate: z
      .string()
      .min(1, { message: 'メールアドレスを入力してください' })
      .email({ message: '正しいメールアドレス形式ではありません' }),
  },
  password: {
    label: 'パスワード',
    validate: z.string().min(1, { message: 'パスワードを入力してください' }),
  },
  newpassword: {
    label: '新しいパスワード',
    validate: z
      .string()
      .min(1, { message: 'パスワードを入力してください' })
      .min(8, { message: '8文字以上で入力してください' })
      .regex(
        /(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$*.\[\]{}\(\)?\-"!@#%&\/\\,><':;|_~`]).{8,}/,
        {
          message:
            '入力規則に従って入力してください (パスワードには、少なくとも1つ以上の数字、特殊文字、大文字、小文字を含む必要があります)',
        }
      ),
  },
  newpasswordConfirm: {
    label: '新しいパスワードを再入力',
    validate: z
      .string()
      .min(1, { message: '確認用のパスワードを入力してください' }),
    message: {
      doesNotMatchError: 'パスワードが一致しません',
    },
  },
  code: {
    label: '確認コード',
    validate: z.string().min(1, { message: '確認コードを入力してください' }),
  },
  nickName: {
    label: 'ニックネーム',
    validate: z
      .string()
      .min(1, { message: 'ニックネームを入力してください' })
      .max(50, { message: 'ニックネームは50文字以内で入力してください' }),
  },
  feedMessage: {
    label: '投稿メッセージ',
    placeholder: '入力してください',
    validate: z
      .string()
      .min(1, { message: '投稿メッセージを入力してください' })
      .max(140, { message: '投稿メッセージは140文字以内で入力してください' }),
    // .regex( /[^\x00-\x7F\x20-\x7Ea-zA-Z0-9\uD800-\uDBFF\uDC00-\uDFFF!-/:-@[-`{-~]/, { message: "利用できるのは全角/半角/英数字/絵文字/特殊文字だけです。" })
  },
  feedFile: {
    label: 'ファイル',
    type: ACCEPT_MIME_TYPES,
    validate: z
      .custom<FileList>()
      .transform((files) =>
        files instanceof FileList ? Array.from(files) : (files ?? [])
      )
      .refine(
        (files) =>
          files.every((file) =>
            ACCEPT_MIME_TYPES.includes(file.type as FileType)
          ),
        {
          message: 'ファイル形式はmp4、png、jpg、gifで登録してください。',
        }
      )
      .refine(
        (files) =>
          files
            .filter((file) =>
              ACCEPT_IMAGE_MIME_TYPES.includes(file.type as FileImageType)
            )
            .every((file) => file.size <= MAX_SIZE),
        {
          message: `ファイル容量は${MAX_IMG_MB}MB以下で登録してください。`,
        }
      )
      .refine(
        (files) =>
          files
            .filter((file) =>
              ACCEPT_VIDEO_MIME_TYPES.includes(file.type as FileVideoType)
            )
            .every((file) => file.size <= MAX_SIZE_VIDEO),
        {
          message: `ファイル容量は${MAX_VIDEO_MB}MB以下で登録してください。`,
        }
      ),
  },
  contactTitle: {
    label: '件名',
    validate: z
      .string()
      .min(1, { message: '件名を入力してください' })
      .max(255, { message: '件名は255文字以内で入力してください' }),
  },
  contactName: {
    label: 'お名前',
    validate: z
      .string()
      .min(1, { message: 'お名前を入力してください' })
      .max(255, { message: 'お名前は255文字以内で入力してください' }),
  },
  contactMailaddress: {
    label: 'メールアドレス',
    validate: z
      .string()
      .min(1, { message: 'メールアドレスを入力してください' })
      .email({ message: '正しいメールアドレス形式ではありません' }),
  },
  contactBody: {
    label: 'お問い合せ内容',
    validate: z
      .string()
      .min(1, { message: 'お問い合せ内容を入力してください' }),
  },
} as const

export const feedInputSchema = z.object({
  message: fields.feedMessage.validate,
  file: fields.feedFile.validate,
})

export type FeedInputSchemaType = z.infer<typeof feedInputSchema>
