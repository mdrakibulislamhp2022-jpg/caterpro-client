import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { jwt } from "better-auth/plugins";
import { MongoClient } from "mongodb";

const client = new MongoClient(process.env.MONGODB_URI);
const db = client.db("caterpro");

export const auth = betterAuth({
  database: mongodbAdapter(db, { client }),
  socialProviders: { google: { clientId: process.env.GOOGLE_CLIENT_ID, clientSecret: process.env.GOOGLE_CLIENT_SECRET } },
  emailAndPassword: { enabled: true, minPasswordLength: 8 },
  user: {
    additionalFields: {
      role: { type: "string", defaultValue: "customer", input: false },
      phone: { type: "string", required: false },
      businessName: { type: "string", required: false },
      businessDescription: { type: "string", required: false },
      address: { type: "string", required: false },
      businessImage: { type: "string", required: false },
    },
  },
  plugins: [jwt()],
});


