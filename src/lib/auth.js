import CredentialsProvider from "next-auth/providers/credentials";

export const authOptions = {
  providers: [
    CredentialsProvider({
      name: "credentials",
      credentials: {
        email: {},
        password: {},
      },
      async authorize(credentials) {
        if (credentials.email === "test@gmail.com") {
          return { id: "1", email: credentials.email };
        }
        return null;
      },
    }),
  ],
  session: { strategy: "jwt" },
};