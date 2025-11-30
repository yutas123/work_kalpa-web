import DeleteIcon from '@mui/icons-material/Delete'
import {
  Box,
  Button,
  Modal,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from '@mui/material'
import { useState } from 'react'
interface DeleteAccountType {
  data: Record<string, string | null>
  onDelete: () => void
}

export default function DeleteAccountButton({
  data,
  onDelete,
}: DeleteAccountType) {
  const [openDeleteModal, setOpenDeleteModal] = useState<boolean>(false)

  const handleOpenDeleteModal = () => {
    setOpenDeleteModal(true)
  }

  const handleCloseDeleteModal = () => {
    setOpenDeleteModal(false)
  }

  return (
    <Box
      sx={{
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Button
        onClick={handleOpenDeleteModal}
        color="warning"
        variant="text"
        startIcon={<DeleteIcon />}
        sx={{
          alignSelf: 'flex-start',
          marginBottom: '16px',
        }}
      >
        削除
      </Button>
      <Modal
        open={openDeleteModal}
        onClose={handleCloseDeleteModal}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box
          sx={{
            bgcolor: '#fff',
            borderRadius: '4px',
            boxShadow:
              '0px 11px 15px -7px rgba(0, 0, 0, 0.20), 0px 24px 38px 3px rgba(0, 0, 0, 0.14), 0px 9px 46px 8px rgba(0, 0, 0, 0.12)',
            width: '100%',
            maxWidth: '900px',
            position: 'absolute' as const,
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            padding: '16px 24px 24px',
          }}
        >
          <Typography
            id="modal-modal-title"
            variant="body1"
            component="h3"
            sx={{ fontWeight: 'bold' }}
          >
            このユーザーを削除しますか？
          </Typography>
          <Typography
            id="modal-modal-description"
            sx={{ mt: '8px' }}
            variant="caption"
            component="p"
          >
            ※ 一度削除したユーザー情報は復元できません
          </Typography>
          <TableContainer
            component={Paper}
            sx={{ mt: '32px', borderRadius: 0, boxShadow: 'none' }}
          >
            <Table sx={{}} aria-label="user remove edit">
              <TableHead sx={{ backgroundColor: 'rgba(0, 0, 0, 0.04)' }}>
                <TableRow>
                  {Object.keys(data).map((key, index) => (
                    <TableCell key={index} sx={{ p: '6px 16px' }}>
                      {key}
                    </TableCell>
                  ))}
                </TableRow>
              </TableHead>
              <TableBody>
                <TableRow>
                  {Object.values(data).map((value, index) => (
                    <TableCell key={index} component="th" scope="row">
                      {value}
                    </TableCell>
                  ))}
                </TableRow>
              </TableBody>
            </Table>
          </TableContainer>
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'end',
              gap: '16px',
              mt: '24px',
            }}
          >
            <Button
              variant="outlined"
              color="tertiary"
              onClick={handleCloseDeleteModal}
            >
              キャンセル
            </Button>
            <Button color="warning" variant="contained" onClick={onDelete}>
              削除
            </Button>
          </Box>
        </Box>
      </Modal>
    </Box>
  )
}
