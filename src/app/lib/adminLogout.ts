import { signOut } from "firebase/auth";
import { auth } from "@/firebaseConfig";

export async function adminLogout() {
  try {
    const response = await fetch("/api/admin/logout", {
      method: "POST",
    });

    if (!response.ok) {
      throw new Error("Logout failed.");
    }

    await signOut(auth);

    document.cookie = "fable-auth=; path=/; max-age=0";
    window.location.href = "/";
  } catch {
    window.alert("Unable to log out. Please try again.");
  }
}
