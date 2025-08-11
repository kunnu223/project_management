import Cookies from "js-cookie";

export function setToken(token) {
  Cookies.set("token", token, { expires: 1 });
}

export function removeToken() {
  Cookies.remove("token");
}

export function getToken() {
  return Cookies.get("token");
}
