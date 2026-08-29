import { createBrowserRouter, Navigate } from 'react-router'
import App from '@/App.jsx'
import MainLayout from '@/layouts/MainLayout.jsx'
import AdminHome from '@/pages/AdminHome/AdminHome.jsx'
import CultureLearning from '@/pages/CultureLearning/CultureLearning.jsx'
import Game from '@/pages/Game/Game.jsx'
import Home from '@/pages/Home/Home.jsx'
import HomePreview, { HomePreviewLayout } from '@/pages/Home/HomePreview.jsx'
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
  adminRouteLoader,
  homeLoader,
  oauthCallbackLoader,
  protectedRouteLoader,
  publicOnlyLoader,
  roleRedirectLoader,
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
      //Home UI 확인용 임시 경로
      {
        Component: HomePreviewLayout,
        children: [
          { path: 'home-preview', Component: HomePreview },
        ],
      },
      {
        loader: roleRedirectLoader,
        path: 'dashboard',
      },
      {
        Component: MainLayout,
        loader: protectedRouteLoader,
        children: [
          {
            loader: adminRouteLoader,
            path: 'admin',
            Component: AdminHome,
          },
          { path: 'home', Component: Home, loader: homeLoader },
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
