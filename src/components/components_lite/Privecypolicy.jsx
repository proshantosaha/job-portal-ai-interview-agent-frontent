import { Link } from "react-router-dom";

const PrivacyPolicy = () => {
  return (
    <section className="py-12 md:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-10 text-center">
          <h1 className="text-3xl font-bold sm:text-4xl">
            Privacy Policy
          </h1>

          <p className="mt-3 text-sm text-gray-500">
            Last updated: August 26, 2026
          </p>
        </div>

        {/* Content */}
        <div className="space-y-8 text-sm leading-7 text-gray-600 md:text-base">
          <section>
            <h2 className="mb-3 text-xl font-semibold text-gray-900">
              1. Introduction
            </h2>

            <p>
              Welcome to Job Portal. We respect your privacy and are committed
              to protecting your personal information. This Privacy Policy
              explains how we collect, use, and protect information when you
              use our website and services.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-gray-900">
              2. Information We Collect
            </h2>

            <p>
              When you create an account or use our services, we may collect
              information such as your name, email address, phone number,
              profile information, resume, and other information you choose to
              provide.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-gray-900">
              3. How We Use Your Information
            </h2>

            <p>
              We use the information we collect to provide and improve our
              services, process job applications, help employers and
              candidates connect, maintain account security, and communicate
              important information about your account.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-gray-900">
              4. Job Applications
            </h2>

            <p>
              When you apply for a job through our platform, the information
              you provide may be shared with the relevant employer for the
              purpose of evaluating your application and contacting you about
              employment opportunities.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-gray-900">
              5. Cookies and Similar Technologies
            </h2>

            <p>
              We may use cookies or similar technologies to maintain user
              sessions, improve website functionality, and understand how our
              services are used.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-gray-900">
              6. Data Security
            </h2>

            <p>
              We take reasonable measures to protect your personal information
              from unauthorized access, alteration, disclosure, or destruction.
              However, no online service can guarantee complete security.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-gray-900">
              7. Third-Party Services
            </h2>

            <p>
              Our platform may use third-party services for authentication,
              hosting, analytics, file storage, or other functionality. These
              services may process information according to their own privacy
              policies.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-gray-900">
              8. Your Rights
            </h2>

            <p>
              Depending on applicable laws, you may have the right to access,
              update, or request deletion of your personal information. You
              can contact us if you have questions about your personal data.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-gray-900">
              9. Changes to This Policy
            </h2>

            <p>
              We may update this Privacy Policy from time to time. Any changes
              will be reflected on this page with an updated revision date.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-gray-900">
              10. Contact Us
            </h2>

            <p>
              If you have any questions about this Privacy Policy, please
              contact us through the contact information provided on our
              website.
            </p>
          </section>
        </div>

        {/* Back */}
        <div className="mt-10">
          <Link
            to="/"
            className="text-sm font-medium text-[#6A38C2] hover:underline"
          >
            ← Back to Home
          </Link>
        </div>
      </div>
    </section>
  );
};

export default PrivacyPolicy;