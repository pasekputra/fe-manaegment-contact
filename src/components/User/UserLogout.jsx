import { useEffectOnce, useLocalStorage } from "react-use";
import { userLogout } from "../lib/api/UserApi";
import { alertError } from "../lib/alert";
import { useNavigate } from "react-router";

export default function UserLogout() {
  // took the token
  const [token, setToken] = useLocalStorage("token", "");

  //   redirect
  const navigate = useNavigate();

  async function handleLogout() {
    const response = await userLogout(token);
    const responseBody = await response.json();
    console.log(responseBody);

    // if
    if (response.status === 200) {
      // empty the token
      setToken("");

      //   redirect to login
      await navigate({
        pathname: "/login",
      });
    } else {
      await alertError(responseBody.errors);
    }
  }

  //   fiest loaded Logout use this
  // only 1 times
  useEffectOnce(() => {
    handleLogout().then(() => console.log("logout successfuly"));
  });
  return <></>;
}
