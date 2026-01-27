"use client";

import { LoanApplication, LoanStatus } from "@/lib/types";
import {
  formatCurrency,
  formatDate,
  formatPhoneNumber,
} from "@/lib/validation";

interface StatusCardProps {
  application: LoanApplication;
}

const getStatusConfig = (status: LoanStatus) => {
  switch (status) {
    case "Approved":
      return {
        bgColor: "bg-green-50",
        textColor: "text-green-800",
        badgeColor: "bg-green-100",
        borderColor: "border-green-200",
        icon: (
          <svg
            className="w-6 h-6"
            fill="currentColor"
            viewBox="0 0 20 20"
            aria-hidden="true"
          >
            <path
              fillRule="evenodd"
              d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
              clipRule="evenodd"
            />
          </svg>
        ),
      };
    case "Rejected":
      return {
        bgColor: "bg-red-50",
        textColor: "text-red-800",
        badgeColor: "bg-red-100",
        borderColor: "border-red-200",
        icon: (
          <svg
            className="w-6 h-6"
            fill="currentColor"
            viewBox="0 0 20 20"
            aria-hidden="true"
          >
            <path
              fillRule="evenodd"
              d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
              clipRule="evenodd"
            />
          </svg>
        ),
      };
    case "Pending":
      return {
        bgColor: "bg-yellow-50",
        textColor: "text-yellow-800",
        badgeColor: "bg-yellow-100",
        borderColor: "border-yellow-200",
        icon: (
          <svg
            className="w-6 h-6"
            fill="currentColor"
            viewBox="0 0 20 20"
            aria-hidden="true"
          >
            <path
              fillRule="evenodd"
              d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z"
              clipRule="evenodd"
            />
          </svg>
        ),
      };
    case "Under Review":
      return {
        bgColor: "bg-blue-50",
        textColor: "text-blue-800",
        badgeColor: "bg-blue-100",
        borderColor: "border-blue-200",
        icon: (
          <svg
            className="w-6 h-6"
            fill="currentColor"
            viewBox="0 0 20 20"
            aria-hidden="true"
          >
            <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" />
            <path
              fillRule="evenodd"
              d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z"
              clipRule="evenodd"
            />
          </svg>
        ),
      };
  }
};

export default function StatusCard({ application }: StatusCardProps) {
  const statusConfig = getStatusConfig(application.status);

  return (
    <div
      className="w-full max-w-2xl mx-auto bg-white rounded-2xl shadow-lg overflow-hidden animate-fadeIn"
      role="article"
      aria-label="Loan application details"
    >
      {/* Status Header */}
      <div
        className={`${statusConfig.bgColor} ${statusConfig.borderColor} border-b-2 px-8 py-6`}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className={statusConfig.textColor}>{statusConfig.icon}</div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">
                Application {application.status}
              </h2>
              <p className="text-sm text-gray-600 mt-1">
                Application ID: {application.applicationId}
              </p>
            </div>
          </div>
          <span
            className={`${statusConfig.badgeColor} ${statusConfig.textColor} px-4 py-2 rounded-full text-sm font-semibold`}
            role="status"
            aria-label={`Status: ${application.status}`}
          >
            {application.status}
          </span>
        </div>
      </div>

      {/* Application Details */}
      <div className="px-8 py-6 space-y-6">
        {/* Applicant Information */}
        <section aria-labelledby="applicant-info">
          <h3
            id="applicant-info"
            className="text-lg font-semibold text-gray-900 mb-4"
          >
            Applicant Information
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-gray-500">Name</p>
              <p className="text-base font-medium text-gray-900">
                {application.applicantName}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Phone Number</p>
              <p className="text-base font-medium text-gray-900">
                {formatPhoneNumber(application.phoneNumber)}
              </p>
            </div>
          </div>
        </section>

        <div className="border-t border-gray-200"></div>

        {/* Loan Details */}
        <section aria-labelledby="loan-details">
          <h3
            id="loan-details"
            className="text-lg font-semibold text-gray-900 mb-4"
          >
            Loan Details
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-gray-500">Loan Type</p>
              <p className="text-base font-medium text-gray-900">
                {application.loanType}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Loan Amount</p>
              <p className="text-base font-medium text-gray-900">
                {formatCurrency(application.loanAmount)}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Application Date</p>
              <p className="text-base font-medium text-gray-900">
                {formatDate(application.applicationDate)}
              </p>
            </div>
            {application.expectedDisbursementDate && (
              <div>
                <p className="text-sm text-gray-500">Expected Disbursement</p>
                <p className="text-base font-medium text-green-700">
                  {formatDate(application.expectedDisbursementDate)}
                </p>
              </div>
            )}
          </div>
        </section>

        {/* Status-Specific Information */}
        {(application.documentsRequired || application.rejectionReason) && (
          <>
            <div className="border-t border-gray-200"></div>
            <section aria-labelledby="status-info">
              <h3
                id="status-info"
                className="text-lg font-semibold text-gray-900 mb-4"
              >
                {application.status === "Rejected"
                  ? "Rejection Details"
                  : "Required Documents"}
              </h3>

              {application.rejectionReason && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                  <div className="flex gap-3">
                    <svg
                      className="w-5 h-5 text-red-600 shrink-0 mt-0.5"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                      aria-hidden="true"
                    >
                      <path
                        fillRule="evenodd"
                        d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <div>
                      <p className="text-sm font-medium text-red-800">
                        Reason for Rejection
                      </p>
                      <p className="text-sm text-red-700 mt-1">
                        {application.rejectionReason}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {application.documentsRequired &&
                application.documentsRequired.length > 0 && (
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <div className="flex gap-3">
                      <svg
                        className="w-5 h-5 text-blue-600 shrink-0 mt-0.5"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                        aria-hidden="true"
                      >
                        <path
                          fillRule="evenodd"
                          d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                          clipRule="evenodd"
                        />
                      </svg>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-blue-800 mb-2">
                          Please submit the following documents:
                        </p>
                        <ul className="space-y-1" role="list">
                          {application.documentsRequired.map((doc, index) => (
                            <li
                              key={index}
                              className="text-sm text-blue-700 flex items-start gap-2"
                            >
                              <span className="text-blue-600 mt-1">•</span>
                              <span>{doc}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                )}
            </section>
          </>
        )}

        {/* Contact Information */}
        {application.loanOfficerContact && (
          <>
            <div className="border-t border-gray-200"></div>
            <section aria-labelledby="contact-info">
              <h3
                id="contact-info"
                className="text-lg font-semibold text-gray-900 mb-4"
              >
                Need Help?
              </h3>
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-sm text-gray-600 mb-2">
                  Contact your loan officer for any questions:
                </p>
                <a
                  href={`mailto:${application.loanOfficerContact}`}
                  className="text-base font-medium text-blue-600 hover:text-blue-700 hover:underline focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 rounded"
                >
                  {application.loanOfficerContact}
                </a>
              </div>
            </section>
          </>
        )}
      </div>
    </div>
  );
}
