import { useState } from 'react'

function ProfileSection({
  avatarButtonRef,
  copy,
  fallbackAvatar,
  nickname,
  onNicknameSubmit,
  onOpenModal,
  profileImage,
  profileImagePreviewUrl,
  profileImageUrl,
  selectedProfileImage,
  selectedProfileImageId,
}) {
  const [nicknameDraft, setNicknameDraft] = useState(nickname)
  const [nicknameError, setNicknameError] = useState('')
  const [isEditingNickname, setIsEditingNickname] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const startNicknameEdit = () => {
    setNicknameDraft(nickname)
    setNicknameError('')
    setIsEditingNickname(true)
  }

  const cancelNicknameEdit = () => {
    setNicknameDraft(nickname)
    setNicknameError('')
    setIsEditingNickname(false)
  }

  const handleNicknameSubmit = async (event) => {
    event.preventDefault()
    const trimmedNickname = nicknameDraft.trim()

    if (!trimmedNickname) {
      setNicknameError(copy.errors.required)
      return
    }

    if (trimmedNickname.length > 20) {
      setNicknameError(copy.errors.maxLength)
      return
    }

    setIsSubmitting(true)

    try {
      await onNicknameSubmit(trimmedNickname)
      setNicknameDraft(trimmedNickname)
      setNicknameError('')
      setIsEditingNickname(false)
    } catch (error) {
      setNicknameError(error instanceof Error ? error.message : '')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="mypage__profile">
      <button
        aria-haspopup="dialog"
        aria-label={copy.changeImageAria}
        className="mypage__avatar"
        onClick={onOpenModal}
        ref={avatarButtonRef}
        type="button"
      >
        {selectedProfileImageId === 'uploaded' && (
          (profileImage && profileImagePreviewUrl) || profileImageUrl
        ) ? (
          <img
            alt={copy.uploadedPreviewAlt}
            src={profileImagePreviewUrl ?? profileImageUrl}
          />
        ) : (
          <span aria-hidden="true">{selectedProfileImage?.symbol ?? fallbackAvatar}</span>
        )}
      </button>

      <div className="mypage__identity">
        {isEditingNickname ? (
          <form className="mypage__nickname-form" onSubmit={handleNicknameSubmit}>
            <div className="mypage__nickname-input-group">
              <label className="mypage__visually-hidden" htmlFor="mypage-nickname">
                {copy.nicknameLabel}
              </label>
              <input
                aria-describedby={nicknameError ? 'mypage-nickname-error' : undefined}
                aria-invalid={Boolean(nicknameError)}
                autoFocus
                id="mypage-nickname"
                maxLength={20}
                onChange={(event) => {
                  setNicknameDraft(event.target.value)
                  setNicknameError('')
                }}
                onKeyDown={(event) => {
                  if (event.key === 'Escape') {
                    cancelNicknameEdit()
                  }
                }}
                type="text"
                value={nicknameDraft}
              />
              {nicknameError && (
                <small className="mypage__nickname-error" id="mypage-nickname-error">
                  {nicknameError}
                </small>
              )}
            </div>
            <button
              className="mypage__nickname-save"
              disabled={isSubmitting}
              type="submit"
            >
              {copy.save}
            </button>
            <button
              className="mypage__nickname-cancel"
              disabled={isSubmitting}
              onClick={cancelNicknameEdit}
              type="button"
            >
              {copy.cancel}
            </button>
          </form>
        ) : (
          <>
            <strong className="mypage__nickname">{nickname}</strong>
            <button
              aria-label={copy.editNicknameAria}
              className="mypage__edit-icon"
              onClick={startNicknameEdit}
              type="button"
            >
              ✎
            </button>
          </>
        )}
      </div>
    </div>
  )
}

export default ProfileSection
