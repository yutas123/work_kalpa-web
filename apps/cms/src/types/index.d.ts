// TODO: APIレスポンスの型定義はここで良いか
interface ApiResponse<T> {
  status: number
  message: string
  data: T
}

interface UserListApiData {
  users: UserListApiDataUser[]
  pageNumMax: number
}

interface UserListApiDataUser {
  cognitoUserName: string
  mailaddress: string
}

interface UserDetailApiParams {
  mailaddress: string
}

interface UserDetailApiData {
  user: {
    mailaddress: string
    password: string
    memo?: string
  }
}

interface UserUpdateApiParams {
  userId: string
  mailaddress?: string
  password?: string
  memo?: string
}

interface UserUpdateApiData {
  updatedUser: {
    mailaddress: string
  }
}

interface UserMailAddressUpdateApiParams {
  mailaddress: string
}
interface UserMailAddressUpdateApiData {
  updatedUser: {
    mailaddress: string
  }
}
interface UserPasswordUpdateApiParams {
  password: string
}
interface UserPasswordUpdateApiData {
  updatedUser: {
    password: string
  }
}
interface UserMemoUpdateApiParams {
  memo: string
}
interface UserMemoUpdateApiData {
  updatedUser: {
    memo: string
  }
}

interface UserDeleteApiParams {
  mailaddress: string
}

interface UserDeleteApiData {
  deletedUser: {
    mailaddress: string
  }
}
interface Information {
  id: number
  startDate: string
  title: string
  body: string
  publishStatus: number
}
interface InformationListApiData {
  information: InformationListApiDataInformation[]
  pageNumMax: number
}

interface InformationListApiDataInformation {
  id: number
  startDate: string
  title: string
  body: string
  publishStatus: number
}

// ユーザー属性
interface User {
  id: number
  userid: string
  mailaddress: string
}
