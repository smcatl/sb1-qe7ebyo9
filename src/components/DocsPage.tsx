import React from 'react';
import { Signal, Wifi, BarChart2, Building2, Plane } from 'lucide-react';

function DocsPage() {
  return (
    <div className="container mx-auto px-6 py-16">
      {/* Header */}
      <div className="mb-12">
        <div className="flex items-center space-x-2 mb-4">
          <Signal className="h-8 w-8 text-blue-500" />
          <h1 className="text-4xl font-bold">SkyYield Info</h1>
        </div>
        <p className="text-2xl text-gray-400">
          Transforming Connectivity into Opportunity
        </p>
      </div>

      {/* Key Facts */}
      <div className="bg-[#1a1a1a] rounded-lg p-8 mb-12">
        <h2 className="text-2xl font-bold mb-6">Key Facts</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div>
            <p className="text-gray-400 mb-2">Average of Dollars per GB</p>
            <p className="text-3xl font-bold">$0.15</p>
          </div>
          <div>
            <p className="text-gray-400 mb-2">Average of GBs per User</p>
            <p className="text-3xl font-bold">0.045</p>
          </div>
          <div>
            <p className="text-gray-400 mb-2">Average of Dollars per Day</p>
            <p className="text-3xl font-bold">$4.22</p>
          </div>
          <div>
            <p className="text-gray-400 mb-2">Average of GBs per user per day</p>
            <p className="text-3xl font-bold">2.39</p>
          </div>
        </div>
      </div>

      {/* What is SkyYield */}
      <div className="bg-[#1a1a1a] rounded-lg p-8 mb-12">
        <h2 className="text-2xl font-bold mb-6">What is SkyYield?</h2>
        <p className="text-lg text-gray-300 mb-6">
          SkyYield helps businesses turn Wi-Fi connectivity into a powerful asset. By leveraging advanced technology, businesses can provide seamless internet access while generating passive income.
        </p>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-[#2a2a2a] p-6 rounded-lg">
            <h3 className="text-xl font-semibold mb-4 text-blue-500">Generate Passive Income</h3>
            <p className="text-gray-300">
              Earn rewards by hosting hotspots that offload data from cellular networks.
            </p>
          </div>
          <div className="bg-[#2a2a2a] p-6 rounded-lg">
            <h3 className="text-xl font-semibold mb-4 text-blue-500">Seamless Integration</h3>
            <p className="text-gray-300">
              Works with your existing network hardware or offers no-cost upgrade options.
            </p>
          </div>
        </div>
      </div>

      {/* How It Works */}
      <div className="bg-[#1a1a1a] rounded-lg p-8 mb-12">
        <h2 className="text-2xl font-bold mb-6">How It Works</h2>
        <div className="space-y-4">
          <div className="flex items-start space-x-4">
            <div className="bg-blue-500/10 p-2 rounded-lg">
              <Wifi className="h-6 w-6 text-blue-500" />
            </div>
            <div>
              <p className="text-lg">
                Offloads data from congested cellular networks (TMobile, ATT) to provide faster speeds and better customer experience.
              </p>
            </div>
          </div>
          <div className="flex items-start space-x-4">
            <div className="bg-blue-500/10 p-2 rounded-lg">
              <Signal className="h-6 w-6 text-blue-500" />
            </div>
            <div>
              <p className="text-lg">
                Automatically connects user devices without manual logins.
              </p>
            </div>
          </div>
          <div className="flex items-start space-x-4">
            <div className="bg-blue-500/10 p-2 rounded-lg">
              <BarChart2 className="h-6 w-6 text-blue-500" />
            </div>
            <div>
              <p className="text-lg">
                Rewards businesses for every connected user.
              </p>
            </div>
          </div>
        </div>

        {/* Network Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
          <div className="bg-[#2a2a2a] p-4 rounded-lg">
            <p className="text-sm text-gray-400">Top WiFi Hotspot Earnings</p>
            <p className="text-xl font-bold">$200/day</p>
          </div>
          <div className="bg-[#2a2a2a] p-4 rounded-lg">
            <p className="text-sm text-gray-400">Total Unique Sessions</p>
            <p className="text-xl font-bold">6,052,491</p>
          </div>
          <div className="bg-[#2a2a2a] p-4 rounded-lg">
            <p className="text-sm text-gray-400">Total Offload Users</p>
            <p className="text-xl font-bold">1,134,611</p>
          </div>
          <div className="bg-[#2a2a2a] p-4 rounded-lg">
            <p className="text-sm text-gray-400">Cumulative Offload</p>
            <p className="text-xl font-bold">55,116GB</p>
          </div>
        </div>
      </div>

      {/* Real-Life Applications */}
      <div className="bg-[#1a1a1a] rounded-lg p-8 mb-12">
        <h2 className="text-2xl font-bold mb-6">Real-Life Applications</h2>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold text-blue-500 mb-2">Cafes & Restaurants</h3>
              <p className="text-gray-300">
                Attract more patrons and increase their dwell time with reliable Wi-Fi, boosting customer loyalty and satisfaction.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-blue-500 mb-2">Event Venues</h3>
              <p className="text-gray-300">
                Ensure seamless connectivity for thousands of attendees, enhancing the event experience and operational efficiency.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-blue-500 mb-2">Hotels</h3>
              <p className="text-gray-300">
                Provide guests with fast and secure Wi-Fi throughout their stay, increasing positive reviews and repeat bookings.
              </p>
            </div>
          </div>
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold text-blue-500 mb-2">Coworking Spaces</h3>
              <p className="text-gray-300">
                Foster productivity with dependable internet access, creating a more appealing and functional workspace.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-blue-500 mb-2">Retail Stores</h3>
              <p className="text-gray-300">
                Enhance the shopping experience by offering free Wi-Fi, encouraging longer visits and higher sales conversions.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-blue-500 mb-2">Airports</h3>
              <p className="text-gray-300">
                Improve traveler satisfaction with reliable Wi-Fi for streaming, working, or staying connected on the go.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Why SkyYield */}
      <div className="bg-[#1a1a1a] rounded-lg p-8 mb-12">
        <h2 className="text-2xl font-bold mb-6">Why SkyYield?</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-[#2a2a2a] p-6 rounded-lg">
            <h3 className="text-xl font-semibold text-blue-500 mb-4">No Upgrades Needed</h3>
            <p className="text-gray-300">Compatible with most existing Ubiquiti hardware.</p>
          </div>
          <div className="bg-[#2a2a2a] p-6 rounded-lg">
            <h3 className="text-xl font-semibold text-blue-500 mb-4">Minimal Maintenance</h3>
            <p className="text-gray-300">Simple to set up and easy to manage.</p>
          </div>
          <div className="bg-[#2a2a2a] p-6 rounded-lg">
            <h3 className="text-xl font-semibold text-blue-500 mb-4">Scalable for All Sizes</h3>
            <p className="text-gray-300">Affordable solutions for small to large businesses.</p>
          </div>
        </div>
      </div>

      {/* Contact Section */}
      <div className="bg-[#1a1a1a] rounded-lg p-8">
        <h2 className="text-2xl font-bold mb-6">Questions? Contact us.</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-[#2a2a2a]">
                <th className="px-6 py-3 text-left">Website</th>
                <th className="px-6 py-3 text-left">Email</th>
                <th className="px-6 py-3 text-left">Number</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="px-6 py-4">www.SkyYield.io</td>
                <td className="px-6 py-4">Info@SkyYield.io</td>
                <td className="px-6 py-4">(678)-203-5517</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default DocsPage;