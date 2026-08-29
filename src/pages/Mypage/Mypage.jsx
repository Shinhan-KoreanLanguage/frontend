import { useEffect, useRef, useState } from 'react'
import { Form, useOutletContext } from 'react-router'
import {
  updateUserProfile,
  uploadUserProfileImage,
} from '@/api/userApi.js'
import AccordionItem from './components/AccordionItem.jsx'
import DeleteAccount from './components/DeleteAccount.jsx'
import LanguageSelector from './components/LanguageSelector.jsx'
import PasswordForm from './components/PasswordForm.jsx'
import ProfileModal from './components/ProfileModal.jsx'
import ProfileSection from './components/ProfileSection.jsx'
import './Mypage.css'

const FALLBACK_AVATAR = '👩‍🎓'

const DEFAULT_AVATARS = [
  { id: 'student', symbol: '👩‍🎓' },
  { id: 'bear', symbol: '🐻' },
  { id: 'fox', symbol: '🦊' },
]

function Mypage() {
  const {
    copy: appCopy,
    currentUser,
    currentUserError,
    setCurrentUser,
    setLanguage,
  } = useOutletContext()
  const copy = appCopy.mypage
  const [openAccordion, setOpenAccordion] = useState(null)
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false)
  const [selectedProfileImageId, setSelectedProfileImageId] = useState(null)
  const [profileImage, setProfileImage] = useState(null)
  const [profileImagePreviewUrl, setProfileImagePreviewUrl] = useState(null)
  const [profileImageError, setProfileImageError] = useState('')
  const [isProfileImageSubmitting, setIsProfileImageSubmitting] = useState(false)
  const avatarButtonRef = useRef(null)

  const profileImageUrl = currentUser?.profileImageUrl ?? null
  const currentProfileImageId = selectedProfileImageId
    ?? (profileImageUrl ? 'uploaded' : DEFAULT_AVATARS[0].id)
  const selectedProfileImage = DEFAULT_AVATARS.find(
    ({ id }) => id === currentProfileImageId,
  )

  useEffect(() => {
    return () => {
      if (profileImagePreviewUrl) {
        URL.revokeObjectURL(profileImagePreviewUrl)
      }
    }
  }, [profileImagePreviewUrl])

  const closeProfileModal = () => {
    setIsProfileModalOpen(false)
    avatarButtonRef.current?.focus()
  }

  const handleProfileImageSubmit = async (nextProfileImage) => {
    const nextPreviewUrl = URL.createObjectURL(nextProfileImage)

    setProfileImage(nextProfileImage)
    setProfileImagePreviewUrl(nextPreviewUrl)
    setSelectedProfileImageId('uploaded')
    setProfileImageError('')
    setIsProfileImageSubmitting(true)

    try {
      const nextProfileImageUrl = await uploadUserProfileImage(nextProfileImage)
      setCurrentUser((user) => (
        user ? { ...user, profileImageUrl: nextProfileImageUrl } : user
      ))
    } catch (error) {
      setProfileImageError(error instanceof Error ? error.message : '')
    } finally {
      setIsProfileImageSubmitting(false)
    }
  }

  const handleNicknameSubmit = async (nextNickname) => {
    await updateUserProfile({ nickname: nextNickname })
    setCurrentUser((user) => (
      user ? { ...user, nickname: nextNickname } : user
    ))
  }

  const handleNativeLanguageChange = async (nextNativeLanguage) => {
    await updateUserProfile({ nativeLanguage: nextNativeLanguage })
    setCurrentUser((user) => (
      user ? { ...user, nativeLanguage: nextNativeLanguage } : user
    ))
    setLanguage(nextNativeLanguage)
  }

  const handleProfileImageSelect = (profileImageId) => {
    setSelectedProfileImageId(profileImageId)
  }

  const handleAccordionClick = (settingId) => {
    setOpenAccordion((currentId) => currentId === settingId ? null : settingId)
  }

  return (
    <section aria-labelledby="mypage-title" className="mypage">
      <h1 className="mypage__title" id="mypage-title">{copy.title}</h1>
      {currentUserError && (
        <p className="mypage__field-error" role="alert">{currentUserError}</p>
      )}

      <ProfileSection
        avatarButtonRef={avatarButtonRef}
        fallbackAvatar={FALLBACK_AVATAR}
        nickname={currentUser?.nickname ?? ''}
        onNicknameSubmit={handleNicknameSubmit}
        onOpenModal={() => setIsProfileModalOpen(true)}
        profileImage={profileImage}
        profileImagePreviewUrl={profileImagePreviewUrl}
        profileImageUrl={profileImageUrl}
        selectedProfileImage={selectedProfileImage}
        selectedProfileImageId={currentProfileImageId}
        copy={copy.profile}
      />

      <div aria-label={copy.settings.ariaLabel} className="mypage__settings">
        <AccordionItem
          id="personal-information"
          isOpen={openAccordion === 'personal-information'}
          onToggle={handleAccordionClick}
          title={copy.settings.personalInformation}
        >
          <PasswordForm copy={copy.password} onCancel={() => setOpenAccordion(null)} />
        </AccordionItem>

        <AccordionItem
          id="native-language"
          isOpen={openAccordion === 'native-language'}
          onToggle={handleAccordionClick}
          title={copy.settings.nativeLanguage}
        >
          <LanguageSelector
            copy={copy.language}
            nativeLanguage={currentUser?.nativeLanguage ?? null}
            onNativeLanguageChange={handleNativeLanguageChange}
          />
        </AccordionItem>

        <AccordionItem
          id="delete-account"
          isOpen={openAccordion === 'delete-account'}
          onToggle={handleAccordionClick}
          title={copy.settings.deleteAccount}
        >
          <DeleteAccount copy={copy.deleteAccount} />
        </AccordionItem>
      </div>

      <Form action="/logout" className="mypage__logout-form" method="post">
        <button className="mypage__logout-button" type="submit">{copy.logout}</button>
      </Form>

      <ProfileModal
        avatars={DEFAULT_AVATARS}
        copy={copy.profileModal}
        errorMessage={profileImageError}
        isOpen={isProfileModalOpen}
        isSubmitting={isProfileImageSubmitting}
        onClose={closeProfileModal}
        onProfileImageSelect={handleProfileImageSelect}
        onProfileImageSubmit={handleProfileImageSubmit}
        profileImagePreviewUrl={profileImagePreviewUrl}
        selectedProfileImageId={currentProfileImageId}
      />
    </section>
  )
}

export default Mypage
