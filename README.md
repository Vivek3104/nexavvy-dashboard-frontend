# Nexavvy NBP Partner Dashboard

A modern, feature-rich dashboard for the Nexavvy Business Partner (NBP) Program built with Next.js 14.

## Features

### Partner Dashboard
- 📊 **Dashboard Overview** - View statistics, earnings, and recent activity
- 📝 **Submit Leads** - Easy-to-use form for submitting business leads
- 📋 **My Leads** - Track all submitted leads with status updates
- 💰 **Earnings Tracking** - Monitor monthly recurring income from converted leads

### Admin Dashboard
- 🎯 **Admin Overview** - Comprehensive system statistics and analytics
- 👥 **Lead Management** - View and manage all leads from all partners
- 🔍 **Advanced Filtering** - Search and filter leads by status, partner, date, etc.
- 📈 **Performance Metrics** - Track partner performance and conversion rates

### Design Features
- 🎨 **Nexavvy Brand Colors** - Cyan to green gradients (#00BCD4 to #4CAF50)
- 🌙 **Dark Theme** - Modern dark UI with glassmorphism effects
- 📱 **Fully Responsive** - Works seamlessly on desktop, tablet, and mobile
- ✨ **Smooth Animations** - Micro-interactions and transitions
- 🔐 **Role-Based Access** - Separate dashboards for partners and admins

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** JavaScript (JSX)
- **Styling:** Tailwind CSS
- **State Management:** Zustand
- **Form Handling:** React Hook Form
- **Validation:** Zod
- **Icons:** Lucide React
- **HTTP Client:** Axios
- **Date Formatting:** date-fns

## Getting Started

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run the development server:**
   ```bash
   npm run dev
   ```

3. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Demo Credentials

**Partner Account:**
- Email: `partner@demo.com`
- Password: `partner123`

**Admin Account:**
- Email: `admin@demo.com`
- Password: `admin123`

## Project Structure

```
dashboard/
├── src/
│   ├── app/
│   │   ├── (auth)/
│   │   │   ├── login/
│   │   │   │   └── page.jsx          # Login page
│   │   │   └── layout.jsx            # Auth layout
│   │   ├── (partner)/
│   │   │   ├── dashboard/
│   │   │   │   └── page.jsx          # Partner dashboard
│   │   │   ├── leads/
│   │   │   │   ├── page.jsx          # My leads
│   │   │   │   └── new/
│   │   │   │       └── page.jsx      # Submit lead
│   │   │   └── layout.jsx            # Partner layout
│   │   ├── (admin)/
│   │   │   ├── admin/
│   │   │   │   ├── page.jsx          # Admin overview
│   │   │   │   └── leads/
│   │   │   │       └── page.jsx      # All leads
│   │   │   └── layout.jsx            # Admin layout
│   │   ├── layout.jsx                # Root layout
│   │   └── page.jsx                  # Landing page
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Sidebar.jsx           # Navigation sidebar
│   │   │   ├── Topbar.jsx            # Top navigation
│   │   │   └── ProtectedRoute.jsx    # Route protection
│   │   ├── leads/
│   │   │   ├── LeadForm.jsx          # Lead submission form
│   │   │   ├── LeadsTable.jsx        # Leads data table
│   │   │   └── LeadStatusBadge.jsx   # Status badge
│   │   └── ui/
│   │       ├── Button.jsx            # Button component
│   │       ├── Input.jsx             # Input component
│   │       ├── Card.jsx              # Card component
│   │       ├── Badge.jsx             # Badge component
│   │       ├── Modal.jsx             # Modal component
│   │       ├── Select.jsx            # Select dropdown
│   │       └── Textarea.jsx          # Textarea component
│   ├── lib/
│   │   ├── apiClient.js              # Axios API client
│   │   ├── auth.js                   # Auth helpers
│   │   └── validators.js             # Zod schemas
│   ├── store/
│   │   └── authStore.js              # Zustand auth store
│   ├── types/
│   │   ├── user.js                   # User types (JSDoc)
│   │   └── lead.js                   # Lead types (JSDoc)
│   └── styles/
│       └── globals.css               # Global styles
├── middleware.js                     # Route protection
├── next.config.js                    # Next.js config
├── tailwind.config.js                # Tailwind config
└── package.json                      # Dependencies
```

## Lead Data Fields

Each lead contains the following information:
- **Date** (auto-generated)
- **Name** - Contact person name
- **Mobile** - Contact number
- **Email** - Email address
- **City** - Business location
- **Business Name** - Company name
- **Business Type** - Industry category
- **Website** - Company website (optional)
- **Product/Services** - Description of offerings
- **Status** - Pending, Contacted, Converted, or Rejected
- **Active Client** - Yes/No indicator

## Backend Integration

The frontend is ready for backend integration. Update the API base URL in:
- Create a `.env.local` file
- Add: `NEXT_PUBLIC_API_URL=your_backend_url`

The API client (`src/lib/apiClient.js`) includes all necessary endpoints:
- Authentication (login, logout)
- Lead management (CRUD operations)
- Partner stats and leads
- Admin stats and all leads

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## Customization

### Colors
Update brand colors in `tailwind.config.js`:
```javascript
colors: {
  nexavvy: {
    cyan: '#00BCD4',
    green: '#4CAF50',
    // ... other colors
  }
}
```

### Logo
Replace the logo in `public/logo.svg` or update the Sidebar component.

## Features to Implement (Backend Required)

- [ ] Real authentication with JWT
- [ ] Actual lead submission to database
- [ ] Real-time lead status updates
- [ ] Email notifications
- [ ] Payment tracking
- [ ] Partner earnings calculation
- [ ] Admin lead status management
- [ ] Export leads to CSV/Excel
- [ ] Advanced analytics and charts

## License

This project is proprietary and confidential.

## Support

For support, email support@nexavvy.com
