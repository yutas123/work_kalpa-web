'use client'
import CircularProgress from '@mui/material/CircularProgress'
import { styled } from '@mui/material/styles'

export default function KalpaLoading({ fullMode }: { fullMode?: boolean }) {
  return (
    <LoadingWrapper fullMode={fullMode}>
      <LoadingText>now loading</LoadingText>
      <CircularProgress
        style={{ color: '#DF1642' }}
        size={48}
      ></CircularProgress>
    </LoadingWrapper>
  )
}
export interface LoadingWrapperProps {
  fullMode?: boolean
}

const LoadingWrapper = styled('div')<LoadingWrapperProps>`
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100vh;
  flex-direction: column;
  background-color: #fff;
  width: ${(props) => (props.fullMode ? '100vw' : '100%')};
  height: ${(props) => (props.fullMode ? '100vh' : '100%')};
  z-index: ${(props) => (props.fullMode ? '9999' : 'auto')};
  position: ${(props) => (props.fullMode ? 'fixed' : 'absolute')};
`
const LoadingText = styled('p')`
  margin: 0 0 19px 0;
  font-size: 14px;
  @media screen and (max-width: 767px) {
    margin: 0 0 24px 0;
  }
`
