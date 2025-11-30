'use client'

import { useApiClient } from '@kalpa-web/core/hooks/useApiClient'
import { useSnackbar } from '@kalpa-web/ui/cms/Provider/Snackbar'
import AdminAccount, {
  createadminInputSchema,
} from '@kalpa-web/ui/cms/page/AdminAccount'
import { useRouter } from 'next/navigation'
import React, { useState } from 'react'
import { SubmitHandler } from 'react-hook-form'
import { z } from 'zod'

export default function AdminEditPage() {
  const { $api } = useApiClient()
  const router = useRouter()
  const { openSnackbar } = useSnackbar()

  const [name, setName] = useState<string>('')
  const [email, setEmail] = useState<string>('')
  const [password, setPassword] = useState<string>('')
  const [openSaveModal, setOpenSaveModal] = useState<boolean>(false)

  // 新規の場合：false
  const adminInputSchema = createadminInputSchema(false)
  type AdminInputSchemaType = z.infer<typeof adminInputSchema>

  // 新規ユーザー
  // TODO: ユーザー登録APIの実装
  const { mutateAsync: createUser } = $api.useMutation(
    'post',
    '/api/system/useradd'
  )

  // 確認ダイアログを表示
  const handleClickSet: SubmitHandler<AdminInputSchemaType> = (data) => {
    console.log(data)
    setOpenSaveModal(true)
    setName(data.adminName)
    setEmail(data.adminEmail)
    if (data.adminPassword) {
      setPassword(data.adminPassword)
    }
  }

  // キャンセルで確認ダイアログをクローズ
  const handleCloseSaveModal = () => setOpenSaveModal(false)

  // 保存でデータ送信
  const [isUpdatingAccount, setisUpdatingAccount] = React.useState(false)

  const handleClickSave = () => {
    sendAccountDetails()
  }
  const sendAccountDetails = async () => {
    if (isUpdatingAccount) {
      return
    }
    const param = {
      cognitoUserName: name,
      mailaddress: email,
    }
    setOpenSaveModal(false)
    try {
      setisUpdatingAccount(true)
      console.log(`送信しました。${param}`)
      await createUser({
        body: {
          ...param,
        },
      })
      router.push('/adminuser')
      openSnackbar('管理アカウントの編集保存が完了しました', 'success')
    } catch (e) {
      // TODO: エラー表示
      openSnackbar('error update : 管理アカウントの保存が失敗しました', 'error')
      // API失敗時のみ画面遷移しないため、ここでローディングステータスをOFFにする
      setisUpdatingAccount(false)
    }
  }

  return (
    <AdminAccount
      heading="新規追加"
      dialogMessage="この管理アカウント情報で新規登録しますか？"
      isEdit={false}
      backUrl="/adminuser"
      onSave={handleClickSave}
      onSet={handleClickSet}
      openSaveModal={openSaveModal}
      closeSaveModal={handleCloseSaveModal}
      name={name}
      email={email}
    />
  )
}
