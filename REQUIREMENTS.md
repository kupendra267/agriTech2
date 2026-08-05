## Agricultural Service Booking & AI Assistant Platform

## Application Overview
A unified web platform allowing farmers to find and book agricultural machine services (e.g., tractor ploughing) and labor groups (e.g., paddy transplanting, weeding), integrated with an AI agricultural query chatbot.

## Core Flow & Pages
1. **Landing Page:** Highlights services and benefits, ending with an "Explore More" button.
2. **Auth (Login/Register):** Single registration flow supporting dual roles (Farmer and Service Provider).
3. **Service Card Feed:** Displays service listings as product-style cards.
   - Filterable by Location, Availability (`FREE` vs `BUSY`), and Service Type.
   - Includes a "Book Now" CTA leading to provider verification, contact details, and payment choices (Escrow Online Payment / Cash on Service).
4. **AI Agricultural Chatbot:** Floating drawer supporting text, voice, and crop/leaf photo uploads powered by Google Gemini API.

## Media & File Handling Requirements
- Images are NOT stored as URL strings. Real image files are uploaded via React `<input type="file" />` using `FormData`.
- Backend utilizes `multer` middleware to store uploaded image files in `backend/uploads/` and serves them as static files via `express.static('/uploads')`.

## Technical Stack
- **Frontend:** React.js, CSS3 / Tailwind CSS, Lucide Icons
- **Backend:** Node.js, Express.js, Multer (multipart/form-data)
- **Database:** MongoDB Atlas with GeoJSON 2DSphere spatial indexes
- **AI Engine:** Google Gemini API (`@google/genai` or `@google/generative-ai`)