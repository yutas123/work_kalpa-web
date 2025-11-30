import dayjs from 'dayjs'
import { z } from 'zod'

export const fields = {
  username: {
    label: 'ユーザーID',
    validate: z
      .string()
      .min(1, { message: 'ユーザーIDを入力してください' })
      .email({ message: '正しいメールアドレス形式ではありません' }),
  },
  email: {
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
      .min(8, { message: 'パスワードは8文字以上で入力してください' })
      .max(24, { message: 'パスワードは24文字以内で入力してください' })
      .regex(
        /(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$*.\[\]{}\(\)?\-"!@#%&\/\\,><':;|_~`]).{6,24}/,
        {
          message:
            'パスワードには、少なくとも1つ以上の数字、特殊文字、大文字、小文字を含む必要があります',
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
  editpassword: {
    label: '新しいパスワード',
    validate: z
      .string()
      .min(8, { message: 'パスワードは8文字以上で入力してください' })
      .max(24, { message: 'パスワードは24文字以内で入力してください' })
      .regex(
        /(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$*.\[\]{}\(\)?\-"!@#%&\/\\,><':;|_~`]).{6,24}/,
        {
          message:
            'パスワードには、少なくとも1つ以上の数字、特殊文字、大文字、小文字を含む必要があります',
        }
      )
      .or(z.literal('')),
  },
  name: {
    label: '名前',
    validate: z
      .string()
      .min(1, { message: '名前を入力してください' })
      .max(255, { message: '名前は255文字以内で入力してください' }),
  },
  informationTitle: {
    label: 'タイトル',
    validate: z
      .string()
      .min(1, { message: 'タイトルを入力してください' })
      .max(40, { message: 'タイトルは40文字以内で入力してください' }),
  },
  informationStart: {
    label: '配信日時',
    validate: z.string().min(1, { message: '配信日時を設定してください' }),
  },
  informationStartDate: {
    validate: z.custom<dayjs.Dayjs | undefined>(),
  },
  informationEnd: {
    label: '終了日時',
    validate: z.string().min(1, { message: '終了日時を設定してください' }),
  },
  informationEndDate: {
    validate: z.custom<dayjs.Dayjs | undefined>(),
  },
  informationBody: {
    label: '本文',
    validate: z
      .string()
      .min(1, { message: '本文を入力してください' })
      .max(200, { message: '本文は200文字以内で入力してください' }),
  },
  informationPublishStatus: {
    label: 'ステータス',
    validate: z.number().min(1, { message: 'ステータスを選択してください' }),
  },
} as const
