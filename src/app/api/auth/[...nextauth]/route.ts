import NextAuth from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import { NextAuthOptions } from "next-auth";
import { refreshAccessToken } from "@/lib/auth/refreshAccessToken";

export const authOptions: NextAuthOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
      authorization: {
        params: {
          scope:
            "openid email profile https://www.googleapis.com/auth/calendar.events",
          access_type: "offline",
          prompt: "consent",
        },
      },
    }),
  ],
  secret: process.env.NEXTAUTH_SECRET,
  callbacks: {
    async jwt({ token, account }) {
      // First sign-in
      if (account) {
        return {
          ...token,
          accessToken: account.access_token,
          refreshToken: account.refresh_token,
          expires_at:
            typeof account.expires_at === "number"
              ? account.expires_at
              : Math.floor(Date.now() / 1000) +
                (typeof account.expires_in === "number"
                  ? account.expires_in
                  : 300),
        };
      }

      // Return early if token is still valid (with a small buffer)
      const now = Math.floor(Date.now() / 1000);
      if ((token as any).expires_at && now < (token as any).expires_at - 60) {
        return token;
      }

      // Access token expired -> refresh
      return await refreshAccessToken(token);
    },
    async session({ session, token }) {
      (session as any).accessToken = (token as any).accessToken;
      if ((token as any).error) {
        (session as any).error = (token as any).error;
      }
      return session;
    },
  },
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };
