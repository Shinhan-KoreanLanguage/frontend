import { useEffect, useRef } from 'react'

function ProfileModal({
  avatars,
  copy,
  errorMessage,
  isOpen,
  isSubmitting,
  onClose,
  onProfileImageSelect,
  onProfileImageSubmit,
  profileImagePreviewUrl,
  selectedProfileImageId,
}) {
  const closeButtonRef = useRef(null)
  const fileInputRef = useRef(null)
  const onCloseRef = useRef(onClose)

  useEffect(() => {
    onCloseRef.current = onClose
  }, [onClose])

  useEffect(() => {
    if (!isOpen) {
      return undefined
    }

    closeButtonRef.current?.focus()

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onCloseRef.current()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isOpen])

  if (!isOpen) {
    return null
  }

  const handleProfileImageSubmit = (event) => {
    const [file] = event.target.files

    if (!file) {
      return
    }

    onProfileImageSubmit(file)
    event.target.value = ''
  }

  return (
    <div
      className="mypage__modal-backdrop"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose()
        }
      }}
    >
      <div
        aria-labelledby="profile-modal-title"
        aria-modal="true"
        className="mypage__profile-modal"
        role="dialog"
      >
        <div className="mypage__modal-header">
          <button
            aria-label={copy.closeAria}
            className="mypage__modal-close"
            onClick={onClose}
            ref={closeButtonRef}
            type="button"
          >
            ×
          </button>
          <h2 id="profile-modal-title">{copy.title}</h2>
        </div>

        <div aria-label={copy.optionsAria} className="mypage__avatar-options">
          {avatars.map((avatar) => (
            <button
              aria-label={copy.avatarLabels[avatar.id]}
              aria-pressed={selectedProfileImageId === avatar.id}
              className={selectedProfileImageId === avatar.id ? 'is-selected' : ''}
              key={avatar.id}
              onClick={() => onProfileImageSelect(avatar.id)}
              type="button"
            >
              <span aria-hidden="true">{avatar.symbol}</span>
            </button>
          ))}

          {profileImagePreviewUrl && (
            <button
              aria-label={copy.uploadedImageAria}
              aria-pressed={selectedProfileImageId === 'uploaded'}
              className={selectedProfileImageId === 'uploaded' ? 'is-selected' : ''}
              onClick={() => onProfileImageSelect('uploaded')}
              type="button"
            >
              <img alt="" src={profileImagePreviewUrl} />
            </button>
          )}
        </div>

        <input
          accept="image/*"
          className="mypage__file-input"
          onChange={handleProfileImageSubmit}
          ref={fileInputRef}
          type="file"
        />
        <button
          className="mypage__upload-button"
          disabled={isSubmitting}
          onClick={() => fileInputRef.current?.click()}
          type="button"
        >
          <span aria-hidden="true" className="mypage__upload-icon">▣</span>
          {copy.upload}
        </button>
        {errorMessage && <p className="mypage__field-error" role="alert">{errorMessage}</p>}
      </div>
    </div>
  )
}

export default ProfileModal
