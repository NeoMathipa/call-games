import {
  signInWithPopup,
  signInAnonymously,
  updateProfile,
  signOut,
} from "firebase/auth";
import { doc, getDoc, setDoc, serverTimestamp } from "firebase/firestore";
import { auth, googleProvider, db } from "../firebase";
import { Gamepad2, LogIn, LogOut, UserRound } from "lucide-react";

export default function Navbar({ user }) {
  const handleGoogleLogin = async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const loggedUser = result.user;

      const userRef = doc(db, "users", loggedUser.uid);
      const userSnap = await getDoc(userRef);

      if (!userSnap.exists()) {
        await setDoc(userRef, {
          name: loggedUser.displayName,
          photoURL: loggedUser.photoURL,
          totalWins: 0,
          imposterWins: 0,
          foreheadWins: 0,
          title: "Rookie",
          createdAt: serverTimestamp(),
        });
      }
    } catch (error) {
      console.error("Google Sign-In failed:", error);
    }
  };

  const handleGuestLogin = async () => {
    const nickname = window.prompt("Enter a nickname to play as a guest:");
    if (!nickname || !nickname.trim()) return;

    try {
      const result = await signInAnonymously(auth);
      await updateProfile(result.user, {
        displayName: nickname.trim(),
      });
    } catch (error) {
      console.error("Guest Sign-In failed:", error);
    }
  };

  return (
    <nav className="flex items-center justify-between px-6 py-4 bg-slate-900 text-white border-b border-slate-800">
      <div className="flex items-center gap-3">
        <Gamepad2 className="w-7 h-7 text-indigo-400" />
        <div>
          <h1 className="text-lg font-bold leading-tight">Call Games</h1>
          <p className="text-xs text-slate-400">by Neo Mathipa</p>
        </div>
      </div>

      {user ? (
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            {user.photoURL ? (
              <img
                src={user.photoURL}
                alt={user.displayName}
                className="w-8 h-8 rounded-full border border-indigo-400"
              />
            ) : (
              <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center">
                <UserRound className="w-4 h-4 text-slate-300" />
              </div>
            )}
            <span className="text-sm font-medium hidden sm:inline">
              {user.displayName || "Guest"}
            </span>
            {user.isAnonymous && (
              <span className="text-xs px-2 py-0.5 bg-slate-800 text-slate-400 rounded-full">
                Guest
              </span>
            )}
          </div>
          <button
            onClick={() => signOut(auth)}
            className="flex items-center gap-1.5 px-3 py-1.5 text-sm bg-slate-800 hover:bg-slate-700 rounded-lg transition cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </div>
      ) : (
        <div className="flex items-center gap-2">
          <button
            onClick={handleGuestLogin}
            className="flex items-center gap-1.5 px-3 py-2 text-sm font-medium bg-slate-800 hover:bg-slate-700 rounded-lg transition cursor-pointer"
          >
            <UserRound className="w-4 h-4" />
            Play as Guest
          </button>
          <button
            onClick={handleGoogleLogin}
            className="flex items-center gap-2 px-4 py-2 text-sm font-semibold bg-indigo-600 hover:bg-indigo-500 rounded-lg transition cursor-pointer"
          >
            <LogIn className="w-4 h-4" />
            Sign in with Google
          </button>
        </div>
      )}
    </nav>
  );
}