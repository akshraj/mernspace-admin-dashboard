import React from 'react';

export default function LoginPage() {
  return (
    <div>
      <h1>Sign in</h1>
      <input placeholder="Username" />
      <input placeholder="Password" />
      <button>Log in</button>
      <label htmlFor="remember-me">Remember me</label>
      <input type="checkbox" id="remember-me" />
      <a href="#">Forgot password</a>
    </div>
  );
}
