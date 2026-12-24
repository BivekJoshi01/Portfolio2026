import { ProjectList } from "../pages/Projects/ProjectList";

// Facts that several pages repeat. Change them here and every page follows.
// index.html keeps its own copy of the email address for search engines.

const CAREER_START = new Date(2022, 11, 1); // December 2022, first job at DG HUB

const fullYearsSince = (start, now = new Date()) => {
  const years = now.getFullYear() - start.getFullYear();
  const anniversary = new Date(now.getFullYear(), start.getMonth(), start.getDate());
  return now < anniversary ? years - 1 : years;
};

export const YEARS_OF_EXPERIENCE = fullYearsSince(CAREER_START);
export const PROJECT_COUNT = ProjectList.length;
export const USERS_IMPACTED = 10000;

export const CONTACT_EMAIL = "bvkjosi03@gmail.com";
export const LINKEDIN_URL = "https://www.linkedin.com/in/bivek-joshi-68b02b239/";
export const LINKEDIN_LABEL = "linkedin.com/in/bivek-joshi-68b02b239";
