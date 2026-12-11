import { useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "./firebase";
import Navbar from "./components/Navbar";

export default function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center">
        Loading Call Games...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Navbar user={user} />
      <main className="max-w-4xl mx-auto p-6 text-center mt-12">
        {user ? (
          <p className="text-xl text-slate-200">
            Welcome, <span className="font-bold text-indigo-400">{user.displayName}</span>! Your profile is saved in Firestore.
          </p>
        ) : (
          <p className="text-lg text-slate-400">
            Sign in with your Google account to create or join a game room.
          </p>
        )}
      </main>
    </div>
  );
}