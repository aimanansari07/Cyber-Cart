// src/app/api/auth/[...nextauth]/route.ts
import NextAuth, { NextAuthOptions } from 'next-auth';
import { MongoDBAdapter } from '@auth/mongodb-adapter';
import clientPromise from '@/lib/mongodb';
import CredentialsProvider from 'next-auth/providers/credentials';
import GoogleProvider from 'next-auth/providers/google';
import User from '@/models/User';
import dbConnect from '@/lib/dbConnect';
import bcrypt from 'bcryptjs';

export const authOptions: NextAuthOptions = {
  adapter: MongoDBAdapter(clientPromise),
  providers: [
    // Google Provider
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID as string,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
    }),
    // Email and password login
    CredentialsProvider({
      name: 'Credentials',
      credentials: {
        email: { label: "Email", type: "text" },
        password: {  label: "Password", type: "password" }
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          return null;
        }
        await dbConnect();
        const user = await User.findOne({ email: credentials.email });
        if (user && user.password && bcrypt.compareSync(credentials.password, user.password)) {
          // Add the role to the object returned
          return { 
            id: user._id.toString(), 
            name: user.name, 
            email: user.email,
            role: user.role // <-- Include the role here
          };
        } else {
          return null;
        }
      }
    }),
  ],
  
  session: { strategy: "jwt" },

  // --- THIS IS THE NEW BLOCK YOU ARE ADDING ---
  callbacks: {
    async jwt({ token, user }) {
      // When a user first signs in, add their role to the token
      if (user) {
        // @ts-ignore
        token.role = user.role;
      }
      return token;
    },
    async session({ session, token }) {
      // Add the role from the token to the session object
      if (session.user) {
        // @ts-ignore
        session.user.role = token.role;
      }
      return session;
    }
  },
  // ------------------------------------------
  
  secret: process.env.NEXTAUTH_SECRET,
  pages: { signIn: '/login' },
};


const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };