import './LoginForm.css'
import { useState } from 'react'

function LoginForm() {
  const [showPassword, setShowPassword] = useState(true);

  function switchHandler() {
    if (showPassword) {
      setShowPassword(false);
    } else {
      setShowPassword(true);
    }
  }


  return (
    <>
      <input 
        placeholder="Email" 
        className="input-email" 
      />
      <input 
        placeholder="Password" 
        className="input-password" 
        type={showPassword ? 'text' : 'password'}
      />
      <button 
        className="hide-button"
        onClick={switchHandler}
      >
        {showPassword ? 'Hide' : 'Show'}
      </button>
      <div>
        <button className="login-button">Login</button>
        <button className="sign-button">Sign up</button>
      </div>
    </>
  );
}

export default LoginForm