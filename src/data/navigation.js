export const navigation = [
  ["Home", "home"],
  ["Services", "services"],
  ["Projects", "portfolio"],
  ["About", "about"],
  ["Contact", "contact"],
];

/**
 * NOTE: the résumé PDF has not been supplied yet. Drop the file in
 * `public/` under this exact name and the nav link starts working; until then
 * the link is hidden by the `resumeAvailable` flag so visitors never hit a 404.
 */
export const resumeUrl = "/ammad-fareed-resume.pdf";
export const resumeAvailable = false;
