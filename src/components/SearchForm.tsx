"use client";

import { useState, ChangeEvent, FormEvent } from "react";
import {
  validatePhoneNumber,
  validateApplicationId,
  filterNumericInput,
  ValidationResult,
} from "@/lib/validation";

interface SearchFormProps {
  onSearch: (
    searchType: "phone" | "applicationId",
    searchValue: string,
  ) => void;
  isLoading: boolean;
}

export default function SearchForm({ onSearch, isLoading }: SearchFormProps) {
  const [searchType, setSearchType] = useState<"phone" | "applicationId">(
    "phone",
  );
  const [searchValue, setSearchValue] = useState("");
  const [validationError, setValidationError] = useState<string>("");
  const [touched, setTouched] = useState(false);

  const handleSearchTypeChange = (type: "phone" | "applicationId") => {
    setSearchType(type);
    setSearchValue("");
    setValidationError("");
    setTouched(false);
  };

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value;

    // For phone numbers, filter out non-numeric characters
    if (searchType === "phone") {
      value = filterNumericInput(value);
      // Limit to 10 digits
      if (value.length > 10) {
        value = value.slice(0, 10);
      }
    }

    setSearchValue(value);

    // Clear validation error when user starts typing
    if (validationError && touched) {
      setValidationError("");
    }
  };

  const handleBlur = () => {
    setTouched(true);
    validateInput();
  };

  const validateInput = (): boolean => {
    let result: ValidationResult;

    if (searchType === "phone") {
      result = validatePhoneNumber(searchValue);
    } else {
      result = validateApplicationId(searchValue);
    }

    if (!result.isValid && result.error) {
      setValidationError(result.error);
      return false;
    }

    setValidationError("");
    return true;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setTouched(true);

    if (validateInput()) {
      onSearch(searchType, searchValue);
    }
  };

  const isFormValid = searchValue.length > 0 && !validationError;

  return (
    <div className="w-full max-w-2xl mx-auto bg-white rounded-2xl shadow-lg p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Check Your Loan Status
        </h1>
        <p className="text-gray-600">
          Enter your phone number or application ID to view your loan
          application status
        </p>
      </div>

      {/* Search Type Selection */}
      <div
        className="mb-6"
        role="radiogroup"
        aria-label="Search type selection"
      >
        <label className="block text-sm font-medium text-gray-700 mb-3">
          Search By
        </label>
        <div className="flex gap-4">
          <button
            type="button"
            onClick={() => handleSearchTypeChange("phone")}
            className={`flex-1 py-3 px-4 rounded-lg font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 ${
              searchType === "phone"
                ? "bg-blue-600 text-white shadow-md"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
            role="radio"
            aria-checked={searchType === "phone"}
          >
            Phone Number
          </button>
          <button
            type="button"
            onClick={() => handleSearchTypeChange("applicationId")}
            className={`flex-1 py-3 px-4 rounded-lg font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 ${
              searchType === "applicationId"
                ? "bg-blue-600 text-white shadow-md"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
            role="radio"
            aria-checked={searchType === "applicationId"}
          >
            Application ID
          </button>
        </div>
      </div>

      {/* Search Form */}
      <form onSubmit={handleSubmit} noValidate>
        <div className="mb-6">
          <label
            htmlFor="searchInput"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            {searchType === "phone" ? "Phone Number" : "Application ID"}
          </label>
          <input
            id="searchInput"
            type={searchType === "phone" ? "tel" : "text"}
            value={searchValue}
            onChange={handleInputChange}
            onBlur={handleBlur}
            placeholder={
              searchType === "phone"
                ? "Enter 10-digit phone number (e.g., 0712345678)"
                : "Enter application ID (e.g., LN-A12B3C)"
            }
            className={`w-full px-4 py-3 border rounded-lg text-gray-900 placeholder-gray-400 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              touched && validationError
                ? "border-red-500 focus:ring-red-500"
                : "border-gray-300"
            }`}
            aria-invalid={touched && !!validationError}
            aria-describedby={validationError ? "error-message" : "input-help"}
            disabled={isLoading}
            autoComplete="off"
            inputMode={searchType === "phone" ? "numeric" : "text"}
          />

          {/* Helper Text */}
          {!validationError && (
            <p id="input-help" className="mt-2 text-sm text-gray-500">
              {searchType === "phone"
                ? "Enter your 10-digit phone number starting with 0 or 1"
                : "Enter your application ID (minimum 5 characters)"}
            </p>
          )}

          {/* Error Message */}
          {touched && validationError && (
            <p
              id="error-message"
              className="mt-2 text-sm text-red-600 flex items-center gap-1"
              role="alert"
            >
              <svg
                className="w-4 h-4"
                fill="currentColor"
                viewBox="0 0 20 20"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                  clipRule="evenodd"
                />
              </svg>
              {validationError}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={!isFormValid || isLoading}
          className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors duration-200 flex items-center justify-center gap-2"
          aria-label="Search for loan application"
        >
          {isLoading ? (
            <>
              <svg
                className="animate-spin h-5 w-5 text-white"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                ></circle>
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                ></path>
              </svg>
              Searching...
            </>
          ) : (
            <>
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
              Check Status
            </>
          )}
        </button>
      </form>
    </div>
  );
}
