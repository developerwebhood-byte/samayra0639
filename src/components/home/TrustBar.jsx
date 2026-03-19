import React from 'react';

const metrics = [
    { value: '100%', label: 'Client-Focused Approach' },
    { value: '24/7', label: 'Security Preparedness' },
    { value: '100%', label: 'Certified Engineers' },
    { value: 'PAN', label: 'India Presence' },
];

const TrustBar = () => {
    return (
        <section id="trust-bar" className="relative z-30 -mt-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div
                className="bg-navy-800 border border-white/5 shadow-xl rounded-lg p-8 lg:p-10 grid grid-cols-2 lg:grid-cols-4 gap-8 divide-y lg:divide-y-0 lg:divide-x divide-white/10"
                style={{ marginTop: '50px' }}
            >
                {metrics.map((metric, index) => (
                    <div key={index} className="text-center p-4">
                        <div className="text-4xl font-heading font-bold text-white mb-1">{metric.value}</div>
                        <div className="text-sm text-teal-400 uppercase tracking-wider font-medium">{metric.label}</div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default TrustBar;
