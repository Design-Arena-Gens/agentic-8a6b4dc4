import Image from 'next/image';

export default function Features() {
  return (
    <div className="min-h-screen">
      <section className="bg-gradient-to-br from-primary-50 to-accent-50 py-20">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-display font-bold text-neutral-900 mb-6">
              Everything you need to optimize your home energy
            </h1>
            <p className="text-xl text-neutral-700">
              VoltSense provides comprehensive monitoring and intelligent automation for maximum efficiency
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="card">
              <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mb-4">
                <Image src="/icons/energy.svg" alt="" width={24} height={24} />
              </div>
              <h3 className="text-2xl font-display font-bold text-neutral-900 mb-3">
                Real-Time Monitoring
              </h3>
              <p className="text-neutral-600">
                Track your energy production and consumption in real-time with detailed inverter and grid monitoring.
              </p>
            </div>

            <div className="card">
              <div className="w-12 h-12 bg-accent-100 rounded-lg flex items-center justify-center mb-4">
                <Image src="/icons/battery.svg" alt="" width={24} height={24} />
              </div>
              <h3 className="text-2xl font-display font-bold text-neutral-900 mb-3">
                Smart Battery Management
              </h3>
              <p className="text-neutral-600">
                Intelligent charge and discharge logic extends battery life while maximizing your energy savings.
              </p>
            </div>

            <div className="card">
              <div className="w-12 h-12 bg-secondary-100 rounded-lg flex items-center justify-center mb-4">
                <Image src="/icons/home.svg" alt="" width={24} height={24} />
              </div>
              <h3 className="text-2xl font-display font-bold text-neutral-900 mb-3">
                Home Assistant Integration
              </h3>
              <p className="text-neutral-600">
                Native MQTT support provides seamless integration with Home Assistant and other smart home platforms.
              </p>
            </div>

            <div className="card">
              <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mb-4">
                <Image src="/icons/chart.svg" alt="" width={24} height={24} />
              </div>
              <h3 className="text-2xl font-display font-bold text-neutral-900 mb-3">
                Advanced Analytics
              </h3>
              <p className="text-neutral-600">
                Detailed reports and insights help you understand your energy usage patterns and identify savings opportunities.
              </p>
            </div>

            <div className="card">
              <div className="w-12 h-12 bg-accent-100 rounded-lg flex items-center justify-center mb-4">
                <Image src="/icons/cloud.svg" alt="" width={24} height={24} />
              </div>
              <h3 className="text-2xl font-display font-bold text-neutral-900 mb-3">
                Cloud Backup
              </h3>
              <p className="text-neutral-600">
                Your energy data is securely stored in the cloud, accessible from anywhere, anytime.
              </p>
            </div>

            <div className="card">
              <div className="w-12 h-12 bg-secondary-100 rounded-lg flex items-center justify-center mb-4">
                <Image src="/icons/wifi.svg" alt="" width={24} height={24} />
              </div>
              <h3 className="text-2xl font-display font-bold text-neutral-900 mb-3">
                Remote Access
              </h3>
              <p className="text-neutral-600">
                Monitor and control your home energy system from anywhere with our mobile-friendly interface.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-neutral-50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-neutral-900 mb-4">
              How we compare
            </h2>
            <p className="text-xl text-neutral-600">
              See why VoltSense is the smarter choice
            </p>
          </div>
          
          <div className="bg-white rounded-2xl shadow-soft overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-neutral-900 text-white">
                    <th className="text-left px-6 py-4 font-display font-bold text-lg">Feature</th>
                    <th className="text-center px-6 py-4 font-display font-bold text-lg">VoltSense</th>
                    <th className="text-center px-6 py-4 font-display font-bold text-lg">Generic Monitor X</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-neutral-200">
                    <td className="px-6 py-4 font-semibold">Real-time monitoring</td>
                    <td className="px-6 py-4 text-center">
                      <span className="inline-flex items-center justify-center w-8 h-8 bg-accent-100 rounded-full">
                        <svg className="w-5 h-5 text-accent-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className="inline-flex items-center justify-center w-8 h-8 bg-accent-100 rounded-full">
                        <svg className="w-5 h-5 text-accent-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </span>
                    </td>
                  </tr>
                  <tr className="border-b border-neutral-200 bg-neutral-50">
                    <td className="px-6 py-4 font-semibold">AI-powered optimization</td>
                    <td className="px-6 py-4 text-center">
                      <span className="inline-flex items-center justify-center w-8 h-8 bg-accent-100 rounded-full">
                        <svg className="w-5 h-5 text-accent-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className="inline-flex items-center justify-center w-8 h-8 bg-red-100 rounded-full">
                        <svg className="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </span>
                    </td>
                  </tr>
                  <tr className="border-b border-neutral-200">
                    <td className="px-6 py-4 font-semibold">Battery health protection</td>
                    <td className="px-6 py-4 text-center">
                      <span className="inline-flex items-center justify-center w-8 h-8 bg-accent-100 rounded-full">
                        <svg className="w-5 h-5 text-accent-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className="inline-flex items-center justify-center w-8 h-8 bg-red-100 rounded-full">
                        <svg className="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </span>
                    </td>
                  </tr>
                  <tr className="border-b border-neutral-200 bg-neutral-50">
                    <td className="px-6 py-4 font-semibold">Home Assistant / MQTT</td>
                    <td className="px-6 py-4 text-center">
                      <span className="inline-flex items-center justify-center w-8 h-8 bg-accent-100 rounded-full">
                        <svg className="w-5 h-5 text-accent-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </span>
                    </td>
                    <td className="px-6 py-4 text-center text-neutral-500">Add-on ($29/mo)</td>
                  </tr>
                  <tr className="border-b border-neutral-200">
                    <td className="px-6 py-4 font-semibold">Mobile app</td>
                    <td className="px-6 py-4 text-center">
                      <span className="inline-flex items-center justify-center w-8 h-8 bg-accent-100 rounded-full">
                        <svg className="w-5 h-5 text-accent-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className="inline-flex items-center justify-center w-8 h-8 bg-accent-100 rounded-full">
                        <svg className="w-5 h-5 text-accent-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </span>
                    </td>
                  </tr>
                  <tr className="bg-neutral-50">
                    <td className="px-6 py-4 font-semibold">Price</td>
                    <td className="px-6 py-4 text-center font-bold text-primary-600">$199</td>
                    <td className="px-6 py-4 text-center font-bold text-neutral-600">$249</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-neutral-900 mb-4">
              Built for developers
            </h2>
            <p className="text-xl text-neutral-600">
              Easy integration with powerful APIs
            </p>
          </div>
          
          <div className="max-w-4xl mx-auto">
            <div className="card">
              <h3 className="text-xl font-display font-bold text-neutral-900 mb-4">
                Sample MQTT Payload
              </h3>
              <p className="text-neutral-600 mb-4">
                VoltSense publishes real-time energy data via MQTT for easy integration with your automation systems:
              </p>
              <div className="bg-neutral-900 rounded-lg p-6 overflow-x-auto">
                <pre className="text-accent-400 text-sm font-mono">
{`{
  "timestamp": "2025-10-15T12:34:56Z",
  "grid": {
    "import_power": 1250,
    "export_power": 0,
    "voltage": 240.5,
    "frequency": 60.02
  },
  "solar": {
    "production": 3500,
    "voltage": 245.2
  },
  "battery": {
    "charge_level": 85,
    "power": -2250,
    "temperature": 24.5,
    "health": 98
  },
  "consumption": {
    "total_power": 4750
  }
}`}
                </pre>
              </div>
              <p className="text-neutral-600 mt-4 text-sm">
                Topic: <code className="bg-neutral-100 px-2 py-1 rounded font-mono text-primary-600">voltsense/home/energy</code>
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
