'use client';

import { useState, useRef, useEffect, forwardRef } from 'react';
import { ChevronDown, Search } from 'lucide-react';

// Comprehensive list of countries with their dial codes
const countries = [
    { code: 'IN', name: 'India', dial: '+91', flag: '🇮🇳' },
    { code: 'US', name: 'United States', dial: '+1', flag: '🇺🇸' },
    { code: 'GB', name: 'United Kingdom', dial: '+44', flag: '🇬🇧' },
    { code: 'CA', name: 'Canada', dial: '+1', flag: '🇨🇦' },
    { code: 'AU', name: 'Australia', dial: '+61', flag: '🇦🇺' },
    { code: 'AE', name: 'United Arab Emirates', dial: '+971', flag: '🇦🇪' },
    { code: 'SA', name: 'Saudi Arabia', dial: '+966', flag: '🇸🇦' },
    { code: 'SG', name: 'Singapore', dial: '+65', flag: '🇸🇬' },
    { code: 'MY', name: 'Malaysia', dial: '+60', flag: '🇲🇾' },
    { code: 'PK', name: 'Pakistan', dial: '+92', flag: '🇵🇰' },
    { code: 'BD', name: 'Bangladesh', dial: '+880', flag: '🇧🇩' },
    { code: 'LK', name: 'Sri Lanka', dial: '+94', flag: '🇱🇰' },
    { code: 'NP', name: 'Nepal', dial: '+977', flag: '🇳🇵' },
    { code: 'AF', name: 'Afghanistan', dial: '+93', flag: '🇦🇫' },
    { code: 'CN', name: 'China', dial: '+86', flag: '🇨🇳' },
    { code: 'JP', name: 'Japan', dial: '+81', flag: '🇯🇵' },
    { code: 'KR', name: 'South Korea', dial: '+82', flag: '🇰🇷' },
    { code: 'TH', name: 'Thailand', dial: '+66', flag: '🇹🇭' },
    { code: 'VN', name: 'Vietnam', dial: '+84', flag: '🇻🇳' },
    { code: 'ID', name: 'Indonesia', dial: '+62', flag: '🇮🇩' },
    { code: 'PH', name: 'Philippines', dial: '+63', flag: '🇵🇭' },
    { code: 'DE', name: 'Germany', dial: '+49', flag: '🇩🇪' },
    { code: 'FR', name: 'France', dial: '+33', flag: '🇫🇷' },
    { code: 'IT', name: 'Italy', dial: '+39', flag: '🇮🇹' },
    { code: 'ES', name: 'Spain', dial: '+34', flag: '🇪🇸' },
    { code: 'NL', name: 'Netherlands', dial: '+31', flag: '🇳🇱' },
    { code: 'BE', name: 'Belgium', dial: '+32', flag: '🇧🇪' },
    { code: 'CH', name: 'Switzerland', dial: '+41', flag: '🇨🇭' },
    { code: 'AT', name: 'Austria', dial: '+43', flag: '🇦🇹' },
    { code: 'SE', name: 'Sweden', dial: '+46', flag: '🇸🇪' },
    { code: 'NO', name: 'Norway', dial: '+47', flag: '🇳🇴' },
    { code: 'DK', name: 'Denmark', dial: '+45', flag: '🇩🇰' },
    { code: 'FI', name: 'Finland', dial: '+358', flag: '🇫🇮' },
    { code: 'PL', name: 'Poland', dial: '+48', flag: '🇵🇱' },
    { code: 'RU', name: 'Russia', dial: '+7', flag: '🇷🇺' },
    { code: 'BR', name: 'Brazil', dial: '+55', flag: '🇧🇷' },
    { code: 'MX', name: 'Mexico', dial: '+52', flag: '🇲🇽' },
    { code: 'AR', name: 'Argentina', dial: '+54', flag: '🇦🇷' },
    { code: 'CL', name: 'Chile', dial: '+56', flag: '🇨🇱' },
    { code: 'CO', name: 'Colombia', dial: '+57', flag: '🇨🇴' },
    { code: 'ZA', name: 'South Africa', dial: '+27', flag: '🇿🇦' },
    { code: 'NG', name: 'Nigeria', dial: '+234', flag: '🇳🇬' },
    { code: 'KE', name: 'Kenya', dial: '+254', flag: '🇰🇪' },
    { code: 'EG', name: 'Egypt', dial: '+20', flag: '🇪🇬' },
    { code: 'MA', name: 'Morocco', dial: '+212', flag: '🇲🇦' },
    { code: 'TR', name: 'Turkey', dial: '+90', flag: '🇹🇷' },
    { code: 'IL', name: 'Israel', dial: '+972', flag: '🇮🇱' },
    { code: 'QA', name: 'Qatar', dial: '+974', flag: '🇶🇦' },
    { code: 'KW', name: 'Kuwait', dial: '+965', flag: '🇰🇼' },
    { code: 'OM', name: 'Oman', dial: '+968', flag: '🇴🇲' },
    { code: 'BH', name: 'Bahrain', dial: '+973', flag: '🇧🇭' },
    { code: 'NZ', name: 'New Zealand', dial: '+64', flag: '🇳🇿' },
    { code: 'IE', name: 'Ireland', dial: '+353', flag: '🇮🇪' },
    { code: 'PT', name: 'Portugal', dial: '+351', flag: '🇵🇹' },
    { code: 'GR', name: 'Greece', dial: '+30', flag: '🇬🇷' },
    { code: 'CZ', name: 'Czech Republic', dial: '+420', flag: '🇨🇿' },
    { code: 'HU', name: 'Hungary', dial: '+36', flag: '🇭🇺' },
    { code: 'RO', name: 'Romania', dial: '+40', flag: '🇷🇴' },
    { code: 'UA', name: 'Ukraine', dial: '+380', flag: '🇺🇦' },
];

const PhoneInput = forwardRef(({ label, value, onChange, error, required, placeholder, className = '', ...props }, ref) => {
    const [selectedCountry, setSelectedCountry] = useState(countries[0]); // Default to India
    const [phoneNumber, setPhoneNumber] = useState('');
    const [isOpen, setIsOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const dropdownRef = useRef(null);

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsOpen(false);
                setSearchQuery('');
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    // Parse initial value if provided
    useEffect(() => {
        if (value && typeof value === 'string' && value.startsWith('+')) {
            // Find matching country code (longest first to avoid +1 matching +1242)
            const sortedCountries = [...countries].sort((a, b) => b.dial.length - a.dial.length);
            const matchedCountry = sortedCountries.find(c => value.startsWith(c.dial));
            if (matchedCountry) {
                setSelectedCountry(matchedCountry);
                setPhoneNumber(value.substring(matchedCountry.dial.length));
            } else {
                setPhoneNumber(value);
            }
        } else if (value) {
            setPhoneNumber(value);
        }
    }, [value]);

    const handlePhoneChange = (e) => {
        const newPhone = e.target.value.replace(/[^\d]/g, ''); // Only allow digits
        setPhoneNumber(newPhone);

        // Combine country code and phone number
        const fullNumber = selectedCountry.dial + newPhone;
        if (onChange) {
            onChange({ target: { name: props.name, value: fullNumber } });
        }
    };

    const handleCountrySelect = (country) => {
        setSelectedCountry(country);
        setIsOpen(false);
        setSearchQuery('');

        // Update the full number with new country code
        const fullNumber = country.dial + phoneNumber;
        if (onChange) {
            onChange({ target: { name: props.name, value: fullNumber } });
        }
    };

    const filteredCountries = countries.filter(country =>
        country.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        country.dial.includes(searchQuery) ||
        country.code.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className={`space-y-2 ${className}`}>
            {label && (
                <label className="block text-sm font-medium text-gray-300">
                    {label}
                    {required && <span className="text-red-500 ml-1">*</span>}
                </label>
            )}

            <div className="flex gap-2 items-stretch">
                {/* Country Code Selector */}
                <div className="relative" ref={dropdownRef}>
                    <button
                        type="button"
                        onClick={() => setIsOpen(!isOpen)}
                        className="h-full flex items-center gap-2 px-3 py-2.5 bg-nexavvy-dark-card border border-nexavvy-cyan/30 rounded-lg hover:border-nexavvy-cyan transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-nexavvy-cyan focus:border-transparent min-w-[110px]"
                    >
                        <span className="text-xl leading-none">{selectedCountry.flag}</span>
                        <span className="text-gray-300 text-sm font-medium">{selectedCountry.dial}</span>
                        <ChevronDown size={14} className={`text-gray-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                    </button>

                    {/* Dropdown */}
                    {isOpen && (
                        <div className="absolute z-50 mt-2 w-80 bg-nexavvy-dark-secondary border border-gray-700 rounded-lg shadow-xl max-h-96 overflow-hidden">
                            {/* Search */}
                            <div className="p-3 border-b border-gray-700">
                                <div className="relative">
                                    <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                                    <input
                                        type="text"
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                        placeholder="Search country..."
                                        className="w-full pl-10 pr-4 py-2 bg-nexavvy-dark-primary border border-gray-700 rounded-lg text-gray-300 text-sm focus:outline-none focus:border-nexavvy-cyan"
                                        autoFocus
                                    />
                                </div>
                            </div>

                            {/* Country List */}
                            <div className="overflow-y-auto max-h-80 custom-scrollbar">
                                {filteredCountries.length > 0 ? (
                                    filteredCountries.map((country) => (
                                        <button
                                            key={country.code}
                                            type="button"
                                            onClick={() => handleCountrySelect(country)}
                                            className={`w-full flex items-center gap-3 px-4 py-3 hover:bg-nexavvy-dark-primary transition-colors ${selectedCountry.code === country.code ? 'bg-nexavvy-dark-primary' : ''
                                                }`}
                                        >
                                            <span className="text-2xl">{country.flag}</span>
                                            <div className="flex-1 text-left">
                                                <div className="text-gray-300 text-sm">{country.name}</div>
                                                <div className="text-gray-500 text-xs">{country.code}</div>
                                            </div>
                                            <span className="text-nexavvy-cyan text-sm font-medium">{country.dial}</span>
                                        </button>
                                    ))
                                ) : (
                                    <div className="px-4 py-8 text-center text-gray-500 text-sm">
                                        No countries found
                                    </div>
                                )}
                            </div>
                        </div>
                    )}
                </div>

                {/* Phone Number Input */}
                <div className="flex-1">
                    <input
                        ref={ref}
                        type="tel"
                        value={phoneNumber}
                        onChange={handlePhoneChange}
                        placeholder={placeholder || '9876543210'}
                        required={required}
                        className={`w-full px-4 py-2.5 bg-nexavvy-dark-card border rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-nexavvy-cyan focus:border-transparent transition-all duration-200 ${error ? 'border-red-500' : 'border-nexavvy-cyan/30'
                            }`}
                        {...props}
                    />
                </div>
            </div>

            {error && (
                <p className="text-red-500 text-sm mt-1">{error}</p>
            )}
        </div>
    );
});

PhoneInput.displayName = 'PhoneInput';

export default PhoneInput;
