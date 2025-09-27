# TidyStar Sydney Clean - Professional Cleaning Services Website

A modern, responsive website for TidyStar Cleaning Services featuring an interactive multi-step quote form with email integration.

## Project info

**URL**: https://lovable.dev/projects/a2d82048-48d4-4fa1-8c98-492fea2b35f3

## 🚀 New Features

### Multi-Step Quote Form
The hero section now features an interactive multi-step quote form that replaces the static image:

**Step 1: Service Selection**
- Type of Service (General, Deep, End of Lease, Office)
- Property details (Bedrooms, Bathrooms, Laundry, Levels, Living Areas)

**Step 2: Add-ons**
- Various cleaning extras (Oven, Windows, Carpets, etc.)
- Customizable based on customer needs

**Step 3: Contact Information**
- Customer name, email, and phone number

**Step 4: Scheduling**
- Preferred call time
- Service urgency
- Suburb location
- Additional notes

### Email Integration with Resend
Form submissions are automatically processed and sent via email to:
- **Business Owner**: Receives complete quote details for follow-up
- **Customer**: Gets confirmation email with service summary

## 🔧 Setup Instructions

### Environment Variables
Create a `.env` file in the root directory with the following variables:

```env
# Resend API Configuration
RESEND_API_KEY=your_resend_api_key_here

# Admin email to receive quote notifications
ADMIN_EMAIL=admin@tidystar.com.au

# Existing Supabase configuration (if using Supabase features)
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### Setting up Resend
1. Sign up for a free account at [Resend.com](https://resend.com)
2. Create an API key in your Resend dashboard
3. Add your domain for sending emails (or use Resend's test domain)
4. Update the `.env` file with your API key

## How can I edit this code?

There are several ways of editing your application.

**Use Lovable**

Simply visit the [Lovable Project](https://lovable.dev/projects/a2d82048-48d4-4fa1-8c98-492fea2b35f3) and start prompting.

Changes made via Lovable will be committed automatically to this repo.

**Use your preferred IDE**

If you want to work locally using your own IDE, you can clone this repo and push changes. Pushed changes will also be reflected in Lovable.

The only requirement is having Node.js & npm installed - [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)

Follow these steps:

```sh
# Step 1: Clone the repository using the project's Git URL.
git clone <YOUR_GIT_URL>

# Step 2: Navigate to the project directory.
cd <YOUR_PROJECT_NAME>

# Step 3: Install the necessary dependencies.
npm i

# Step 4: Start the development server with auto-reloading and an instant preview.
npm run dev
```

**Edit a file directly in GitHub**

- Navigate to the desired file(s).
- Click the "Edit" button (pencil icon) at the top right of the file view.
- Make your changes and commit the changes.

**Use GitHub Codespaces**

- Navigate to the main page of your repository.
- Click on the "Code" button (green button) near the top right.
- Select the "Codespaces" tab.
- Click on "New codespace" to launch a new Codespace environment.
- Edit files directly within the Codespace and commit and push your changes once you're done.

## What technologies are used for this project?

This project is built with:

- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS

## How can I deploy this project?

Simply open [Lovable](https://lovable.dev/projects/a2d82048-48d4-4fa1-8c98-492fea2b35f3) and click on Share -> Publish.

## Can I connect a custom domain to my Lovable project?

Yes, you can!

To connect a domain, navigate to Project > Settings > Domains and click Connect Domain.

Read more here: [Setting up a custom domain](https://docs.lovable.dev/tips-tricks/custom-domain#step-by-step-guide)
