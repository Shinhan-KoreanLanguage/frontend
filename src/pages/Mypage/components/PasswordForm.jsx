import { useState } from 'react'
import { changeUserPassword } from '@/api/userApi.js'

const INITIAL_VALUES = {
  currentPassword: '',
  newPassword: '',
  confirmNewPassword: '',
}

const INITIAL_ERRORS = {
  currentPassword: '',
  newPassword: '',
  confirmNewPassword: '',
}

const PASSWORD_MIN_LENGTH = 8
const PASSWORD_MAX_LENGTH = 20

function PasswordForm({ copy, onCancel }) {
  const [values, setValues] = useState(INITIAL_VALUES)
  const [errors, setErrors] = useState(INITIAL_ERRORS)
  const [submitError, setSubmitError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleChange = (event) => {
    const { name, value } = event.target

    setValues((currentValues) => ({ ...currentValues, [name]: value }))
    setErrors((currentErrors) => ({ ...currentErrors, [name]: '' }))
    setSubmitError('')
  }

  const handlePasswordSubmit = async (event) => {
    event.preventDefault()

    if (!values.currentPassword) {
      setErrors({ ...INITIAL_ERRORS, currentPassword: copy.errors.currentRequired })
      return
    }

    if (!values.newPassword) {
      setErrors({ ...INITIAL_ERRORS, newPassword: copy.errors.newRequired })
      return
    }

    if (!values.confirmNewPassword) {
      setErrors({ ...INITIAL_ERRORS, confirmNewPassword: copy.errors.confirmRequired })
      return
    }

    if (values.currentPassword.length < PASSWORD_MIN_LENGTH) {
      setErrors({ ...INITIAL_ERRORS, currentPassword: copy.errors.currentMinLength })
      return
    }

    if (values.currentPassword.length > PASSWORD_MAX_LENGTH) {
      setErrors({ ...INITIAL_ERRORS, currentPassword: copy.errors.currentMaxLength })
      return
    }

    if (values.newPassword.length < PASSWORD_MIN_LENGTH) {
      setErrors({ ...INITIAL_ERRORS, newPassword: copy.errors.newMinLength })
      return
    }

    if (values.newPassword.length > PASSWORD_MAX_LENGTH) {
      setErrors({ ...INITIAL_ERRORS, newPassword: copy.errors.newMaxLength })
      return
    }

    if (values.confirmNewPassword.length < PASSWORD_MIN_LENGTH) {
      setErrors({ ...INITIAL_ERRORS, confirmNewPassword: copy.errors.confirmMinLength })
      return
    }

    if (values.confirmNewPassword.length > PASSWORD_MAX_LENGTH) {
      setErrors({ ...INITIAL_ERRORS, confirmNewPassword: copy.errors.confirmMaxLength })
      return
    }

    if (values.newPassword !== values.confirmNewPassword) {
      setErrors({ ...INITIAL_ERRORS, confirmNewPassword: copy.errors.mismatch })
      return
    }

    setErrors(INITIAL_ERRORS)
    setSubmitError('')
    setIsSubmitting(true)

    try {
      await changeUserPassword(values)
      setValues(INITIAL_VALUES)
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : '')
    } finally {
      setIsSubmitting(false)
    }
  }
  const handleCancel = () => {
    setValues(INITIAL_VALUES)
    setErrors(INITIAL_ERRORS)
    setSubmitError('')
    onCancel()
  }

  return (
    <form className="mypage__password-content" noValidate onSubmit={handlePasswordSubmit}>
      <p className="mypage__panel-description">
        {copy.description}
      </p>

      <div className="mypage__password-fields">
        <label className="mypage__field" htmlFor="current-password">
          <span>{copy.currentPassword}</span>
          <input
            aria-describedby={errors.currentPassword ? 'current-password-error' : undefined}
            aria-invalid={Boolean(errors.currentPassword)}
            autoComplete="current-password"
            id="current-password"
            maxLength={PASSWORD_MAX_LENGTH}
            minLength={PASSWORD_MIN_LENGTH}
            name="currentPassword"
            onChange={handleChange}
            required
            type="password"
            value={values.currentPassword}
          />
          {errors.currentPassword && (
            <small className="mypage__field-error" id="current-password-error">
              {errors.currentPassword}
            </small>
          )}
        </label>

        <label className="mypage__field" htmlFor="new-password">
          <span>{copy.newPassword}</span>
          <input
            aria-describedby={errors.newPassword ? 'new-password-error' : undefined}
            aria-invalid={Boolean(errors.newPassword)}
            autoComplete="new-password"
            id="new-password"
            maxLength={PASSWORD_MAX_LENGTH}
            minLength={PASSWORD_MIN_LENGTH}
            name="newPassword"
            onChange={handleChange}
            required
            type="password"
            value={values.newPassword}
          />
          {errors.newPassword && (
            <small className="mypage__field-error" id="new-password-error">
              {errors.newPassword}
            </small>
          )}
        </label>

        <label className="mypage__field" htmlFor="confirm-new-password">
          <span>{copy.confirmNewPassword}</span>
          <input
            aria-describedby={errors.confirmNewPassword ? 'confirm-new-password-error' : undefined}
            aria-invalid={Boolean(errors.confirmNewPassword)}
            autoComplete="new-password"
            id="confirm-new-password"
            maxLength={PASSWORD_MAX_LENGTH}
            minLength={PASSWORD_MIN_LENGTH}
            name="confirmNewPassword"
            onChange={handleChange}
            required
            type="password"
            value={values.confirmNewPassword}
          />
          {errors.confirmNewPassword && (
            <small className="mypage__field-error" id="confirm-new-password-error">
              {errors.confirmNewPassword}
            </small>
          )}
        </label>
      </div>

      {submitError && <p className="mypage__field-error" role="alert">{submitError}</p>}

      <div className="mypage__panel-actions">
        <button disabled={isSubmitting} type="submit">{copy.submit}</button>
        <button disabled={isSubmitting} onClick={handleCancel} type="button">
          {copy.cancel}
        </button>
      </div>
    </form>
  )
}

export default PasswordForm
