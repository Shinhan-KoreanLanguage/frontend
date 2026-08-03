import { redirect } from 'react-router';

export function loginAction() {
  return redirect('/home');
}

export function signupAction() {
  return redirect('/login');
}
