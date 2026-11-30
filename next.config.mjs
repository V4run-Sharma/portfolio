/**
 * Where /resume points. Replace public/Varun-Sharma-Resume.pdf to update the
 * resume; every link to /resume keeps working.
 */
const RESUME_TARGET = "/Varun-Sharma-Resume.pdf";

/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: "/resume",
        destination: RESUME_TARGET,
        // Temporary (307) so browsers and search engines never cache the target.
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
