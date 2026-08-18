import { createBrowserRouter, Navigate } from 'react-router'
import App from '@/App.jsx'
import MainLayout from '@/layouts/MainLayout.jsx'
import CultureLearning from '@/pages/CultureLearning/CultureLearning.jsx'
import Game from '@/pages/Game/Game.jsx'
import Home from '@/pages/Home/Home.jsx'
import Learning from '@/pages/Learning/Learning.jsx'
import Login from '@/pages/Login/Login.jsx'
import Mypage from '@/pages/Mypage/Mypage.jsx'
import NotFound from '@/pages/NotFound/NotFound.jsx'
import OAuthCallback from '@/pages/OAuthCallback/OAuthCallback.jsx'
import SentenceLearning from '@/pages/SentenceLearning/SentenceLearning.jsx'
import Signup from '@/pages/Signup/Signup.jsx'
import WordLearning from '@/pages/WordLearning/WordLearning.jsx'
import { loginAction, logoutAction, signupAction } from './actions.js'
import {
  oauthCallbackLoader,
  protectedRouteLoader,
  publicOnlyLoader,
} from './loaders.js'

const router = createBrowserRouter([
  {
    Component: App,
    children: [
      {
        index: true,
        element: <Navigate replace to="/login" />,
      },
      {
        action: loginAction,
        loader: publicOnlyLoader,
        path: 'login',
        Component: Login,
      },
      {
        action: signupAction,
        loader: publicOnlyLoader,
        path: 'signup',
        Component: Signup,
      },
      {
        loader: oauthCallbackLoader,
        path: 'oauth/callback/:provider',
        Component: OAuthCallback,
      },
      {
        action: logoutAction,
        path: 'logout',
      },
      // TODO: MyPage UI 확인용 임시 경로입니다. 실제 MyPage 연결 후 이 라우트를 삭제하세요.
      {
        Component: MainLayout,
        children: [
          { path: 'mypage-preview', Component: Mypage },
        ],
      },
      {
        Component: MainLayout,
        loader: protectedRouteLoader,
        children: [
          { path: 'home', Component: Home },
          { path: 'learning', Component: Learning },
          { path: 'learning/words', Component: WordLearning },
          { path: 'learning/sentences', Component: SentenceLearning },
          { path: 'learning/culture', Component: CultureLearning },
          { path: 'game', Component: Game },
          { path: 'mypage', Component: Mypage },
        ],
      },
      {
        path: '*',
        Component: NotFound,
      },
    ],
  },
])

export default router
