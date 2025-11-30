'use client'

import useUserDetail from '@kalpa-web/core/hooks/admin/useUserDetail'
import useUserList from '@kalpa-web/core/hooks/admin/useUserList'
import { useApiClient } from '@kalpa-web/core/hooks/useApiClient'
import { useSnackbar } from '@kalpa-web/ui/cms/Provider/Snackbar'
import AdminAccount, {
  createadminInputSchema,
} from '@kalpa-web/ui/cms/page/AdminAccount'
import { useRouter, useSearchParams } from 'next/navigation'
import React, { useEffect, useState } from 'react'
import { SubmitHandler } from 'react-hook-form'
import { z } from 'zod'

export default function AdminEditPage() {
  const { $api } = useApiClient()
  const router = useRouter()
  const { openSnackbar } = useSnackbar()

  // アカウント情報取得
  const searchParams = useSearchParams()
  const id = searchParams.get('id')
  const { userList } = useUserList()
  const [userMailaddress, setUserMailaddress] = useState<string>('')
  const { user } = useUserDetail(userMailaddress)
  // アカウント情報更新
  const { mutateAsync: updateUser } = $api.useMutation(
    'put',
    '/api/service/v1/me/mailaddress'
    // /api/admin/v1/usermailaddressupdate
  )
  // アカウント削除
  const { mutateAsync: deleteUser } = $api.useMutation(
    'post',
    '/api/admin/v1/userdelete'
  )

  useEffect(() => {
    const currentMailaddress =
      userList?.find((item) => item.userid === id)?.mailaddress || ''
    if (currentMailaddress) {
      setUserMailaddress(currentMailaddress)
    }
  }, [userList, id])

  // 確認ダイアログを表示
  const [name, setName] = useState<string>('なまえ')
  const [email, setEmail] = useState<string>(user?.mailaddress || '')
  const [password, setPassword] = useState<string>('')
  const [openSaveModal, setOpenSaveModal] = useState<boolean>(false)

  const adminInputSchema = createadminInputSchema(true)
  type AdminInputSchemaType = z.infer<typeof adminInputSchema>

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
      name: name,
      email: email,
      password: password,
    }
    setOpenSaveModal(false)
    try {
      setisUpdatingAccount(true)
      console.log(`送信しました。${param}`)
      // TODO: check correct api path
      await updateUser({
        body: {
          mailaddress: param.email,
        },
      })
      router.push('/adminuser')
      openSnackbar('管理アカウントの編集保存が完了しました', 'success')
    } catch (e) {
      // TODO: エラー表示
      openSnackbar('error update : 管理アカウントの保存が失敗しました', 'error')
      console.error(e)
      // API失敗時のみ画面遷移しないため、ここでローディングステータスをOFFにする
      setisUpdatingAccount(false)
    }
  }

  // 削除送信
  const handleClickDelete = () => {
    console.log('削除しました！')
    sendDeleteAdmin()
  }

  const sendDeleteAdmin = async () => {
    const param = {
      email: email || '',
    }
    try {
      await deleteUser({
        body: {
          mailaddress: param.email,
        },
      })
      router.push('/adminuser')
      openSnackbar('管理アカウントの削除が完了しました', 'success')
    } catch (e) {
      // NOP
    }
  }

  return (
    <AdminAccount
      heading="変更"
      dialogMessage="この管理アカウント情報に変更しますか？"
      isEdit={true}
      backUrl="/adminuser"
      onSave={handleClickSave}
      onSet={handleClickSet}
      openSaveModal={openSaveModal}
      closeSaveModal={handleCloseSaveModal}
      //   id={id}
      name={name}
      email={email}
      onDelete={handleClickDelete}
      user={user}
    />
  )
}
