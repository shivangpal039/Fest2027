import { useState } from "react";
import { GoogleLogin } from "@react-oauth/google";

const rawApiUrl = (import.meta.env.VITE_API_URL || "http://localhost:3000/api/v1").replace(/\/+$/, "");
const GOOGLE_AUTH_URL = rawApiUrl.endsWith("/api/v1")
  ? `${rawApiUrl}/auth/google`
  : `${rawApiUrl}/api/v1/auth/google`;

function GoogleAuth({ onLoginSuccess, text = "signin_with" }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleGoogleSuccess = async (credentialResponse) => {
    setLoading(true);
    setError("");

    try {
      const res = await fetch(GOOGLE_AUTH_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token: credentialResponse.credential }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || "Google authentication failed");
      }

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      if (onLoginSuccess) {
        onLoginSuccess(data.user, data.token);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center">
      <GoogleLogin
        text={text}
        onSuccess={handleGoogleSuccess}
        onError={() => setError("Google Sign-In popup failed")}
      />

      {loading && (
        <p className="mt-3 text-sm font-medium text-[#FFB400]">
          Signing you in...
        </p>
      )}
      {error && (
        <p className="mt-3 text-sm font-medium text-[#D7263D]">
          {error}
        </p>
      )}
    </div>
  );
}

export default GoogleAuth;