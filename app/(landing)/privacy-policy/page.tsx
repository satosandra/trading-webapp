import { Metadata } from 'next';
import CtaSection from '../reusables/CtaSection';

export const metadata: Metadata = {
    title: 'Privacy Policy - KSBTech | Your Privacy Matters',
    description: 'Read our privacy policy to understand how KSBTech collects, uses, and protects your personal information.',
    keywords: ['privacy policy', 'data protection', 'ksbtech privacy', 'user data'],
};

export default function PrivacyPolicy() {
    return (
        <main className="relative">
            <section className="">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="max-w-5xl mx-auto">
                        {/* Header */}
                        <div className="text-center mb-5 md:mb-10">
                            <h1 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#142035] dark:text-white mb-4">
                                KSBTech Privacy Policy
                            </h1>
                            <p className="text-[#42484D] dark:text-white/60 font-normal text-sm md:text-base">
                                UPDATED LAST: 2/8/2026
                            </p>

							<div className="mt-6 border-b border-[#F0F0F0] dark:border-white/10"></div>
                        </div>

                        {/* Content */}
                        <div className="space-y-8 text-[#42484D] dark:text-white/70 font-normal">

                            {/* Paragraph 1 */}
                            <h2 className='text-lg md:text-4xl font-bold text-[#142035] dark:text-white mb-2'>Overview</h2>
                            <p className="text-sm md:text-base leading-relaxed mb-4">
                             This Privacy Policy applies to all of the products, services and websites offered by KSBDATATECH LTD or its subsidiaries or affiliated companies. In addition, where more detailed information is needed to explain our privacy practices, we post supplementary privacy notices to describe how particular services process personal information. Information we collect and how we use them.
                             We understand that in the course of delivering our numerous products/ services to you via the net, we will come across certain information pertaining to your good self which, to our mind, are purely personal and may even be classified information but for the existing relationship which dictates that you shall either fill them in and/or divulge same in order to be linked to our site. KSBTECH will handle the information in this manner:
                            </p>

                            {/* Paragraph 2 */}
                            <h2 className='text-lg md:text-4xl font-bold text-[#142035] dark:text-white mb-2'>Information you provide</h2>
                            <p className='text-sm md:text-base leading-relaxed mb-4'>
                             When you sign up for any KSBTECH Service or promotion that requires registration, we ask you for personal information (such as your name, email address and an account password). For certain services, such as our payment services, we require your debit or credit card information. We typically do not store this information and when we do, we maintain the data in encrypted form on secure servers. We may combine the information you submit under your account with information from other third parties in order to provide you with a better experience and to improve the quality of our services. For certain services, we may give you the opportunity to opt out of combining such information.
                            </p>

                            {/* Paragraph 3 */}
                             <h2 className='text-lg md:text-4xl font-bold text-[#142035] dark:text-white mb-2'>Log Information</h2>
                             <p className='text-sm md:text-base leading-relaxed mb-4'>
                              When you access KSBTECH, our servers automatically record information that your browser sends whenever you visit a website.
                             </p>

                            {/* Paragraph 4 */}
                            <h2 className='text-lg md:text-4xl font-bold text-[#142035] dark:text-white mb-2'>User communications</h2>
                            <p className='text-sm md:text-base leading-relaxed mb-4'>
                              When you send email or other communications to KSBTECH, we may retain those communications in order to process your inquiries, respond to your requests and improve our services.
                            </p>

                            {/* Paragraph 5 */}
                            <h2 className='text-lg md:text-4xl font-bold text-[#142035] dark:text-white mb-2'>Affiliated sites</h2>
                            <p className='text-sm md:text-base leading-relaxed mb-4'>
                              We offer some of our services in connection with other web sites e.g. Websites of our subsidiaries. Personal information that you provide to those sites may be sent to KSBTECH in order to deliver the service. We process such information in accordance with this Privacy Policy. The affiliated sites may have different privacy practices and we encourage you to read their privacy policies.
                            </p>

                            {/* Paragraph 6 */}
                            <h2 className='text-lg md:text-4xl font-bold text-[#142035] dark:text-white mb-2'>Other sites</h2>
                            <p className='text-sm md:text-base leading-relaxed mb-2'>
                             This Privacy Policy applies to KSBTECH only. We do not exercise control over the sites displayed or linked from within our various services. These other sites may place their own cookies or other files on your computer, collect data or solicit personal information from you. KSBTECH processes personal information for the purposes described in this Privacy Policy and/or the supplementary privacy notices for specific services. In addition to the above, such purposes include: 
                            </p>
                            <ul style={{ listStyleType: 'disc' }} className='text-sm md:text-base mb-4'>
                               <li>Providing our services to users. including the display of customized content.</li>
                               <li>Auditing, research and analysis in order to maintain, protect and improve our services.</li>
                               <li>Ensuring the technical functioning of our network.</li>
                               <li>Developing new services.</li>
                            </ul>

                            {/* Paragraph 7 */}
                            <h2 className='text-lg md:text-4xl font-bold text-[#142035] dark:text-white mb-2'>Data Policy</h2>
                            <p className='text-sm md:text-base leading-relaxed mb-4'>
                              KSBTECH Data Protection Policy refers to our commitment to treat information of employees, customers, stakeholders and other interested parties with the utmost care and confidentiality. With this policy, we ensure that we gather, store and handle data fairly, transparently and with respect towards individual rights.
                            </p>

                            {/* Paragraph 8 */}
                            <h2 className='text-lg md:text-4xl font-bold text-[#142035] dark:text-white mb-2'>Scope</h2>
                            <p className='text-sm md:text-base leading-relaxed mb-4'>
                             This policy refers to all parties (employees, customers, suppliers, Merchants etc.) who provide any amount of information to us. Who is covered under the Data Protection Policy? Employees of our company and its subsidiaries must follow this policy. Contractors, consultants, partners and any other external entity are also covered. Generally, our policy refers to anyone we collaborate with or acts on our behalf and may need occasional access to data.
                            </p>

                            {/* Paragraph 9 */}
                            <h2 className='text-lg md:text-4xl font-bold text-[#142035] dark:text-white mb-2'>Policy elements</h2>
                            <p className='text-sm md:text-base leading-relaxed mb-4'>
                             As part of our operations, we need to obtain and process information. This information includes any offline or online data that makes a person identifiable such as names, addresses, usernames and passwords, digital footprints, photographs, social security numbers, financial data etc. Our company collects this information in a transparent way and only with the full cooperation and knowledge of interested parties. Once this information is available to us, the following rules apply. Our data will be:
                            </p>
                            <ul style={{ listStyleType: 'disc'}} className='text-sm md:text-base'>
                             <li>Accurate and kept up-to-date</li>
                             <li>Collected fairly and for lawful purposes only.</li>
                             <li>Processed by the company within its legal and moral boundaries</li>
                             <li>Protected against any unauthorized or illegal access by internal or external parties</li>
                             <li style={{ listStyleType: 'none'}} className="-ml-4">Our data will be:</li>
                             <li>Communicated informally</li>
                             <li>Stored for more than a specified amount of time</li>
                             <li>Transferred to organizations, states or countries that do not have adequate data protection policies</li>
                             <li>Distributed to any party other than the ones agreed upon by the data's owner (exempting legitimate requests from law enforcement authorities)</li>
                             <li style={{ listStyleType: 'none'}} className='-ml-4'>In addition to ways of handling the data the company has direct obligations towards people to whom the data belongs. Specifically, we must:</li>
                             <li>Let people know which if their data is collected</li>
                             <li>Inform people about how we'll process their data</li>
                             <li>Have provisions in cases of lost, corrupted or compromised data</li>
                             <li>Allow people to request that we modify, erase reduce or correct data contained in our database</li>
                            </ul>

                            {/* Paragraph 10 */}
                            <h2 className='text-lg md:text-4xl font-bold text-[#142035] dark:text-white mb-2'>Action</h2>
                            <ul style={{ listStyleType: 'disc'}} className='text-sm md:text-base mb-4'>
                             <li style={{ listStyleType: 'none'}} className="-ml-4">To exercise data protection, we're committed to:</li>
                              <li>Restrict and monitor access to sensitive data</li>
                              <li>Develop transparent data collection procedures</li>
                              <li>Train employees in online privacy and security measures</li>
                              <li>Build secure networks to protect online data from cyberattacks</li>
                              <li>Include contact clauses or communicate statements on how we handle data</li>
                              <li>Establish data protection practices (document shredding, secure locks, data encryption, frequent backups, access authorization etc).</li>
                            </ul>

                            {/* Paragraph 11 */}
                            <h2 className="text-lg md:text-4xl font-bold text-[#142035] dark:text-white mb-2">Account Information</h2>
                            <ul style={{ listStyleType: 'disc'}} className='text-sm md:text-base mb-4'>
                                <li style={{ listStyleType: 'none'}} className="-ml-4"> You may at any time review or change the information in your account or termnate your account by:</li>
                                <li>Logging into your account settings and updating your account</li>
                                <li>Contacting us using the contact information provided below;</li>
                                <li style={{ listStyleType: 'none'}} className='-ml-4'>
                                Upon your request to terminate your account, we will deactivate or delete your account and information from our active databases. However, some information may be retained in our files to prevent fraud, troubleshoot
                                problems, assist with any investigations, enforce our Terms of Use and/or comply with legal requirements.
                                </li>
                              </ul>

                           {/* Paragraph 12 */}
                            <h2 className="text-lg md:text-4xl font-bold text-[#142035] dark:text-white mb-2">Emails and Communications</h2>
                            <ul style={{ listStyleType: 'disc'}} className='text-sm md:text-base mb-4'>
                            <li style={{ listStyleType: 'none'}} className="-ml-4">If you no longer wish to receive correspondence, emails, or other communications from us, you may opt-out by:</li>
                              <li>Nothing your preferences at the time you register your account with the Application, and users can subscribe from email newsletter with the unsubscribe button.</li>
                              <li>Contacting us using the contact information provided below;</li>
                              <li style={{ listStyleType: 'none'}} className="-ml-4">If you no longer wish to receive correspondence, emails, or other communications from third parties, you are responsible for contacting the third party directly.</li>
                            </ul>

                            {/* Paragraph 13 */}
                            <h2 className='text-lg md:text-4xl font-bold text-[#142035] dark:text-white mb-2'>CONTACT US</h2>
                            <p className='text-sm md:text-base leading-relaxed mb-1'>
                              If you no longer wish to receive correspondence, emails, or other communications from us, you may opt-out by:
                             If you have questions, complaints or comments about this Privacy Policy, please contact us at:
                            </p>
                            <p className='text-sm md:text-base leading-relaxed mb-0'>
                              KSBDATATECH LIMITED
                            </p>
                             <a href="mailto:hello@ksbtech.com.ng" className='cursor-pointer hover:underline dark:text-white/70 dark:hover:text-white'>
                              hello@ksbtech.com.ng
                             </a>
                        </div>
                    </div>
                </div>
            </section>
			<CtaSection />
        </main>
    );
}