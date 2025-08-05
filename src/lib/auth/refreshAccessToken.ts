// src/lib/auth/refreshAccessToken.ts
export async function refreshAccessToken(token: any): Promise<any> {
    try {
      const url = "https://oauth2.googleapis.com/token";
      const params = new URLSearchParams({
        client_id: process.env.GOOGLE_CLIENT_ID!,
        client_secret: process.env.GOOGLE_CLIENT_SECRET!,
        grant_type: "refresh_token",
        refresh_token: token.refreshToken,
      });
  
      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: params.toString(),
      });
  
      const refreshed = await response.json();
  
      if (!response.ok) {
        console.error("Failed to refresh access token:", refreshed);
        throw refreshed;
      }
  
      const expiresAt = Math.floor(Date.now() / 1000) + (refreshed.expires_in ?? 0);
  
      return {
        ...token,
        accessToken: refreshed.access_token,
        refreshToken: refreshed.refresh_token ?? token.refreshToken, // sometimes not returned
        expires_at: expiresAt,
        error: undefined,
      };
    } catch (error) {
      console.error("refreshAccessToken error:", error);
      return {
        ...token,
        error: "RefreshAccessTokenError",
      };
    }
  }
  