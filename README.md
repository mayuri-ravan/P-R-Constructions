<<<<<<< HEAD
# Pandurang Ravan – Construction & Building Solutions

A premium, responsive, bilingual (English/Marathi) Angular 17 static website starter.

## Included
- Single-page business website with About, Services, Projects, Design Ideas, Budget Guide and Contact sections
- English / Marathi language toggle
- Construction cost estimator (area × selected rate)
- WhatsApp enquiry link with estimate details
- Responsive navigation and floating WhatsApp contact shortcut
- Sample architecture images from Unsplash

## Run locally
1. Install Node.js (LTS) and npm.
2. Extract this project.
3. Open a terminal in the project folder.
4. Run:

   ```bash
   npm install
   npm start
   ```

5. Open `http://localhost:4200`.

## Important customizations before publishing
Open `src/app/app.component.ts`:
- Replace `phoneNumber` with the WhatsApp number in international format, digits only (India: 91 + 10-digit number).
- Replace `displayPhone` with the real phone number.

Replace the sample Unsplash photos in `src/app/app.component.html` and `src/app/app.component.scss` with actual project/site photos. The current images are illustrative only and must not be presented as completed projects by the contractor.

Review the example per-square-foot rates in the estimator. They are placeholders for demonstration, not verified local quotations. Set rates only after the contractor confirms the scope, location and specifications.

## Deploy
Run `npm run build`. Deploy the generated `dist/pandurang-ravan-construction/browser` folder to Netlify or another static host.

## Notes
- This is a static front-end website. It does not store enquiries in a database.
- The estimator is indicative only; it is not an engineering estimate or formal quotation.
- Contact links need a valid phone number before launch.
=======
# P-R-Constructions
>>>>>>> 0c9f4e95b91f839a13cfa744a6639c28067f124c
