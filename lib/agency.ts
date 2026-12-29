// Add names, biographies and actual team portraits only after approval.
type Founder = { name: string; role: string; bio?: string; image?: string };
type LeadershipRole = { title: string; body: string; name?: string; image?: string };

export const founders: readonly Founder[] = [];

export const leadership: readonly LeadershipRole[] = [
  { title: "Client Management", body: "Understanding business objectives, coordinating projects and keeping communication clear from the first brief to delivery." },
  { title: "Creative & Production", body: "Shaping the brand identity, creative direction, photography, films and the production work behind every campaign." },
  { title: "Marketing & Influencer Campaigns", body: "Planning distribution, digital advertising, social media and creator campaigns around the brand's audience and goals." },
];

// Only add a logo after the client has granted public website use, and only add
// a testimonial after its wording, attribution and publication have been approved.
type ApprovedClient = { name: string; logo: string };
type ApprovedTestimonial = { quote: string; name: string; company: string };

export const approvedClients: readonly ApprovedClient[] = [];
export const approvedTestimonials: readonly ApprovedTestimonial[] = [];
