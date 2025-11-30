// TODO: APIレスポンスの型定義はここで良いか
interface ApiResponse<T> {
  status: number
  message: string
  data: T
}

interface User {
  id: number
  userid: string
  mailaddress: string
}

interface UserListApiData {
  users: UserListApiDataUser[]
  pageNumMax: number
}

interface UserListApiDataUser {
  cognitoUserName: string
  mailaddress: string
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

interface InquiryFormApiParameters {
  title?: string
  name?: string
  mailaddress?: string
  body?: string
}

interface InquiryFormApiData {
  title: string
  name: string
  mailaddress: string
  body: string
}

interface FeedDeleteApiData {
  success: boolean
}

interface Profile {
  cognitoUserName: string
  nickName: string
  mailaddress: string
  imageUrl: string | null
}

interface ProfileMailaddressUpdateApiParams {
  mailaddress: string
}

interface ProfileUpdateApiParams {
  image: string | null
  nickName: string
}
