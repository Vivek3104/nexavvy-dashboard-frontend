'use client';

export default function StepIndicator({ currentStep, totalSteps = 3 }) {
    const steps = [
        { number: 1, label: 'Basic Info' },
        { number: 2, label: 'Personal Details' },
        { number: 3, label: 'KYC & Bank' },
    ];

    return (
        <div className="mb-8">
            <div className="flex items-center justify-between">
                {steps.map((step, index) => (
                    <div key={step.number} className="flex items-center flex-1">
                        {/* Step Circle */}
                        <div className="flex flex-col items-center">
                            <div
                                className={`w-12 h-12 rounded-full flex items-center justify-center font-bold transition-all ${step.number < currentStep
                                        ? 'bg-nexavvy-green text-white'
                                        : step.number === currentStep
                                            ? 'bg-gradient-nexavvy text-white shadow-lg'
                                            : 'bg-nexavvy-dark-secondary text-gray-500 border-2 border-nexavvy-cyan/30'
                                    }`}
                            >
                                {step.number < currentStep ? '✓' : step.number}
                            </div>
                            <p
                                className={`text-sm mt-2 font-medium ${step.number === currentStep ? 'text-white' : 'text-gray-500'
                                    }`}
                            >
                                {step.label}
                            </p>
                        </div>

                        {/* Connector Line */}
                        {index < steps.length - 1 && (
                            <div className="flex-1 h-1 mx-4 relative top-[-20px]">
                                <div
                                    className={`h-full rounded transition-all ${step.number < currentStep
                                            ? 'bg-nexavvy-green'
                                            : 'bg-nexavvy-dark-secondary'
                                        }`}
                                />
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}
