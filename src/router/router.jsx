import { createBrowserRouter, Navigate } from 'react-router'
import App from '@/App.jsx'
import MainLayout from '@/layouts/MainLayout.jsx'
import CultureLearning from '@/pages/CultureLearning/CultureLearning.jsx'
import Game from '@/pages/Game/Game.jsx'
import Home from '@/pages/Home/Home.jsx'
import Learning from '@/pages/Learning/Learning.jsx'
import Login from '@/pages/Login/Login.jsx'
import NotFound from '@/pages/NotFound/NotFound.jsx'
import SentenceLearning from '@/pages/SentenceLearning/SentenceLearning.jsx'
import Signup from '@/pages/Signup/Signup.jsx'
import WordLearning from '@/pages/WordLearning/WordLearning.jsx'
import { loginAction, signupAction } from './actions.js'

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
        path: 'login',
        Component: Login,
      },
      {
        action: signupAction,
        path: 'signup',
        Component: Signup,
      },
      {
        Component: MainLayout,
        children: [
          { path: 'home', Component: Home },
          { path: 'learning', Component: Learning },
          { path: 'learning/words', Component: WordLearning },
          { path: 'learning/sentences', Component: SentenceLearning },
          { path: 'learning/culture', Component: CultureLearning },
          { path: 'game', Component: Game },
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
