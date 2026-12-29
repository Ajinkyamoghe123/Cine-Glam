// These are creative objectives and approaches inferred from the existing portfolio,
// not client-approved assertions about the original brief or business performance.
// Add a confirmed outcome only when supplied and approved by the client.
type ProjectStory = {
  challenge: string;
  strategy: string;
  services: string[];
  approvedOutcome?: string;
};

export const projectStories: Readonly<Record<string, ProjectStory>> = {
  "shri-mangal-bhog": { challenge: "Present the restaurant's food and atmosphere in a format that makes prospective diners want to explore the experience.", strategy: "Use food-led storytelling and warm restaurant visuals to convey the dining experience.", services: ["Restaurant film", "Food and hospitality video", "Short-form content"] },
  "business-education-films": { challenge: "Make business education easier to engage with in short social video formats.", strategy: "Put the presenter and the core idea at the centre of concise, human-led videos.", services: ["Educational video production", "Short-form editing", "Social video content"] },
  "podcast-vertical-series": { challenge: "Translate longer conversations into content suited to mobile-first social audiences.", strategy: "Use vertical framing to keep the speaker and key ideas in focus across a repeatable series.", services: ["Podcast video", "Vertical video editing", "Social content"] },
  "asankhrang-fashion": { challenge: "Present the collection consistently across product photography and fashion content.", strategy: "Build a cohesive visual language using product-focused frames and fashion films.", services: ["Fashion photography", "E-commerce imagery", "Fashion video production"] },
  "rivaazz-ecommerce": { challenge: "Help online shoppers understand the products through clear, consistent visual presentation.", strategy: "Emphasise product detail and collection consistency in e-commerce imagery.", services: ["Product photography", "E-commerce content", "Fashion imagery"] },
  "ehawkers-hospitality": { challenge: "Communicate the atmosphere of a hotel to potential guests before they visit.", strategy: "Highlight the space and experience through vertical, hospitality-focused video.", services: ["Hospitality video", "Vertical films", "Social video content"] },
  "cine-glam-studio": { challenge: "Show how a flexible creative space can support repeatable content production.", strategy: "Showcase production setups for podcasts, creators and product stories through stills and video.", services: ["Studio setup", "Podcast production", "Behind-the-scenes content"] },
  "education-animation": { challenge: "Explain a complex subject through accessible visual content.", strategy: "Use animation and motion to give information a clearer visual structure.", services: ["Animation", "Motion content", "Educational video"] },
  "bmw-z4": { challenge: "Communicate the vehicle's character through an engaging automotive visual story.", strategy: "Use motion and driving-focused cinematography to convey the experience of the car.", services: ["Automotive cinematography", "Film production", "Social video content"] },
  "grah-shobha-home-decor": { challenge: "Present home décor products in a way that brings material, pattern and texture to the foreground.", strategy: "Use close, considered photography to make the material details easy to see.", services: ["Home décor photography", "Product imagery", "Studio photography"] },
  "mudoven-hotel": { challenge: "Give prospective guests a visual sense of the property and stay.", strategy: "Use hospitality films focused on atmosphere, setting and details.", services: ["Hospitality film", "Video production", "Short-form content"] },
  "clothing-brand-shoot": { challenge: "Make clothing products easy to recognise and appealing in campaign and social imagery.", strategy: "Build a product-led fashion shoot around consistent imagery and styling.", services: ["Fashion photography", "Product content", "Campaign imagery"] },
  "behind-the-scenes": { challenge: "Make the production process and studio capabilities easier to understand.", strategy: "Show the lighting, sets and behind-the-scenes elements supporting the finished work.", services: ["Behind-the-scenes photography", "Production setup", "Studio content"] },
};
