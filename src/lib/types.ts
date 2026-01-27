export type LoanStatus = "Pending" | "Approved" | "Rejected" | "Under Review";

export interface LoanApplication {
  applicationId: string;
  phoneNumber: string;
  applicantName: string;
  loanAmount: number;
  applicationDate: string;
  status: LoanStatus;
  loanType: string;
  expectedDisbursementDate?: string;
  rejectionReason?: string;
  documentsRequired?: string[];
  loanOfficerContact?: string;
}

export interface SearchFormData {
  searchType: "phone" | "applicationId";
  searchValue: string;
}
