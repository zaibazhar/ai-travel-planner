# AI-Enabled Travel Planner App – Continuous Numbered Spec

1. **Overview**  
   The AI-Enabled Travel Planner is a full-stack web application that empowers users to create personalized travel itineraries using AI. Built with Next.js 14, TypeScript, Tailwind CSS, and NextAuth.js for secure Google authentication, the app integrates LLM-powered travel recommendations, real-time data from APIs, and an intuitive UI/UX similar to modern travel platforms.

2. **Core Features**  
   1. User Authentication & Profiles  
      - Google Sign-In via NextAuth.js  
      - Secure session handling with JWT and HTTP-only cookies  
      - User profile page for managing preferences  
      - Role-based access (admin, regular user)  

   2. AI-Powered Trip Planning  
      - OpenAI/Groq/Mistral API integration for itinerary generation  
      - Activity recommendations, local tips, and dining suggestions  
      - Natural language trip planning queries  

   3. Destination Search & Exploration  
      - Search bar with autosuggestions powered by Places API  
      - Destination pages with weather forecasts, attractions, and cost estimates  

   4. Interactive Map  
      - Mapbox or Google Maps integration  
      - Display itinerary routes and clickable POIs  

   5. Booking Integration  
      - Flights, hotels, and car rentals via affiliate APIs  

   6. Social & Collaboration  
      - Share trip plans with unique links  
      - Collaborate with friends on itineraries  

3. **Tech Stack**  
   - **Frontend:** Next.js 14, TypeScript, Tailwind CSS, Framer Motion  
   - **Backend:** Next.js API Routes, Node.js, Prisma ORM  
   - **Database:** PostgreSQL (Supabase or PlanetScale)  
   - **Auth:** NextAuth.js with Google Provider  
   - **AI Models:** OpenAI GPT-4, Groq Mixtral, or OpenRouter  
   - **APIs:** Google Places, OpenWeather, Mapbox  
   - **Hosting:** Vercel (frontend), Supabase/PlanetScale (DB)  
   - **Security:** Helmet.js, rate limiting, HTTPS  

4. **System Architecture**  
   ```
   Browser (Next.js Frontend)
         |
         v
   Next.js API Routes (Server Layer)
         |
         +---> Database (PostgreSQL via Prisma)
         |
         +---> Third-party APIs (OpenAI, Google Places, Mapbox, OpenWeather)
         |
         +---> Auth Layer (NextAuth.js)
   ```

5. **Security Layers**  
   1. Authentication & Authorization  
      - Google OAuth 2.0 with secure token storage  
      - Role-based access controls  

   2. Data Protection  
      - HTTPS everywhere  
      - Encryption at rest and in transit  

   3. API Protection  
      - Helmet.js for HTTP headers  
      - Rate limiting on API routes  
      - Input validation with Zod  

   4. Session Security  
      - HTTP-only, Secure cookies  
      - CSRF protection  
      - Session expiration & refresh tokens  

6. **UI/UX Guidelines**  
   1. Design Principles  
      - Minimalist, clean design  
      - Accessible color schemes  
      - Responsive & mobile-first layout  
      - Smooth animations with Framer Motion  
      - Dark mode support  

   2. Example User Flow – Creating a Trip  
      1. User logs in with Google  
      2. Lands on dashboard → clicks "Plan a New Trip"  
      3. AI trip planner modal opens → enters preferences  
      4. AI generates itinerary → user reviews & edits  
      5. User saves & shares itinerary  

7. **Development Roadmap**  
   1. Phase 1 – MVP  
      - Google Auth  
      - Basic AI trip planning  
      - Destination search  
      - Simple itinerary view  

   2. Phase 2 – Enhanced Features  
      - Interactive map  
      - Weather & attraction data  
      - Editable itinerary UI  

   3. Phase 3 – Production Ready  
      - Booking API integration  
      - Collaboration features  
      - Offline mode  

8. **Environment Variables**  
   ```env
   NEXTAUTH_URL=http://localhost:3000
   NEXTAUTH_SECRET=your_secret_here
   GOOGLE_CLIENT_ID=your_google_client_id
   GOOGLE_CLIENT_SECRET=your_google_client_secret
   OPENAI_API_KEY=your_openai_api_key
   MAPBOX_ACCESS_TOKEN=your_mapbox_token
   OPENWEATHER_API_KEY=your_openweather_key
   DATABASE_URL=postgresql://user:pass@host:port/db
   ```

9. **Example API Endpoint**  
   ```ts
   import { getServerSession } from "next-auth";
   import { authOptions } from "./auth/[...nextauth]";
   import OpenAI from "openai";

   export default async function handler(req, res) {
     const session = await getServerSession(req, res, authOptions);
     if (!session) return res.status(401).json({ error: "Unauthorized" });

     const { destination, days, budget } = req.body;
     const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

     const prompt = `Plan a ${days}-day trip to ${destination} with a budget of ${budget} USD. Include activities and dining suggestions.`;

     const aiResponse = await openai.chat.completions.create({
       model: "gpt-4",
       messages: [{ role: "user", content: prompt }],
     });

     res.status(200).json({ plan: aiResponse.choices[0].message.content });
   }
   ```

10. **Testing & Deployment**  
    - Unit tests: Jest + React Testing Library  
    - E2E tests: Playwright  
    - Pre-commit hooks with Husky & lint-staged  
    - Deployment on Vercel with staging & production  

11. **Folder Structure**  
    ```
    / (root)
     ├── /app                 # Next.js App Router pages
     ├── /components          # Reusable UI components
     ├── /lib                 # Utility functions
     ├── /styles              # Global styles
     ├── /pages/api           # API routes
     ├── prisma/schema.prisma # DB schema
     ├── .env.example         # Env vars template
     ├── package.json
     └── README.md
    ```

12. **Libraries to Install**  
    ```bash
    npm install next react react-dom tailwindcss framer-motion @prisma/client next-auth @next-auth/prisma-adapter zod axios @mapbox/mapbox-sdk helmet
    npm install --save-dev prisma typescript jest @testing-library/react husky lint-staged
    ```

13. **Security Checklist**  
    - Enable HTTPS in production  
    - Use Helmet.js for HTTP headers  
    - Validate all API inputs with Zod  
    - Store secrets in `.env`  
    - Use HTTP-only cookies for sessions  

14. **Future Enhancements**  
    - AI-powered packing list generator  
    - Currency converter  
    - Language phrasebook per destination  
    - AR view for attractions  
    - Flight price prediction  

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Folder Structure

See the spec for the required structure and features.

---

MIT License.
