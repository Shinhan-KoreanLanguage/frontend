import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router'
import { deleteCurrentUser } from '@/api/userApi.js'
import { clearAuthTokens } from '@/auth/authSession.js'

function DeleteAccount({ copy }) {
  const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)
  const [deleteError, setDeleteError] = useState('')
  const cancelButtonRef = useRef(null)
  const deleteButtonRef = useRef(null)
  const navigate = useNavigate()

  const openConfirmModal = () => {
    setDeleteError('')
    setIsConfirmModalOpen(true)
  }

  const closeConfirmModal = () => {
    setIsConfirmModalOpen(false)
    deleteButtonRef.current?.focus()
  }

  useEffect(() => {
    if (!isConfirmModalOpen) {
      return undefined
    }

    cancelButtonRef.current?.focus()

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsConfirmModalOpen(false)
        deleteButtonRef.current?.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isConfirmModalOpen])

  const handleDeleteAccount = async () => {
    setDeleteError('')
    setIsDeleting(true)

    try {
      await deleteCurrentUser()
      clearAuthTokens()
      navigate('/login', { replace: true })
    } catch (error) {
      setDeleteError(error instanceof Error ? error.message : '')
    } finally {
      setIsDeleting(false)
    }
  }

  return (
    <div className="mypage__delete-content">
      <p>
        {copy.descriptionLine1}<br />
        {copy.descriptionLine2}<br />
        {copy.descriptionLine3}
      </p>
      <button
        className="mypage__delete-open-button"
        onClick={openConfirmModal}
        ref={deleteButtonRef}
        type="button"
      >
        {copy.title}
      </button>

      {isConfirmModalOpen && (
        <div
          className="mypage__modal-backdrop"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              closeConfirmModal()
            }
          }}
        >
          <div
            aria-describedby="delete-account-modal-description"
            aria-labelledby="delete-account-modal-title"
            aria-modal="true"
            className="mypage__delete-modal"
            role="dialog"
          >
            <h2 id="delete-account-modal-title">{copy.title}</h2>
            <p id="delete-account-modal-description">
              {copy.modalQuestion}<br />
              {copy.modalDescriptionLine1}<br />
              {copy.modalDescriptionLine2}
            </p>
            {deleteError && (
              <p className="mypage__field-error" role="alert">{deleteError}</p>
            )}
            <div className="mypage__delete-modal-actions">
              <button
                className="mypage__delete-modal-cancel"
                onClick={closeConfirmModal}
                ref={cancelButtonRef}
                type="button"
              >
                {copy.cancel}
              </button>
              <button
                className="mypage__delete-modal-confirm"
                disabled={isDeleting}
                onClick={handleDeleteAccount}
                type="button"
              >
                {copy.confirm}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default DeleteAccount
