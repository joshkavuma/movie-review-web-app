
function Auth({ isSignUp }) {
  return (
    <>
      {isSignUp ? (
        <div className="signup-form">
          <h1>Sign Up</h1>
          <form>
            <p>Username</p>
            <input type="text" placeholder="Username" />
            <p>Age</p>
            <input type="number" placeholder="Age" />
            <p>Gender</p>
            <input type="text" placeholder="Gender" />
            <p>Email</p>
            <input type="email" placeholder="Email" />
            <p>Password</p>
            <input type="password" placeholder="Password" />
            <button type="submit">Sign Up</button>
          </form>
        </div>
      ) : (
        /* Rendered when isSignUp is false */
        <div className="login-form">
          <h1>Login</h1>
          <form>
            <p>Email</p>
            <input type="email" placeholder="Email" />
            <p>Password</p>
            <input type="password" placeholder="Password" />
            <button type="submit">Login</button>
          </form>
        </div>
      )}
    </>
  );
}

export default Auth;