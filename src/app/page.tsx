"use client";

import { useState } from "react";
import SearchForm from "@/components/SearchForm";
import StatusCard from "@/components/StatusCard";
import ErrorMessage from "@/components/ErrorMessage";
import { LoanApplication } from "@/lib/types";
import { findLoanApplication } from "@/lib/mockData";

export default function Home() {
  const [searchResult, setSearchResult] = useState<LoanApplication | null>(
    null,
  );
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<{
    title: string;
    message: string;
  } | null>(null);

  const handleSearch = async (
    searchType: "phone" | "applicationId",
    searchValue: string,
  ) => {
    setIsLoading(true);
    setError(null);
    setSearchResult(null);

    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 800));

    try {
      const result = findLoanApplication(searchValue, searchType);

      if (result) {
        setSearchResult(result);
      } else {
        setError({
          title: "Application Not Found",
          message:
            searchType === "phone"
              ? `No loan application found for phone number ${searchValue}. Please verify your phone number and try again.`
              : `No loan application found for application ID "${searchValue}". Please verify your application ID and try again.`,
        });
      }
    } catch (err) {
      setError({
        title: "Search Failed",
        message:
          "An unexpected error occurred while searching for your application. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleDismissError = () => {
    setError(null);
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 via-white to-gray-50">
      {/* Skip to main content link for accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-blue-600 text-white px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 z-50"
      >
        Skip to main content
      </a>

      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-3">
            <svg
              className="w-8 h-8 text-blue-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <h1 className="text-xl font-bold text-gray-900">LoanTracker</h1>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main
        id="main-content"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12"
        role="main"
      >
        <div className="space-y-8">
          {/* Search Form */}
          <SearchForm onSearch={handleSearch} isLoading={isLoading} />

          {/* Results Section */}
          {searchResult && (
            <div className="animate-fadeIn">
              <StatusCard application={searchResult} />
            </div>
          )}

          {/* Error Message */}
          {error && (
            <ErrorMessage
              type="info"
              title={error.title}
              message={error.message}
              onDismiss={handleDismissError}
            />
          )}

          {/* Information Section - Shown when no search has been performed */}
          {!searchResult && !error && !isLoading && (
            <div className="max-w-2xl mx-auto">
              <div className="bg-white rounded-2xl shadow-md p-8 border border-gray-200">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">
                  How to Check Your Loan Status
                </h2>
                <div className="space-y-4 text-gray-700">
                  <div className="flex items-start gap-3">
                    <div className="shrink-0 w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-semibold">
                      1
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">
                        Choose your search method
                      </p>
                      <p className="text-sm text-gray-600 mt-1">
                        Select whether you want to search by phone number or
                        application ID
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="shrink-0 w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-semibold">
                      2
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">
                        Enter your details
                      </p>
                      <p className="text-sm text-gray-600 mt-1">
                        Type in your 10-digit phone number or your application
                        ID (e.g., LN-A12B3C)
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="shrink-0 w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-semibold">
                      3
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">
                        View your status
                      </p>
                      <p className="text-sm text-gray-600 mt-1">
                        See your loan application status and all relevant
                        details instantly
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t border-gray-200">
                  <p className="text-sm text-gray-600">
                    <strong className="text-gray-900">Need help?</strong> If you
                    cannot find your application, please contact our customer
                    support team.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-sm text-gray-600">
            <p>&copy; 2025 LoanTracker. All rights reserved.</p>
            <p className="mt-2">
              For support, contact us at{" "}
              <a
                href="mailto:support@loantracker.com"
                className="text-blue-600 hover:text-blue-700 hover:underline focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 rounded"
              >
                support@loantracker.com
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
