import React from 'react';
import { Users, Briefcase, Handshake, Share2, ArrowRight, DollarSign, Settings, Building, Wrench } from 'lucide-react';

function WorkWithUsPage() {
  const partnerTypes = [
    {
      id: 'contractor',
      title: 'Contractor',
      description: 'Join our network of certified installation and maintenance contractors',
      icon: <Briefcase className="h-12 w-12 text-blue-500" />,
      keyRole: 'Installation and maintenance services',
      clientOwnership: 'No',
      equipmentResponsibility: 'None',
      installation: 'SkyYield',
      ongoingMaintenance: 'SkyYield',
      revenueShare: 'Service fees',
      payoutHandling: 'SkyYield',
      notes: 'Service provider model',
      benefits: [
        'Steady stream of installation projects',
        'Competitive compensation rates',
        'Training and certification programs',
        'Technical support and resources',
        'No equipment investment required',
        'Focus on technical expertise'
      ],
      formUrl: 'https://form.jotform.com/251410958602151'
    },
    {
      id: 'referral',
      title: 'Referral Partner',
      description: 'Earn commissions by referring new customers to our platform',
      icon: <Share2 className="h-12 w-12 text-purple-500" />,
      keyRole: 'Makes introductions only',
      clientOwnership: 'No',
      equipmentResponsibility: 'None',
      installation: 'SkyYield',
      ongoingMaintenance: 'SkyYield',
      revenueShare: '10% of revenue',
      payoutHandling: 'SkyYield',
      notes: 'Passive referral',
      benefits: [
        'Generous 10% referral commissions',
        'Easy-to-use referral tracking',
        'Marketing materials provided',
        'Monthly commission payouts',
        'No ongoing responsibilities',
        'Simple introduction-based model'
      ],
      formUrl: 'https://form.jotform.com/251408819176160'
    },
    {
      id: 'relationship',
      title: 'Relationship Partner',
      description: 'Build strategic partnerships to manage client relationships and locations',
      icon: <Handshake className="h-12 w-12 text-green-500" />,
      keyRole: 'Closes locations, manages relationships',
      clientOwnership: 'Shared (Partner Handles Relationship)',
      equipmentResponsibility: 'Partner buys, SkyYield installs/maintains',
      installation: 'SkyYield',
      ongoingMaintenance: 'SkyYield',
      revenueShare: '20% of Revenue',
      payoutHandling: 'SkyYield',
      notes: 'Hybrid model',
      benefits: [
        'Strategic collaboration opportunities',
        'Higher 20% revenue share',
        'Joint marketing initiatives',
        'Client relationship ownership',
        'Equipment investment with SkyYield support',
        'Priority access to new markets'
      ],
      formUrl: 'https://form.jotform.com/251410887909162'
    },
    {
      id: 'channel',
      title: 'Channel Partner',
      description: 'Become an authorized reseller with full client lifecycle management',
      icon: <Users className="h-12 w-12 text-orange-500" />,
      keyRole: 'Brings in own portfolio, manages client lifecycle',
      clientOwnership: 'Yes',
      equipmentResponsibility: 'Channel partner buys/owns/installs/maintains',
      installation: 'Channel Partner or their team',
      ongoingMaintenance: 'Channel Partner',
      revenueShare: '30% of revenue',
      payoutHandling: 'Channel Partner',
      notes: 'White-labeled or co-branded option',
      benefits: [
        'Highest 30% revenue share',
        'Full client ownership and control',
        'Exclusive territory rights',
        'White-labeled or co-branded options',
        'Complete business autonomy',
        'Technical certification programs'
      ],
      formUrl: 'https://form.jotform.com/251410977794164'
    }
  ];

  const handlePartnerClick = (formUrl: string) => {
    window.open(formUrl, '_blank');
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] py-16">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center mb-6">
            <Users className="h-16 w-16 text-blue-500" />
          </div>
          <h1 className="text-4xl font-bold mb-6">Work with SkyYield</h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Join our growing ecosystem of partners and help build the future of decentralized wireless infrastructure. 
            Choose the partnership model that best fits your business goals and capabilities.
          </p>
        </div>

        {/* Partner Comparison Table */}
        <div className="mb-16 overflow-x-auto">
          <div className="bg-[#1a1a1a] rounded-lg p-6">
            <h2 className="text-2xl font-bold mb-6 text-center">Partnership Comparison</h2>
            <div className="min-w-[800px]">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-[#2a2a2a]">
                    <th className="text-left py-3 px-4 font-semibold">Partner Type</th>
                    <th className="text-center py-3 px-4 font-semibold text-purple-400">Referral Partner</th>
                    <th className="text-center py-3 px-4 font-semibold text-green-400">Relationship Partner</th>
                    <th className="text-center py-3 px-4 font-semibold text-orange-400">Channel Partner</th>
                  </tr>
                </thead>
                <tbody className="text-gray-300">
                  <tr className="border-b border-[#2a2a2a]">
                    <td className="py-3 px-4 font-medium">Key Role</td>
                    <td className="py-3 px-4 text-center">Makes introductions only</td>
                    <td className="py-3 px-4 text-center">Closes locations, manages relationships</td>
                    <td className="py-3 px-4 text-center">Brings in own portfolio, manages client lifecycle</td>
                  </tr>
                  <tr className="border-b border-[#2a2a2a]">
                    <td className="py-3 px-4 font-medium">Client Ownership</td>
                    <td className="py-3 px-4 text-center">No</td>
                    <td className="py-3 px-4 text-center">Shared (Partner Handles Relationship)</td>
                    <td className="py-3 px-4 text-center">Yes</td>
                  </tr>
                  <tr className="border-b border-[#2a2a2a]">
                    <td className="py-3 px-4 font-medium">Equipment Responsibility</td>
                    <td className="py-3 px-4 text-center">None</td>
                    <td className="py-3 px-4 text-center">Partner buys, SkyYield installs/maintains</td>
                    <td className="py-3 px-4 text-center">Channel partner buys/owns/installs/maintains</td>
                  </tr>
                  <tr className="border-b border-[#2a2a2a]">
                    <td className="py-3 px-4 font-medium">Installation</td>
                    <td className="py-3 px-4 text-center">SkyYield</td>
                    <td className="py-3 px-4 text-center">SkyYield</td>
                    <td className="py-3 px-4 text-center">Channel Partner or their team</td>
                  </tr>
                  <tr className="border-b border-[#2a2a2a]">
                    <td className="py-3 px-4 font-medium">Ongoing Maintenance</td>
                    <td className="py-3 px-4 text-center">SkyYield</td>
                    <td className="py-3 px-4 text-center">SkyYield</td>
                    <td className="py-3 px-4 text-center">Channel Partner</td>
                  </tr>
                  <tr className="border-b border-[#2a2a2a]">
                    <td className="py-3 px-4 font-medium">Revenue Share</td>
                    <td className="py-3 px-4 text-center text-purple-400 font-semibold">10% of revenue</td>
                    <td className="py-3 px-4 text-center text-green-400 font-semibold">20% of Revenue</td>
                    <td className="py-3 px-4 text-center text-orange-400 font-semibold">30% of revenue</td>
                  </tr>
                  <tr className="border-b border-[#2a2a2a]">
                    <td className="py-3 px-4 font-medium">Handles Payouts to Locations</td>
                    <td className="py-3 px-4 text-center">SkyYield</td>
                    <td className="py-3 px-4 text-center">SkyYield</td>
                    <td className="py-3 px-4 text-center">Channel Partner</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-medium">Notes</td>
                    <td className="py-3 px-4 text-center">Passive referral</td>
                    <td className="py-3 px-4 text-center">Hybrid model</td>
                    <td className="py-3 px-4 text-center">White-labeled or co-branded option</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Partner Types Grid */}
        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto mb-16">
          {partnerTypes.map((partner) => (
            <div key={partner.id} className="bg-[#1a1a1a] rounded-lg p-8 hover:bg-[#2a2a2a] transition-colors">
              <div className="text-center mb-6">
                {partner.icon}
                <h3 className="text-2xl font-bold mt-4 mb-3">{partner.title}</h3>
                <p className="text-gray-400">{partner.description}</p>
              </div>

              {/* Key Details */}
              <div className="mb-6 space-y-3">
                <div className="flex items-center justify-between p-3 bg-[#2a2a2a] rounded-lg">
                  <span className="text-sm text-gray-400">Revenue Share:</span>
                  <span className="font-semibold text-green-400">{partner.revenueShare}</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-[#2a2a2a] rounded-lg">
                  <span className="text-sm text-gray-400">Client Ownership:</span>
                  <span className="font-medium">{partner.clientOwnership}</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-[#2a2a2a] rounded-lg">
                  <span className="text-sm text-gray-400">Equipment:</span>
                  <span className="font-medium text-xs">{partner.equipmentResponsibility}</span>
                </div>
              </div>

              <div className="mb-8">
                <h4 className="text-lg font-semibold mb-4">Benefits:</h4>
                <ul className="space-y-2">
                  {partner.benefits.map((benefit, index) => (
                    <li key={index} className="flex items-start">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                      <span className="text-gray-300 text-sm">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                onClick={() => handlePartnerClick(partner.formUrl)}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 px-6 rounded-lg flex items-center justify-center transition-colors"
              >
                Apply as {partner.title}
                <ArrowRight className="ml-2 h-5 w-5" />
              </button>
            </div>
          ))}
        </div>

        {/* Contractor Section */}
        <div className="bg-[#1a1a1a] rounded-lg p-8 mb-16">
          <div className="text-center mb-8">
            <Wrench className="h-12 w-12 text-blue-500 mx-auto mb-4" />
            <h3 className="text-2xl font-bold mb-3">Contractor Opportunities</h3>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Join our certified contractor network for installation and maintenance services. 
              Perfect for technical professionals looking for steady project work.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div className="text-center">
              <Settings className="h-8 w-8 text-blue-500 mx-auto mb-2" />
              <h4 className="font-semibold mb-2">Installation Services</h4>
              <p className="text-sm text-gray-400">Professional equipment installation and setup</p>
            </div>
            <div className="text-center">
              <Wrench className="h-8 w-8 text-green-500 mx-auto mb-2" />
              <h4 className="font-semibold mb-2">Maintenance Support</h4>
              <p className="text-sm text-gray-400">Ongoing maintenance and technical support</p>
            </div>
            <div className="text-center">
              <DollarSign className="h-8 w-8 text-purple-500 mx-auto mb-2" />
              <h4 className="font-semibold mb-2">Competitive Rates</h4>
              <p className="text-sm text-gray-400">Fair compensation for quality work</p>
            </div>
          </div>

          <div className="text-center">
            <button
              onClick={() => handlePartnerClick('https://form.jotform.com/251410958602151')}
              className="bg-blue-600 hover:bg-blue-700 text-white py-3 px-8 rounded-lg inline-flex items-center transition-colors"
            >
              Apply as Contractor
              <ArrowRight className="ml-2 h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Additional Info */}
        <div className="bg-[#1a1a1a] rounded-lg p-8 text-center mb-16">
          <h3 className="text-2xl font-bold mb-4">Why Partner with SkyYield?</h3>
          <div className="grid md:grid-cols-3 gap-8 mt-8">
            <div>
              <h4 className="text-lg font-semibold mb-2 text-blue-400">Growing Market</h4>
              <p className="text-gray-400">
                Be part of the rapidly expanding decentralized wireless infrastructure market
              </p>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-2 text-green-400">Proven Technology</h4>
              <p className="text-gray-400">
                Work with cutting-edge 6G technology and blockchain-based reward systems
              </p>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-2 text-purple-400">Strong Support</h4>
              <p className="text-gray-400">
                Receive comprehensive training, marketing support, and ongoing assistance
              </p>
            </div>
          </div>
        </div>

        {/* Contact Section */}
        <div className="text-center">
          <h3 className="text-2xl font-bold mb-4">Have Questions?</h3>
          <p className="text-gray-400 mb-6">
            Our partnership team is here to help you find the right opportunity
          </p>
          <div className="space-y-2">
            <p className="text-gray-300">Email: Info@skyyield.io</p>
            <p className="text-gray-300">Phone: (678) 203-5517</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default WorkWithUsPage;