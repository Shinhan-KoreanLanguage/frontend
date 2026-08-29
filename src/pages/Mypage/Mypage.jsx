import { useEffect, useRef, useState } from 'react'
import { Form, useOutletContext } from 'react-router'
import {
  getCurrentUser,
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
  const { copy: appCopy, setLanguage } = useOutletContext()
  const copy = appCopy.mypage
  const [openAccordion, setOpenAccordion] = useState(null)
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false)
  const [nickname, setNickname] = useState('')
  const [nativeLanguage, setNativeLanguage] = useState(null)
  const [selectedProfileImageId, setSelectedProfileImageId] = useState(DEFAULT_AVATARS[0].id)
  const [profileImage, setProfileImage] = useState(null)
  const [profileImagePreviewUrl, setProfileImagePreviewUrl] = useState(null)
  const [profileImageUrl, setProfileImageUrl] = useState(null)
  const [profileImageError, setProfileImageError] = useState('')
  const [isProfileImageSubmitting, setIsProfileImageSubmitting] = useState(false)
  const [userError, setUserError] = useState('')
  const avatarButtonRef = useRef(null)

  const selectedProfileImage = DEFAULT_AVATARS.find(({ id }) => id === selectedProfileImageId)

  useEffect(() => {
    const controller = new AbortController()

    const loadCurrentUser = async () => {
      try {
        const user = await getCurrentUser({ signal: controller.signal })

        setNickname(user.nickname ?? '')
        setNativeLanguage(user.nativeLanguage ?? null)
        setProfileImageUrl(user.profileImageUrl ?? null)
        setSelectedProfileImageId(user.profileImageUrl ? 'uploaded' : DEFAULT_AVATARS[0].id)
        setUserError('')
      } catch (error) {
        if (error instanceof Error && error.name === 'AbortError') {
          return
        }

        setUserError(error instanceof Error ? error.message : '')
      }
    }

    loadCurrentUser()
    return () => controller.abort()
  }, [])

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
      setProfileImageUrl(nextProfileImageUrl)
    } catch (error) {
      setProfileImageError(error instanceof Error ? error.message : '')
    } finally {
      setIsProfileImageSubmitting(false)
    }
  }

  const handleNicknameSubmit = async (nextNickname) => {
    await updateUserProfile({ nickname: nextNickname })
    setNickname(nextNickname)
  }

  const handleNativeLanguageChange = async (nextNativeLanguage) => {
    await updateUserProfile({ nativeLanguage: nextNativeLanguage })
    setNativeLanguage(nextNativeLanguage)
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
      {userError && <p className="mypage__field-error" role="alert">{userError}</p>}

      <ProfileSection
        avatarButtonRef={avatarButtonRef}
        fallbackAvatar={FALLBACK_AVATAR}
        nickname={nickname}
        onNicknameSubmit={handleNicknameSubmit}
        onOpenModal={() => setIsProfileModalOpen(true)}
        profileImage={profileImage}
        profileImagePreviewUrl={profileImagePreviewUrl}
        profileImageUrl={profileImageUrl}
        selectedProfileImage={selectedProfileImage}
        selectedProfileImageId={selectedProfileImageId}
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
            nativeLanguage={nativeLanguage}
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
        selectedProfileImageId={selectedProfileImageId}
      />
    </section>
  )
}

export default Mypage
