import axios from 'axios';

// Strapi configuration
const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337';
const STRAPI_API_TOKEN = process.env.STRAPI_API_TOKEN;

// Create axios instance for Strapi
export const strapiClient = axios.create({
  baseURL: `${STRAPI_URL}/api`,
  headers: {
    'Content-Type': 'application/json',
    ...(STRAPI_API_TOKEN && { Authorization: `Bearer ${STRAPI_API_TOKEN}` }),
  },
});

// Types for team members
export interface TeamMember {
  id: number;
  attributes: {
    name: string;
    position: string;
    hasBlueIcon: boolean;
    blueIconText?: string;
    createdAt: string;
    updatedAt: string;
    publishedAt: string;
  };
}

export interface StrapiResponse<T> {
  data: T[];
  meta: {
    pagination: {
      page: number;
      pageSize: number;
      pageCount: number;
      total: number;
    };
  };
}

// Function to fetch team members
export async function getTeamMembers(): Promise<TeamMember[]> {
  try {
    const response = await strapiClient.get<StrapiResponse<TeamMember>>('/team-members?populate=*');
    return response.data.data;
  } catch (error) {
    console.error('Error fetching team members:', error);
    return [];
  }
}

// Function to fetch a single team member
export async function getTeamMember(id: number): Promise<TeamMember | null> {
  try {
    const response = await strapiClient.get<{ data: TeamMember }>(`/team-members/${id}?populate=*`);
    return response.data.data;
  } catch (error) {
    console.error(`Error fetching team member ${id}:`, error);
    return null;
  }
}
