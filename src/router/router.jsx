import { createBrowserRouter, Navigate } from 'react-router'
import App from '@/App.jsx'
import MainLayout from '@/layouts/MainLayout.jsx'
import AdminHome from '@/pages/AdminHome/AdminHome.jsx'
import CultureContent from '@/pages/CultureLearning/CultureContent.jsx'
import CultureLearning from '@/pages/CultureLearning/CultureLearning.jsx'
import Game from '@/pages/Game/Game.jsx'
import Home from '@/pages/Home/Home.jsx'
import Learning from '@/pages/Learning/Learning.jsx'
import Login from '@/pages/Login/Login.jsx'
import Mypage from '@/pages/Mypage/Mypage.jsx'
import NotFound from '@/pages/NotFound/NotFound.jsx'
import OAuthCallback from '@/pages/OAuthCallback/OAuthCallback.jsx'
import PronunciationPractice from '@/pages/PronunciationPractice/PronunciationPractice.jsx'
import SentenceLearning from '@/pages/SentenceLearning/SentenceLearning.jsx'
import Signup from '@/pages/Signup/Signup.jsx'
import Stats from '@/pages/Stats/Stats.jsx'
import { statsLoader } from '@/pages/Stats/statsLoader.js'
import WordLearning from '@/pages/WordLearning/WordLearning.jsx'
import WrongAnswers from '@/pages/WrongAnswers/WrongAnswers.jsx'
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
          { path: 'learning/culture/:category', Component: CultureContent },
          { path: 'learning/practice/:contentId', Component: PronunciationPractice },
          { path: 'game', Component: Game },
          { path: 'wrong-answers', Component: WrongAnswers },
          { path: 'mypage', Component: Mypage },
          { path: 'stats', Component: Stats, loader: statsLoader },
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
