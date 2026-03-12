import { Link } from "react-router-dom";

function ProfileMenu(){

  const userLoggedIn = false;

  return(

    <div>

      {userLoggedIn ? (
        <Link to="/profile">Profile</Link>
      ) : (
        <>
          <Link to="/login">Login</Link>
          <Link to="/register">Register</Link>
        </>
      )}

    </div>

  )

}

export default ProfileMenu;