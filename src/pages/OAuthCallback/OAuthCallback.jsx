import { Suspense } from 'react'
import { Await, Link, Navigate, useLoaderData } from 'react-router'

function OAuthCallbackResult({ result }) {
  if (result.status === 'error') {
    return (
      <main className="flex min-h-screen items-center justify-center bg-white px-6">
        <div className="text-center" role="alert">
          <h1 className="text-xl font-semibold text-slate-950">
            로그인에 실패했습니다
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            {result.errorMessage}
          </p>
          <Link
            className="mt-6 inline-flex h-10 items-center justify-center rounded-md bg-blue-600 px-4 text-sm font-semibold text-white hover:bg-blue-700"
            to="/signup"
          >
            회원가입으로 돌아가기
          </Link>
        </div>
      </main>
    )
  }

  return <Navigate replace to="/dashboard" />
}

function OAuthCallbackPending() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-white px-6">
      <div className="text-center" role="status">
        <span
          aria-hidden="true"
          className="mx-auto block size-10 animate-spin rounded-full border-4 border-slate-200 border-t-blue-600"
        />
        <h1 className="mt-6 text-xl font-semibold text-slate-950">
          로그인 처리 중입니다
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          잠시만 기다려 주세요.
        </p>
      </div>
    </main>
  )
}

function OAuthCallback() {
  const { loginResult } = useLoaderData()

  return (
    <Suspense fallback={<OAuthCallbackPending />}>
      <Await resolve={loginResult}>
        {(result) => <OAuthCallbackResult result={result} />}
      </Await>
    </Suspense>
  )
}

export default OAuthCallback
