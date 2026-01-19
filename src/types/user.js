/**
 * @typedef {'partner' | 'admin'} UserRole
 */

/**
 * @typedef {Object} User
 * @property {string} id - User unique identifier
 * @property {string} name - User full name
 * @property {string} email - User email address
 * @property {UserRole} role - User role (partner or admin)
 * @property {string} [phone] - User phone number
 * @property {string} [avatar] - User avatar URL
 * @property {Date} createdAt - Account creation date
 */

export const UserRoles = {
    PARTNER: 'partner',
    ADMIN: 'admin',
};
