import { useOutletContext } from 'react-router'

function LanguageSelector({ form, name }) {
  const { copy, language, setLanguage } = useOutletContext()

  return (
    <div className="absolute top-6 right-6 z-10">
      <label className="sr-only" htmlFor="auth-language">
        {copy.common.language}
      </label>
      <select
        className="h-10 cursor-pointer rounded-md border border-slate-300 bg-white px-3 text-sm font-medium text-slate-700 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
        form={form}
        id="auth-language"
        name={name}
        onChange={(event) => setLanguage(event.target.value)}
        value={language}
      >
        <option value="KR">{copy.common.korean}</option>
        <option value="EN">{copy.common.english}</option>
      </select>
    </div>
  )
}

export default LanguageSelector
