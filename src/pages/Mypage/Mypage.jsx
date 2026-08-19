import { useEffect, useRef, useState } from 'react'
import { Form, useOutletContext } from 'react-router'
import AccordionItem from './components/AccordionItem.jsx'
import DeleteAccount from './components/DeleteAccount.jsx'
import LanguageSelector from './components/LanguageSelector.jsx'
import PasswordForm from './components/PasswordForm.jsx'
import ProfileModal from './components/ProfileModal.jsx'
import ProfileSection from './components/ProfileSection.jsx'
import './Mypage.css'

const MOCK_USER = {
  nickname: '홍길동',
  avatar: '👩‍🎓',
  nativeLanguage: 'CN',
  profileImageUrl: null,
}

const DEFAULT_AVATARS = [
  { id: 'student', symbol: '👩‍🎓' },
  { id: 'bear', symbol: '🐻' },
  { id: 'fox', symbol: '🦊' },
]

function Mypage() {
  const { copy: appCopy } = useOutletContext()
  const copy = appCopy.mypage
  const [openAccordion, setOpenAccordion] = useState(null)
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false)
  const [nickname, setNickname] = useState(MOCK_USER.nickname)
  const [nativeLanguage, setNativeLanguage] = useState(MOCK_USER.nativeLanguage)
  const [selectedProfileImageId, setSelectedProfileImageId] = useState(
    MOCK_USER.profileImageUrl ? 'uploaded' : DEFAULT_AVATARS[0].id,
  )
  const [profileImage, setProfileImage] = useState(null)
  const [profileImagePreviewUrl, setProfileImagePreviewUrl] = useState(null)
  const [profileImageUrl, setProfileImageUrl] = useState(MOCK_USER.profileImageUrl)
  const avatarButtonRef = useRef(null)

  const selectedProfileImage = DEFAULT_AVATARS.find(({ id }) => id === selectedProfileImageId)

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

  const handleProfileImageSubmit = (nextProfileImage) => {
    // TODO: 공통 인증 함수 반영 후 프로필 이미지 업로드 API 연동
    setProfileImage(nextProfileImage)
    setProfileImagePreviewUrl(URL.createObjectURL(nextProfileImage))
    setProfileImageUrl(null)
    setSelectedProfileImageId('uploaded')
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

      <ProfileSection
        avatarButtonRef={avatarButtonRef}
        fallbackAvatar={MOCK_USER.avatar}
        nickname={nickname}
        onNicknameChange={setNickname}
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
            onNativeLanguageChange={setNativeLanguage}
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
        isOpen={isProfileModalOpen}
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
