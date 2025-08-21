# Strapi Integration Setup Guide

This guide will help you set up Strapi to manage your team members data.

## Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- A database (SQLite, PostgreSQL, MySQL, etc.)

## 1. Install Strapi

```bash
npx create-strapi-app@latest my-project --quickstart
```

Or if you prefer to use an existing Strapi project, make sure it's running on `http://localhost:1337`.

## 2. Create Content Type

### Team Members Collection Type

1. Go to your Strapi admin panel (`http://localhost:1337/admin`)
2. Navigate to **Content-Type Builder** → **Create new collection type**
3. Name it `Team Member`
4. Add the following fields:

#### Text Fields:
- **Name** (Text, Short text, Required)
- **Position** (Text, Short text, Required)

#### Boolean Fields:
- **Has Blue Icon** (Boolean, Default: false)

#### Text Fields:
- **Blue Icon Text** (Text, Short text, Optional)

#### Media Fields:
- **Profile Image** (Media, Single media, Optional)

5. Save the content type

## 3. Configure Permissions

1. Go to **Settings** → **Users & Permissions Plugin** → **Roles**
2. Select **Public** role
3. Under **Team Member**, enable:
   - `find` (to read team members)
   - `findOne` (to read individual team members)
4. Save

## 4. Create API Token (Optional)

1. Go to **Settings** → **API Tokens**
2. Click **Create new API Token**
3. Name: `Frontend Token`
4. Type: `Read-only`
5. Copy the token

## 5. Environment Variables

Create a `.env.local` file in your Next.js project root:

```env
# Strapi Configuration
NEXT_PUBLIC_STRAPI_URL=http://localhost:1337
STRAPI_API_TOKEN=your_api_token_here
```

## 6. Add Sample Data

1. Go to **Content Manager** → **Team Member**
2. Click **Create new entry**
3. Add sample team members:

**Example 1:**
- Name: "John Doe"
- Position: "Senior Partner"
- Has Blue Icon: true
- Blue Icon Text: "J"

**Example 2:**
- Name: "Jane Smith"
- Position: "Legal Consultant"
- Has Blue Icon: false

**Example 3:**
- Name: "Mike Johnson"
- Position: "Corporate Advisor"
- Has Blue Icon: false

## 7. Test the Integration

1. Start your Strapi server: `npm run develop`
2. Start your Next.js app: `npm run dev`
3. Navigate to the "Our Team" section
4. You should see the team members loaded from Strapi

## 8. API Endpoints

Your Strapi will provide these endpoints:

- **Get all team members**: `GET /api/team-members`
- **Get single team member**: `GET /api/team-members/:id`
- **With population**: `GET /api/team-members?populate=*`

## 9. Troubleshooting

### Common Issues:

1. **CORS Error**: Make sure Strapi allows your Next.js domain
2. **Permission Denied**: Check that the Public role has read permissions
3. **Data not loading**: Verify the content type name matches exactly (`team-members`)

### CORS Configuration:

In Strapi, go to **Settings** → **Security** → **CORS** and add:
- Origin: `http://localhost:3000` (or your Next.js URL)

## 10. Production Considerations

- Use environment variables for different environments
- Set up proper authentication for production
- Consider using Strapi's built-in caching
- Set up proper backup strategies for your database

## 11. Advanced Features

### Adding More Fields:
- **Email**: Text field for contact information
- **Phone**: Text field for phone numbers
- **LinkedIn**: URL field for social media
- **Bio**: Rich text field for detailed descriptions

### Media Handling:
- Add profile images
- Use Strapi's image optimization
- Implement lazy loading for better performance

## Support

If you encounter issues:
1. Check Strapi logs in the terminal
2. Verify API endpoints in Strapi admin
3. Check browser console for errors
4. Ensure all environment variables are set correctly
