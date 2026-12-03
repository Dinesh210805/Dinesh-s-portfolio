// Central profile configuration
// Change this to update both the profile picture and website favicon
export const PROFILE_IMAGE = '/DineshProfile2.jpeg';

// How the portrait is cropped inside its square frame: zoomed in on the face so
// the frame isn't mostly wall. The hero, the About photo and the scroll-travel
// copy between them all use this, so the handoff matches. Origin = face centre.
export const PORTRAIT_CROP = 'h-full w-full object-cover grayscale scale-[1.35] origin-[56%_42%]';

// Profile details
export const PROFILE_NAME = 'Dinesh Kumar C';
export const PROFILE_TITLE = 'GENAI ENGINEER';

// Resume PDF. Put the file at public/resume.pdf (served at /resume.pdf).
export const RESUME_URL = '/resume.pdf';
