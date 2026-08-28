import { Link } from "react-router-dom";

const TermsConditions = () => {
  return (
    <section className="py-12 md:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-10 text-center">
          <h1 className="text-3xl font-bold sm:text-4xl">
            Terms & Conditions
          </h1>

          <p className="mt-3 text-sm text-gray-500">
            Last updated: August 26, 2026
          </p>
        </div>

        {/* Content */}
        <div className="space-y-8 text-sm leading-7 text-gray-600 md:text-base">
          <section>
            <h2 className="mb-3 text-xl font-semibold text-gray-900">
              1. Acceptance of Terms
            </h2>

            <p>
              By accessing or using Job Portal, you agree to comply with these
              Terms & Conditions. If you do not agree with any part of these
              terms, please do not use our website or services.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-gray-900">
              2. Use of Our Services
            </h2>

            <p>
              Job Portal provides an online platform that allows job seekers
              to discover employment opportunities and employers to publish
              job vacancies and connect with potential candidates.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-gray-900">
              3. User Accounts
            </h2>

            <p>
              You are responsible for providing accurate information when
              creating an account. You are also responsible for keeping your
              account credentials secure and for all activities performed
              through your account.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-gray-900">
              4. Job Listings and Applications
            </h2>

            <p>
              Employers are responsible for ensuring that their job listings
              contain accurate and appropriate information. Job seekers are
              responsible for ensuring that the information provided in their
              applications, resumes, and profiles is accurate.
            </p>

            <p className="mt-3">
              Job Portal does not guarantee employment, interviews, job offers,
              or the accuracy of every job listing posted by users.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-gray-900">
              5. Prohibited Activities
            </h2>

            <p>
              Users must not use the platform for illegal, fraudulent,
              abusive, or misleading activities. Users must not attempt to
              access accounts, data, or systems without proper authorization
              or interfere with the operation of the platform.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-gray-900">
              6. User Content
            </h2>

            <p>
              Users may provide information such as resumes, job descriptions,
              company information, and profile details. You are responsible
              for ensuring that the content you submit does not violate
              applicable laws or the rights of another person or organization.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-gray-900">
              7. Intellectual Property
            </h2>

            <p>
              The design, branding, software, text, graphics, and other
              original content provided by Job Portal are protected by
              applicable intellectual property laws. You may not reproduce,
              modify, distribute, or commercially use our content without
              appropriate permission.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-gray-900">
              8. Disclaimer
            </h2>

            <p>
              Job Portal provides its services on an "as available" basis.
              While we make reasonable efforts to maintain accurate and
              reliable information, we do not guarantee that the website,
              services, or job listings will always be complete, accurate,
              secure, or available without interruption.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-gray-900">
              9. Limitation of Liability
            </h2>

            <p>
              Job Portal is not responsible for losses or damages resulting
              from interactions between job seekers and employers, inaccurate
              information provided by users, or interruptions beyond our
              reasonable control.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-gray-900">
              10. Account Suspension and Termination
            </h2>

            <p>
              We may suspend or terminate an account if we reasonably believe
              that the user has violated these Terms & Conditions, misused the
              platform, or engaged in unlawful or harmful activities.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-gray-900">
              11. Changes to These Terms
            </h2>

            <p>
              We may update these Terms & Conditions from time to time. Any
              changes will be posted on this page along with an updated
              revision date. Continued use of the platform after changes are
              posted means that you accept the updated terms.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-gray-900">
              12. Governing Law
            </h2>

            <p>
              These Terms & Conditions shall be interpreted in accordance with
              the applicable laws of Bangladesh, subject to any mandatory
              rights and protections that may apply to users.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-gray-900">
              13. Contact Us
            </h2>

            <p>
              If you have any questions regarding these Terms & Conditions,
              please contact us through the contact information provided on
              the Job Portal website.
            </p>
          </section>
        </div>

        {/* Back to Home */}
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

export default TermsConditions;