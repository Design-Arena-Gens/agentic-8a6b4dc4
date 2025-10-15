import Image from 'next/image';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen">
      <section className="bg-gradient-to-br from-primary-50 to-accent-50 py-20 md:py-32">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-display font-bold text-neutral-900 mb-6">
                Control your energy. Save every month.
              </h1>
              <p className="text-xl md:text-2xl text-neutral-700 mb-8">
                VoltSense learns your home&apos;s patterns to cut waste without cutting comfort.
              </p>
              <Link href="/contact" className="btn-primary text-lg">
                Get Started
              </Link>
            </div>
            <div className="flex justify-center">
              <Image 
                src="/hero-image.svg" 
                alt="VoltSense Energy Monitoring Dashboard" 
                width={600} 
                height={400}
                priority
                className="w-full max-w-lg"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white border-y border-neutral-200">
        <div className="container-custom">
          <p className="text-center text-neutral-600 mb-8 font-semibold uppercase tracking-wide text-sm">
            Trusted by energy-conscious homeowners
          </p>
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-16">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                <svg className="w-8 h-8 text-primary-600" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2L2 7v10c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-10-5z"/>
                </svg>
              </div>
              <span className="text-xl font-display font-bold text-neutral-800">GreenTech</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-accent-100 rounded-lg flex items-center justify-center">
                <svg className="w-8 h-8 text-accent-600" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                </svg>
              </div>
              <span className="text-xl font-display font-bold text-neutral-800">EcoHome</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-secondary-100 rounded-lg flex items-center justify-center">
                <svg className="w-8 h-8 text-secondary-600" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                </svg>
              </div>
              <span className="text-xl font-display font-bold text-neutral-800">SmartLife</span>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-neutral-50">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-neutral-900 mb-4">
              How it works
            </h2>
            <p className="text-xl text-neutral-600 max-w-2xl mx-auto">
              Three simple steps to start saving energy and money
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="card text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-3xl font-display font-bold text-primary-600">1</span>
              </div>
              <h3 className="text-2xl font-display font-bold text-neutral-900 mb-4">
                Install & Connect
              </h3>
              <p className="text-neutral-600">
                Simple setup with your existing smart meter. Connect to your home network in minutes.
              </p>
            </div>
            <div className="card text-center">
              <div className="w-16 h-16 bg-accent-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-3xl font-display font-bold text-accent-600">2</span>
              </div>
              <h3 className="text-2xl font-display font-bold text-neutral-900 mb-4">
                Learn & Analyze
              </h3>
              <p className="text-neutral-600">
                VoltSense observes your energy patterns and identifies opportunities to reduce waste.
              </p>
            </div>
            <div className="card text-center">
              <div className="w-16 h-16 bg-secondary-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-3xl font-display font-bold text-secondary-600">3</span>
              </div>
              <h3 className="text-2xl font-display font-bold text-neutral-900 mb-4">
                Optimize & Save
              </h3>
              <p className="text-neutral-600">
                Automatic optimizations and smart recommendations help you save up to 30% on energy bills.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <Image 
                src="/hero-image.svg" 
                alt="VoltSense Features" 
                width={500} 
                height={400}
                className="w-full"
              />
            </div>
            <div>
              <h2 className="text-4xl md:text-5xl font-display font-bold text-neutral-900 mb-6">
                Smart monitoring that pays for itself
              </h2>
              <ul className="space-y-4 mb-8">
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-accent-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <svg className="w-4 h-4 text-accent-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg text-neutral-900">Real-time inverter & grid monitoring</h3>
                    <p className="text-neutral-600">Track your energy production and consumption in real-time</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-accent-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <svg className="w-4 h-4 text-accent-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg text-neutral-900">Battery-friendly charge/discharge logic</h3>
                    <p className="text-neutral-600">Maximize battery life with intelligent charging patterns</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-accent-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <svg className="w-4 h-4 text-accent-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg text-neutral-900">Home Assistant via MQTT, out of the box</h3>
                    <p className="text-neutral-600">Seamless integration with your existing smart home setup</p>
                  </div>
                </li>
              </ul>
              <Link href="/features" className="btn-primary">
                Explore All Features
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
