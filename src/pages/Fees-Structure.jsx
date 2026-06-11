import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Breadcrumb from '../components/Breadcrumb';
import CTA from '../components/CTA';

gsap.registerPlugin(ScrollTrigger);

const FeesStructure = () => {
    const regularRef = useRef(null);
    const executiveRef = useRef(null);
    const hostelRef = useRef(null);

    // Regular Programs Data (from image)
    const regularPrograms = [
        { sl: 1, program: "Post Graduate Diploma in Management (Marketing) / HRM / Hospital Administration & Healthcare Management", code: "PGDM", intake: 120, duration: "2 yrs", grossFee: "5,95,000", scholarship: "50,000", admissionFee: "50,000", atAdmission: "1,47,500", inst1: "1,47,500", inst2: "1,00,000", inst3: "1,00,000", netFee: "5,45,000" },
        { sl: 2, program: "PGDM – Business Analytics", code: "PGDM-BA", intake: 60, duration: "2 yrs", grossFee: "5,95,000", scholarship: "50,000", admissionFee: "50,000", atAdmission: "1,47,500", inst1: "1,47,500", inst2: "1,00,000", inst3: "1,00,000", netFee: "5,45,000" },
        { sl: 3, program: "PGDM – Artificial Intelligence & Data Science", code: "PGDM-AIADS", intake: 60, duration: "2 yrs", grossFee: "5,95,000", scholarship: "50,000", admissionFee: "50,000", atAdmission: "1,47,500", inst1: "1,47,500", inst2: "1,00,000", inst3: "1,00,000", netFee: "5,45,000" },
        { sl: 4, program: "PGDM – Fintech", code: "PGDM-FNT", intake: 60, duration: "2 yrs", grossFee: "5,95,000", scholarship: "50,000", admissionFee: "50,000", atAdmission: "1,47,500", inst1: "1,47,500", inst2: "1,00,000", inst3: "1,00,000", netFee: "5,45,000" },
        { sl: 5, program: "PGDM – Innovation, Entrepreneurship, and Venture Development", code: "PGDM-IEV", intake: 60, duration: "2 yrs", grossFee: "5,95,000", scholarship: "50,000", admissionFee: "50,000", atAdmission: "1,47,500", inst1: "1,47,500", inst2: "1,00,000", inst3: "1,00,000", netFee: "5,45,000" },
        { sl: 6, program: "MBA (GLOBAL) in Collaboration with Leeds Beckett University / Cardiff Metropolitan University, UK", code: "MBA (Global)", intake: 60, duration: "1 yr India + 1 yr UK", grossFee: "3,65,600 + GBP 12,000-18,000", scholarship: "-", admissionFee: "-", atAdmission: "-", inst1: "-", inst2: "-", inst3: "-", netFee: "-" },
    ];

    // Executive Programs Data (from image)
    const executivePrograms = [
        { sl: 1, program: "PGDM – Business Analytics", code: "PGDM-BA", intake: 30, duration: "18-24", admissionFee: "15,000", programFee: "93,000", totalPayable: "1,08,000", bookingFee: "15,000", installment: "9,300", noOfEMI: "10" },
        { sl: 2, program: "PGDM – Artificial Intelligence & Data Science", code: "PGDM-AIADS", intake: 30, duration: "18-24", admissionFee: "15,000", programFee: "93,000", totalPayable: "1,08,000", bookingFee: "15,000", installment: "9,300", noOfEMI: "10" },
        { sl: 3, program: "PGDM – Fintech", code: "PGDM-FNT", intake: 30, duration: "18-24", admissionFee: "15,000", programFee: "93,000", totalPayable: "1,08,000", bookingFee: "15,000", installment: "9,300", noOfEMI: "10" },
        { sl: 4, program: "PGDM – Hospital Administration & Healthcare Management", code: "PGDM-HAHM", intake: 30, duration: "18-24", admissionFee: "15,000", programFee: "93,000", totalPayable: "1,08,000", bookingFee: "15,000", installment: "9,300", noOfEMI: "10" },
        { sl: 5, program: "PGDM – Operation Management", code: "PGDM-OM", intake: 30, duration: "18-24", admissionFee: "15,000", programFee: "93,000", totalPayable: "1,08,000", bookingFee: "15,000", installment: "9,300", noOfEMI: "10" },
        { sl: 6, program: "PGDM – Logistics and Supply Chain Management", code: "PGDM-LSC", intake: 30, duration: "18-24", admissionFee: "15,000", programFee: "93,000", totalPayable: "1,08,000", bookingFee: "15,000", installment: "9,300", noOfEMI: "10" },
        { sl: 7, program: "PGDM – Agri Business Management", code: "PGDM-AB", intake: 30, duration: "18-24", admissionFee: "15,000", programFee: "93,000", totalPayable: "1,08,000", bookingFee: "15,000", installment: "9,300", noOfEMI: "10" },
        { sl: 8, program: "PGDM – Marketing / Finance / Human Resource", code: "PGDM-MF/HR", intake: 30, duration: "18-24", admissionFee: "15,000", programFee: "93,000", totalPayable: "1,08,000", bookingFee: "15,000", installment: "9,300", noOfEMI: "10" },
    ];

    // Hostel Charges Data (from image)
    const hostelCharges = [
        { roomType: "AC Room Single Occupancy", lodgingFee: "12,000", foodNonVeg: "3,500", foodVeg: "3,000" },
        { roomType: "AC Room Twin Occupancy", lodgingFee: "9,000", foodNonVeg: "3,500", foodVeg: "3,000" },
        { roomType: "AC Room Triple Occupancy", lodgingFee: "7,500", foodNonVeg: "3,500", foodVeg: "3,000" },
        { roomType: "Non-AC Room Single Occupancy", lodgingFee: "5,000", foodNonVeg: "3,500", foodVeg: "3,000" },
        { roomType: "Non-AC Room Twin Occupancy", lodgingFee: "7,000", foodNonVeg: "3,500", foodVeg: "3,000" },
        { roomType: "Non-AC Room Triple Occupancy", lodgingFee: "6,000", foodNonVeg: "3,500", foodVeg: "3,000" },
    ];

    const pgCharges = [
        { roomType: "AC Room Twin Occupancy", charges: "12,000" },
        { roomType: "AC Room Triple Occupancy", charges: "10,000" },
        { roomType: "Non-AC Room Single Occupancy", charges: "11,000" },
        { roomType: "Non-AC Room Twin Occupancy", charges: "9,000" },
        { roomType: "Non-AC Room Triple Occupancy", charges: "7,500" },
    ];

    // GSAP Animations
    useEffect(() => {
        gsap.fromTo('.regular-table', { opacity: 0, y: 40 }, {
            opacity: 1, y: 0, duration: 0.8,
            scrollTrigger: { trigger: regularRef.current, start: 'top 80%', toggleActions: 'play none none reverse' }
        });
        gsap.fromTo('.executive-table', { opacity: 0, y: 40 }, {
            opacity: 1, y: 0, duration: 0.8,
            scrollTrigger: { trigger: executiveRef.current, start: 'top 80%', toggleActions: 'play none none reverse' }
        });
        gsap.fromTo('.hostel-table', { opacity: 0, y: 40 }, {
            opacity: 1, y: 0, duration: 0.8,
            scrollTrigger: { trigger: hostelRef.current, start: 'top 80%', toggleActions: 'play none none reverse' }
        });
    }, []);

    return (
        <div className="bg-white overflow-hidden">
            <Breadcrumb
                pages={[{ name: 'Fees Structure' }]}
                title="Fees Structure 2026-27"
                subtitle="Transparent fee structure with flexible payment options and scholarship opportunities"
            />

            {/* Regular Programs Section */}
            <section ref={regularRef} className="py-16 bg-gradient-to-br from-white to-amber-50/20">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-10">
                        <div className="inline-flex items-center gap-2 bg-amber-100 px-4 py-2 rounded-full mb-4">
                            <i className="fas fa-graduation-cap text-amber-600 text-xs"></i>
                            <span className="text-amber-600 text-xs font-medium tracking-wide">REGULAR PROGRAMS</span>
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Regular Programs Fee Structure</h2>
                        <p className="text-gray-500 max-w-2xl mx-auto mt-4">Session 2026-2027</p>
                    </div>

                    <div className="regular-table overflow-x-auto">
                        <table className="w-full bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100">
                            <thead className="bg-amber-600 text-white">
                                <tr>
                                    <th className="p-3 text-left text-sm">SL</th>
                                    <th className="p-3 text-left text-sm">Program</th>
                                    <th className="p-3 text-left text-sm">Code</th>
                                    <th className="p-3 text-left text-sm">Intake</th>
                                    <th className="p-3 text-left text-sm">Duration</th>
                                    <th className="p-3 text-left text-sm">Gross Fee (INR)</th>
                                    <th className="p-3 text-left text-sm">Scholarship</th>
                                    <th className="p-3 text-left text-sm">Net Fee</th>
                                </tr>
                            </thead>
                            <tbody>
                                {regularPrograms.map((program, idx) => (
                                    <tr key={idx} className="border-b border-gray-100 hover:bg-amber-50/30 transition">
                                        <td className="p-3 text-sm text-gray-600">{program.sl}</td>
                                        <td className="p-3 text-sm text-gray-800">{program.program}</td>
                                        <td className="p-3 text-sm text-gray-600">{program.code}</td>
                                        <td className="p-3 text-sm text-gray-600">{program.intake}</td>
                                        <td className="p-3 text-sm text-gray-600">{program.duration}</td>
                                        <td className="p-3 text-sm text-gray-800 font-semibold">₹{program.grossFee}</td>
                                        <td className="p-3 text-sm text-green-600 font-semibold">₹{program.scholarship}</td>
                                        <td className="p-3 text-sm text-amber-600 font-bold">₹{program.netFee}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* Notes */}
                    <div className="mt-6 p-4 bg-amber-50 rounded-xl border border-amber-100">
                        <h4 className="font-semibold text-amber-800 mb-2">Note:</h4>
                        <ul className="space-y-1 text-sm text-gray-600">
                            <li>• AICTE Application, Development & Registration Fee (One Time) to be paid at the time of Admission.</li>
                            <li>• Exam Fee to be paid during each semester.</li>
                            <li>• One Time Uniform Charges of Rs. 18,000/- to be paid at the time of Admission.</li>
                            <li>• One Time Sports & Cultural Fees Rs. 2,000/- to be paid at the time of Admission.</li>
                            <li>• Caution Money of ₹500/- is refundable upon completion of the course.</li>
                        </ul>
                    </div>
                </div>
            </section>

            {/* Executive Programs Section */}
            <section ref={executiveRef} className="py-16 bg-white">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-10">
                        <div className="inline-flex items-center gap-2 bg-amber-100 px-4 py-2 rounded-full mb-4">
                            <i className="fas fa-briefcase text-amber-600 text-xs"></i>
                            <span className="text-amber-600 text-xs font-medium tracking-wide">EXECUTIVE PROGRAMS</span>
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Executive Programs Fee Structure</h2>
                        <p className="text-gray-500 max-w-2xl mx-auto mt-4">With No Cost EMI Options</p>
                    </div>

                    <div className="executive-table overflow-x-auto">
                        <table className="w-full bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100">
                            <thead className="bg-amber-600 text-white">
                                <tr>
                                    <th className="p-3 text-left text-sm">SL</th>
                                    <th className="p-3 text-left text-sm">Program</th>
                                    <th className="p-3 text-left text-sm">Code</th>
                                    <th className="p-3 text-left text-sm">Duration (Months)</th>
                                    <th className="p-3 text-left text-sm">Total Payable</th>
                                    <th className="p-3 text-left text-sm">Booking Fee</th>
                                    <th className="p-3 text-left text-sm">EMI (10 Months)</th>
                                </tr>
                            </thead>
                            <tbody>
                                {executivePrograms.map((program, idx) => (
                                    <tr key={idx} className="border-b border-gray-100 hover:bg-amber-50/30 transition">
                                        <td className="p-3 text-sm text-gray-600">{program.sl}</td>
                                        <td className="p-3 text-sm text-gray-800">{program.program}</td>
                                        <td className="p-3 text-sm text-gray-600">{program.code}</td>
                                        <td className="p-3 text-sm text-gray-600">{program.duration}</td>
                                        <td className="p-3 text-sm text-amber-600 font-bold">₹{program.totalPayable}</td>
                                        <td className="p-3 text-sm text-gray-600">₹{program.bookingFee}</td>
                                        <td className="p-3 text-sm text-gray-800">₹{program.installment}/month</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <div className="mt-6 p-4 bg-blue-50 rounded-xl border border-blue-100">
                        <h4 className="font-semibold text-blue-800 mb-2">Note:</h4>
                        <ul className="space-y-1 text-sm text-gray-600">
                            <li>• EMI facility is provided through a loan by a third-party loan provider. Loan processing fee of Rs 1,500/- applicable.</li>
                            <li>• University Application, Registration and Examination Charges as per University norms.</li>
                        </ul>
                    </div>
                </div>
            </section>

            {/* Hostel & Accommodation Section */}
            <section ref={hostelRef} className="py-16 bg-gradient-to-br from-gray-50 to-amber-50/20">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-10">
                        <div className="inline-flex items-center gap-2 bg-amber-100 px-4 py-2 rounded-full mb-4">
                            <i className="fas fa-bed text-amber-600 text-xs"></i>
                            <span className="text-amber-600 text-xs font-medium tracking-wide">ACCOMMODATION</span>
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Hostel & Accommodation Charges</h2>
                        <p className="text-gray-500 max-w-2xl mx-auto mt-4">Session 2026-2027</p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8">
                        {/* Hostel Charges */}
                        <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100">
                            <div className="bg-amber-600 text-white p-4">
                                <h3 className="text-xl font-bold">Hostel Charges</h3>
                                <p className="text-white/80 text-sm">Per Month (Lodging only)</p>
                            </div>
                            <div className="overflow-x-auto">
                                <table className="w-full">
                                    <thead className="bg-gray-50">
                                        <tr>
                                            <th className="p-3 text-left text-sm">Room Type</th>
                                            <th className="p-3 text-left text-sm">Fee (₹)</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {hostelCharges.map((item, idx) => (
                                            <tr key={idx} className="border-b border-gray-100">
                                                <td className="p-3 text-sm text-gray-800">{item.roomType}</td>
                                                <td className="p-3 text-sm text-gray-600">₹{item.lodgingFee}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        {/* PG Charges */}
                        <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100">
                            <div className="bg-amber-600 text-white p-4">
                                <h3 className="text-xl font-bold">Paying Guest Charges</h3>
                                <p className="text-white/80 text-sm">Per Month (Including Fooding)</p>
                            </div>
                            <div className="overflow-x-auto">
                                <table className="w-full">
                                    <thead className="bg-gray-50">
                                        <tr>
                                            <th className="p-3 text-left text-sm">Room Type</th>
                                            <th className="p-3 text-left text-sm">Charges (₹)</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {pgCharges.map((item, idx) => (
                                            <tr key={idx} className="border-b border-gray-100">
                                                <td className="p-3 text-sm text-gray-800">{item.roomType}</td>
                                                <td className="p-3 text-sm text-gray-600">₹{item.charges}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>

                    {/* Fooding Charges */}
                    <div className="mt-6 grid md:grid-cols-2 gap-6">
                        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
                            <h4 className="font-bold text-gray-800 mb-2">🍽️ Fooding Charges (Per Month)</h4>
                            <div className="flex justify-between">
                                <span>Non-Veg Food: ₹3,500/-</span>
                                <span>Veg Food: ₹3,000/-</span>
                            </div>
                        </div>
                        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
                            <h4 className="font-bold text-gray-800 mb-2">📝 Important Notes</h4>
                            <ul className="text-sm text-gray-600 space-y-1">
                                <li>• Hostel Fee to be paid on Yearly Basis in Advance</li>
                                <li>• One-time Refundable Security Deposit: Non-AC: ₹5,000 | AC: ₹10,000</li>
                                <li>• AC Electricity Consumption Charges Extra</li>
                                <li>• Accommodation on first come first serve basis</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* Why IIMST Section */}
            <section className="py-16 bg-white">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-10">
                        <div className="inline-flex items-center gap-2 bg-amber-100 px-4 py-2 rounded-full mb-4">
                            <i className="fas fa-star text-amber-600 text-xs"></i>
                            <span className="text-amber-600 text-xs font-medium tracking-wide">WHY CHOOSE US</span>
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Reasons to Study at IIMST</h2>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                        {[
                            "Course offered through MAKAUT, UM, AMITY, MANIPAL University",
                            "Campus Located at Prime Location (Salt Lake Sector V & New Town)",
                            "Multiple Merit Scholarship",
                            "100% Placement Assistance",
                            "Avail Bank Loan Assistance & Student Credit Card Scheme",
                            "Digital Learning Resources & Book Bank Facility",
                            "Industry Based Training & Compulsory Internship",
                            "Value Added Skill Development Courses"
                        ].map((reason, idx) => (
                            <div key={idx} className="flex items-center gap-2 p-3 bg-amber-50 rounded-lg">
                                <i className="fas fa-check-circle text-amber-600 text-sm"></i>
                                <span className="text-sm text-gray-700">{reason}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Contact Section */}
            <section className="py-16 bg-gradient-to-br from-gray-900 to-gray-800 text-white">
                <div className="container mx-auto px-4 text-center">
                    <h2 className="text-2xl md:text-3xl font-bold mb-4">Need Assistance?</h2>
                    <p className="text-gray-300 mb-6">Contact us for any queries regarding fees, scholarships, or admissions</p>
                    <div className="flex flex-wrap justify-center gap-4">
                        <a href="tel:7605057139" className="px-6 py-3 bg-amber-600 rounded-lg font-semibold hover:bg-amber-700 transition">
                            <i className="fas fa-phone mr-2"></i> 7605057139
                        </a>
                        <a href="tel:7596068788" className="px-6 py-3 bg-amber-600 rounded-lg font-semibold hover:bg-amber-700 transition">
                            <i className="fas fa-phone mr-2"></i> 7596068788
                        </a>
                        <a href="mailto:admission@iimst.ac.in" className="px-6 py-3 border-2 border-amber-600 rounded-lg font-semibold hover:bg-amber-600 transition">
                            <i className="fas fa-envelope mr-2"></i> admission@iimst.ac.in
                        </a>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <CTA
                title="Ready to Begin Your Journey?"
                subtitle="Apply now for the academic session 2026-27"
                buttonText="Apply Now"
                buttonLink="/contact"
                dark={true}
            />
        </div>
    );
};

export default FeesStructure;