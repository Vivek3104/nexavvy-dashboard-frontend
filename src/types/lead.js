/**
 * @typedef {'pending' | 'contacted' | 'converted' | 'rejected'} LeadStatus
 */

/**
 * @typedef {Object} Lead
 * @property {string} id - Lead unique identifier
 * @property {Date} date - Lead submission date (auto-generated)
 * @property {string} name - Lead contact name
 * @property {string} mobile - Lead mobile number
 * @property {string} city - Lead city
 * @property {string} businessName - Lead business name
 * @property {LeadStatus} status - Lead current status
 * @property {boolean} activeClient - Whether lead is an active client
 * @property {string} email - Lead email address
 * @property {string} businessType - Type of business
 * @property {string} [website] - Lead website URL (optional)
 * @property {string} productServices - Products or services description
 * @property {string} partnerId - ID of partner who submitted the lead
 * @property {string} [partnerName] - Name of partner who submitted the lead
 * @property {Date} [updatedAt] - Last update date
 */

export const LeadStatus = {
    PENDING: 'pending',
    CONTACTED: 'contacted',
    CONVERTED: 'converted',
    REJECTED: 'rejected',
};

export const LeadStatusLabels = {
    pending: 'Pending',
    contacted: 'Contacted',
    converted: 'Converted',
    rejected: 'Rejected',
};

export const LeadStatusColors = {
    pending: 'bg-yellow-500',
    contacted: 'bg-blue-500',
    converted: 'bg-green-500',
    rejected: 'bg-red-500',
};
