import React, { useState } from 'react';

export default function LibanForCongress() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState(null);
  const [showFullStory, setShowFullStory] = useState(false);
  const [showVolunteerForm, setShowVolunteerForm] = useState(false);
  const [volunteerForm, setVolunteerForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    zipCode: '',
    signUpNews: false,
    collectSignatures: false,
    phoneCalls: false,
    attendEvents: false,
    hostEvent: false,
    socialMedia: false,
    donating: false,
  });

  const platformItems = [
    {
      id: 'money-out',
      title: 'People In, Money Out',
      description: 'The foundation of a healthy democracy is the principle that every citizen\'s voice carries equal weight. Currently, the influx of unlimited corporate and PAC spending creates a barrier between the people and their government, often allowing concentrated wealth to overshadow the needs of our communities. I am committed to advancing a constitutional amendment to restore the integrity of our elections and overturn the legal precedents that have commodified our political process. By limiting the influence of special interests, we ensure that our national direction is determined by the collective will of working people, not by the strategic investments of large donors.',
    },
    {
      id: 'healthcare',
      title: 'Healthcare Is a Human Right',
      description: 'We spend more on healthcare than any country on Earth, yet millions remain one accident away from financial ruin. This is a moral failure. Medicare for All guarantees care to every person by eliminating premiums and deductibles, negotiating lower drug prices, and cutting wasteful administrative costs. This is the freedom of comprehensive coverage at a lower cost for everyone. When we prioritize health over profit, we ensure every Utahn has the foundation to live a full, dignified life.',
    },
    {
      id: 'foreign-policy',
      title: 'Foreign Policy',
      description: 'The United States must rebalance its priorities, investing in our people and future rather than endless war. Trillions spent on military conflict have come at the expense of education, healthcare, and economic security at home. Opposing genocide is a moral and legal obligation; civilians must never be targeted, starved, or displaced, as we are witnessing in Gaza, Sudan, and the Congo. The U.S. should use its diplomatic, economic, and legal tools to end these atrocities, halt complicity in violations of international law, and hold those responsible accountable.',
    },
    {
      id: 'tech',
      title: 'Tech Accountability & Responsible AI',
      description: 'Innovation must come with accountability. I support strong federal standards that protect people, workers, and democracy. This includes a national privacy law, strong safeguards for children online, environmental standards for data centers, and strict oversight to protect against biased censorship.',
    },
    {
      id: 'american-promise',
      title: 'Restoring the American Promise',
      description: 'The American promise is built on a simple premise: if you work hard, you should be able to thrive in the community you call home. But today, that promise is fraying. When a home in Utah costs multiples more than the average salary and childcare rivals a mortgage, we are facing a crisis of equity.\n\nWe need homes people can afford, in communities they love. We are in a national housing crisis driven by a shortage of millions of homes. The solution is to increase the supply of affordable housing, protect our neighborhoods from corporate takeovers, and crack down on predatory rent fixing schemes that artificially drive up prices for everyone.\n\nBeyond housing, we need childcare that supports families and opportunity. No family should be forced to choose between a paycheck and safe childcare. I am fighting for universal childcare that caps costs and ensures every child has access to high quality care. When we invest in parents and children, we are building a future where everyone has the freedom to thrive, not just survive.',
    },
    {
      id: 'immigrants',
      title: 'Protecting Our Immigrant Communities',
      description: 'Immigrants are the engine of our economy and the heart of our community. But a just society requires that every person is treated with dignity. We must end government overreach and the targeting of minority communities, ensuring that no neighbor is harassed—regardless of their immigration status or for exercising their right to free speech.\n\nAfter decades of contribution, our immigrant neighbors are an integral part of the American story. It\'s time for an immigration system that reflects our highest values: compassion, stability, and the rule of law for all.',
    },
  ];

  return (
    <div className="min-h-screen" style={{ 
      backgroundColor: '#D6E4E8',
      fontFamily: "'DM Sans', sans-serif"
    }}>
      {/* Google Fonts */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&family=Playfair+Display:wght@700;900&display=swap');
        
        html {
          scroll-behavior: smooth;
        }
        
        :root {
          --sky: #D6E4E8;
          --gold: #E8A83E;
          --rust: #C4652A;
          --terra: #8B3D2A;
          --earth: #5C2018;
        }
        
        .font-display {
          font-family: 'Playfair Display', serif;
        }
        
        .text-shadow-terra {
          text-shadow: 3px 3px 0 var(--terra);
        }
        
        .text-shadow-earth {
          text-shadow: 2px 2px 0 var(--earth);
        }
        
        .ridge-pattern {
          background: linear-gradient(
            to bottom,
            var(--sky) 0%,
            var(--sky) 50%,
            var(--gold) 50%,
            var(--gold) 60%,
            var(--rust) 60%,
            var(--rust) 72%,
            var(--terra) 72%,
            var(--terra) 85%,
            var(--earth) 85%,
            var(--earth) 100%
          );
        }
        
        .hover-lift {
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }
        
        .hover-lift:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 24px rgba(92, 32, 24, 0.2);
        }
        
        .nav-link {
          position: relative;
        }
        
        .nav-link::after {
          content: '';
          position: absolute;
          bottom: -4px;
          left: 0;
          width: 0;
          height: 2px;
          background: var(--gold);
          transition: width 0.2s ease;
        }
        
        .nav-link:hover::after {
          width: 100%;
        }
        
        .platform-card {
          transition: all 0.3s ease;
        }
        
        .platform-card:hover {
          background-color: var(--gold) !important;
        }
        
        .cta-btn {
          background: var(--rust);
          transition: all 0.2s ease;
        }
        
        .cta-btn:hover {
          background: var(--terra);
          transform: scale(1.02);
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-6px); }
        }
        
        .float-animation {
          animation: float 4s ease-in-out infinite;
        }
      `}</style>

      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50" style={{ backgroundColor: 'rgba(214, 228, 232, 0.95)', backdropFilter: 'blur(8px)' }}>
        <div className="max-w-6xl mx-auto px-6 py-4">
          <nav className="flex items-center justify-between">
            {/* Logo */}
            <a href="#" className="flex items-center">
              <img 
                src="/outputs/liban_slogan_icon-orange-03.webp" 
                alt="It's Our Time To Lead - Liban for Congress"
                className="h-10 w-auto"
              />
            </a>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-8">
              <a href="#platform" className="nav-link font-medium" style={{ color: '#5C2018' }}>Platform</a>
              <a href="#about" className="nav-link font-medium" style={{ color: '#5C2018' }}>About</a>
              <a href="#press" className="nav-link font-medium" style={{ color: '#5C2018' }}>Press</a>
              <button onClick={() => setShowVolunteerForm(true)} className="nav-link font-medium" style={{ color: '#5C2018' }}>Get Involved</button>
              <a href="https://secure.actblue.com/donate/libanforcongress" target="_blank" rel="noopener noreferrer" className="px-5 py-2 rounded-full text-white font-bold text-sm tracking-wide hover-lift" style={{ backgroundColor: '#E8A83E' }}>
                Donate
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              style={{ color: '#5C2018' }}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                {mobileMenuOpen ? (
                  <path d="M6 6l12 12M6 18L18 6" />
                ) : (
                  <path d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </nav>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden pt-4 pb-2 border-t mt-4" style={{ borderColor: '#5C2018' }}>
              <div className="flex flex-col gap-4">
                <a href="#platform" className="font-medium py-2" style={{ color: '#5C2018' }}>Platform</a>
                <a href="#about" className="font-medium py-2" style={{ color: '#5C2018' }}>About</a>
                <a href="#press" className="font-medium py-2" style={{ color: '#5C2018' }}>Press</a>
                <button onClick={() => { setShowVolunteerForm(true); setMobileMenuOpen(false); }} className="font-medium py-2 text-left" style={{ color: '#5C2018' }}>Get Involved</button>
                <a href="https://secure.actblue.com/donate/libanforcongress" target="_blank" rel="noopener noreferrer" className="px-5 py-3 rounded-full text-white font-bold text-sm tracking-wide text-center hover-lift" style={{ backgroundColor: '#E8A83E' }}>
                  Donate
                </a>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 relative overflow-hidden">
        {/* Decorative ridge lines */}
        <div className="absolute bottom-0 left-0 right-0 h-64 opacity-20" style={{
          background: `repeating-linear-gradient(
            0deg,
            transparent,
            transparent 20px,
            #E8A83E 20px,
            #E8A83E 22px
          )`
        }}></div>
        
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="inline-block mb-6 px-4 py-2 rounded-full text-sm font-bold tracking-wider" 
               style={{ backgroundColor: '#E8A83E', color: '#5C2018', fontFamily: "'DM Sans', sans-serif", letterSpacing: '0.1em' }}>
            UTAH'S 1ST CONGRESSIONAL DISTRICT
          </div>
          
          <h1 className="font-display text-6xl md:text-8xl font-black mb-6 leading-none text-shadow-terra" 
              style={{ color: '#5C2018' }}>
            LIBAN
            <br />
            <span style={{ color: '#C4652A' }}>FOR CONGRESS</span>
          </h1>
          
          <p className="text-xl md:text-2xl mb-10 max-w-2xl mx-auto" style={{ color: '#5C2018' }}>
            It's time for leadership that puts <strong>people over profits</strong>, 
            <strong> community over corporations</strong>, and <strong>Utah over special interests</strong>.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button onClick={() => setShowVolunteerForm(true)} className="cta-btn px-8 py-4 rounded-full text-white font-bold text-lg tracking-wide hover-lift">
              Join the Movement
            </button>
            <a href="#platform" className="px-8 py-4 rounded-full font-bold text-lg tracking-wide hover-lift border-2"
               style={{ borderColor: '#5C2018', color: '#5C2018', backgroundColor: 'transparent' }}>
              Read the Platform
            </a>
          </div>

          {/* Video Placeholder */}
          <div className="mt-16 max-w-3xl mx-auto">
            <div className="aspect-video rounded-2xl overflow-hidden shadow-xl border-4" style={{ borderColor: '#E8A83E' }}>
              <iframe 
                width="100%" 
                height="100%" 
                src="https://www.youtube.com/embed/hueLgnU1xQ8?si=frcMcQ6LWZWtKvc9" 
                title="YouTube video player" 
                frameBorder="0" 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                referrerPolicy="strict-origin-when-cross-origin" 
                allowFullScreen
                className="w-full h-full"
              ></iframe>
            </div>
            
            {/* Comment for future embed */}
            {/* 
              TO EMBED VIDEO: Replace the placeholder div above with:
              <div className="aspect-video rounded-2xl overflow-hidden">
                <iframe 
                  src="YOUR_VIDEO_EMBED_URL" 
                  className="w-full h-full"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            */}
          </div>
        </div>
      </section>

      {/* Platform Section */}
      <section id="platform" className="py-20 px-6" style={{ backgroundColor: '#5C2018' }}>
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl md:text-6xl font-black mb-4" style={{ color: '#E8A83E' }}>
              The Platform
            </h2>
            <p className="text-xl" style={{ color: '#D6E4E8' }}>
              A bold agenda for working families.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {platformItems.map((item, index) => (
              <div 
                key={item.id}
                className="platform-card p-6 rounded-2xl cursor-pointer"
                style={{ 
                  backgroundColor: activeSection === item.id ? '#E8A83E' : '#8B3D2A',
                }}
                onClick={() => setActiveSection(activeSection === item.id ? null : item.id)}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-display text-xl md:text-2xl font-bold mb-2" 
                        style={{ color: activeSection === item.id ? '#5C2018' : '#E8A83E' }}>
                      {item.title}
                    </h3>
                    {activeSection === item.id && (
                      <p className="text-base leading-relaxed whitespace-pre-line" style={{ color: '#5C2018' }}>
                        {item.description}
                      </p>
                    )}
                  </div>
                  <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center"
                       style={{ backgroundColor: activeSection === item.id ? '#5C2018' : '#E8A83E' }}>
                    <span className="text-lg font-bold" 
                          style={{ color: activeSection === item.id ? '#E8A83E' : '#5C2018' }}>
                      {activeSection === item.id ? '−' : '+'}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6" style={{ backgroundColor: '#C4652A' }}>
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-display text-4xl md:text-5xl font-black mb-6" style={{ color: '#D6E4E8' }}>
                About Liban
              </h2>
              <div className="space-y-4 text-lg" style={{ color: '#D6E4E8' }}>
                <p>
                  Liban is a lifelong Utahn, community organizer, and advocate who believes Salt Lake County deserves leadership that reflects its people and shows up for them. Raised by Somali immigrant parents, Liban's commitment to service was shaped early and carried into a career focused on real results.
                </p>
                <p>
                  From working on TikTok's public policy team to help protect jobs and small businesses, to advancing life saving health policies as Utah's government relations director at the American Heart Association, Liban has consistently worked to strengthen communities. This campaign is about practical leadership, accountability, and delivering for Salt Lake County.
                </p>
              </div>
              <button 
                onClick={() => setShowFullStory(true)}
                className="inline-block mt-8 px-6 py-3 rounded-full font-bold hover-lift"
                style={{ backgroundColor: '#D6E4E8', color: '#5C2018' }}
              >
                Read Liban's Full Story →
              </button>
            </div>
            <div className="relative">
              {/* Placeholder for candidate photo */}
              <div className="aspect-square rounded-3xl overflow-hidden border-4 float-animation"
                   style={{ borderColor: '#E8A83E' }}>
                <img 
                  src="https://res.cloudinary.com/df1qocyat/image/upload/v1769032430/Image-from-iOS_tgzewc.jpg" 
                  alt="Liban"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Decorative element */}
              <div className="absolute -bottom-4 -right-4 w-32 h-32 rounded-2xl -z-10"
                   style={{ backgroundColor: '#5C2018' }}></div>
            </div>
          </div>
        </div>
      </section>

      {/* Full Story Modal */}
      {showFullStory && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ backgroundColor: 'rgba(92, 32, 24, 0.9)' }}
          onClick={() => setShowFullStory(false)}
        >
          <div 
            className="max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl p-8 md:p-12 relative"
            style={{ backgroundColor: '#D6E4E8' }}
            onClick={(e) => e.stopPropagation()}
          >
            <button 
              onClick={() => setShowFullStory(false)}
              className="absolute top-4 right-4 w-10 h-10 rounded-full flex items-center justify-center font-bold text-xl hover-lift"
              style={{ backgroundColor: '#E8A83E', color: '#5C2018' }}
            >
              ×
            </button>
            
            <h2 className="font-display text-3xl md:text-4xl font-black mb-8" style={{ color: '#5C2018' }}>
              About Liban
            </h2>
            
            <div className="space-y-6 text-lg leading-relaxed" style={{ color: '#5C2018' }}>
              <p>
                Thanks to a historic court order, Salt Lake County is finally united in a single congressional district. For decades, communities were intentionally divided to weaken their shared voice. That chapter has closed. The new map reflects the reality of Salt Lake County today and creates a rare opportunity for leadership that truly understands the people it serves.
              </p>
              <p>
                This campaign is rooted in Utah. Raised here by Somali immigrant parents, Liban learned early the values of service, responsibility, and community. Growing up in Utah meant seeing firsthand what is possible when people look out for one another and work toward something better together. Those lessons shaped a career focused on public service and real results.
              </p>
              <p>
                Most recently, Liban worked on TikTok's public policy team, helping manage the company's response to political investigations and standing up for the voices of 180 million Americans who use the platform. That work helped protect 224,000 jobs and thousands of small businesses, including many in Utah. Previously, as Utah's government relations director at the American Heart Association, Liban helped secure life saving CPR training in schools and emergency dispatch centers and played a key role in extending postpartum Medicaid coverage from 60 days to a full year.
              </p>
              <p>
                Salt Lake County is entering a new chapter, and the status quo is no longer enough. This campaign is about representation that goes beyond holding a title. It is about showing up, doing the work, and delivering real results for the people of this district.
              </p>
            </div>
            
            <button 
              onClick={() => setShowFullStory(false)}
              className="mt-8 px-6 py-3 rounded-full font-bold hover-lift"
              style={{ backgroundColor: '#C4652A', color: '#D6E4E8' }}
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* Volunteer Form Modal */}
      {showVolunteerForm && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ backgroundColor: 'rgba(92, 32, 24, 0.9)' }}
          onClick={() => setShowVolunteerForm(false)}
        >
          <div 
            className="max-w-xl w-full max-h-[90vh] overflow-y-auto rounded-3xl p-8 md:p-10 relative"
            style={{ backgroundColor: '#E8A83E' }}
            onClick={(e) => e.stopPropagation()}
          >
            <button 
              onClick={() => setShowVolunteerForm(false)}
              className="absolute top-4 right-4 w-10 h-10 rounded-full flex items-center justify-center font-bold text-xl hover-lift"
              style={{ backgroundColor: '#5C2018', color: '#E8A83E' }}
            >
              ×
            </button>
            
            <h2 className="font-display text-3xl md:text-4xl font-black mb-2" style={{ color: '#5C2018' }}>
              Get Involved
            </h2>
            <p className="mb-8" style={{ color: '#5C2018' }}>Join the movement to bring real representation to Salt Lake County.</p>
            
            <div className="rounded-2xl p-6" style={{ backgroundColor: '#D6E4E8' }}>
              <div className="space-y-5">
                {/* Name Fields */}
                <div>
                  <label className="block font-bold mb-1" style={{ color: '#5C2018' }}>Name</label>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-sm mb-1" style={{ color: '#8B3D2A' }}>First Name <span className="opacity-60">(required)</span></label>
                      <input 
                        type="text"
                        value={volunteerForm.firstName}
                        onChange={(e) => setVolunteerForm({...volunteerForm, firstName: e.target.value})}
                        className="w-full px-4 py-2 rounded-lg border-2 outline-none focus:border-rust"
                        style={{ borderColor: '#5C2018', backgroundColor: 'white' }}
                      />
                    </div>
                    <div>
                      <label className="block text-sm mb-1" style={{ color: '#8B3D2A' }}>Last Name <span className="opacity-60">(required)</span></label>
                      <input 
                        type="text"
                        value={volunteerForm.lastName}
                        onChange={(e) => setVolunteerForm({...volunteerForm, lastName: e.target.value})}
                        className="w-full px-4 py-2 rounded-lg border-2 outline-none"
                        style={{ borderColor: '#5C2018', backgroundColor: 'white' }}
                      />
                    </div>
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label className="block font-bold mb-1" style={{ color: '#5C2018' }}>Email <span className="font-normal opacity-60">(required)</span></label>
                  <input 
                    type="email"
                    value={volunteerForm.email}
                    onChange={(e) => setVolunteerForm({...volunteerForm, email: e.target.value})}
                    className="w-full px-4 py-2 rounded-lg border-2 outline-none"
                    style={{ borderColor: '#5C2018', backgroundColor: 'white' }}
                  />
                  <label className="flex items-center gap-2 mt-2 cursor-pointer">
                    <input 
                      type="checkbox"
                      checked={volunteerForm.signUpNews}
                      onChange={(e) => setVolunteerForm({...volunteerForm, signUpNews: e.target.checked})}
                      className="w-4 h-4"
                    />
                    <span style={{ color: '#5C2018' }}>Sign up for news and updates</span>
                  </label>
                </div>

                {/* Zip Code */}
                <div>
                  <label className="block font-bold mb-1" style={{ color: '#5C2018' }}>Zip Code <span className="font-normal opacity-60">(required)</span></label>
                  <input 
                    type="text"
                    value={volunteerForm.zipCode}
                    onChange={(e) => setVolunteerForm({...volunteerForm, zipCode: e.target.value})}
                    className="w-full px-4 py-2 rounded-lg border-2 outline-none"
                    style={{ borderColor: '#5C2018', backgroundColor: 'white' }}
                  />
                </div>

                {/* Count me in checkboxes */}
                <div>
                  <label className="block font-bold mb-3" style={{ color: '#5C2018' }}>Count me in to help with...</label>
                  <div className="space-y-3">
                    {[
                      { key: 'collectSignatures', label: 'Collecting signatures to get Liban on the ballot' },
                      { key: 'phoneCalls', label: 'Making phone calls to voters' },
                      { key: 'attendEvents', label: 'Attending campaign events' },
                      { key: 'hostEvent', label: 'Hosting a kick-back / event' },
                      { key: 'socialMedia', label: 'Spreading the word on social media' },
                      { key: 'donating', label: 'Donating to the campaign' },
                    ].map((item) => (
                      <label key={item.key} className="flex items-center gap-3 cursor-pointer">
                        <input 
                          type="checkbox"
                          checked={volunteerForm[item.key]}
                          onChange={(e) => setVolunteerForm({...volunteerForm, [item.key]: e.target.checked})}
                          className="w-5 h-5 rounded"
                        />
                        <span style={{ color: '#5C2018' }}>{item.label}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Submit Button */}
                <button 
                  className="w-full py-3 rounded-full font-bold text-lg hover-lift mt-4"
                  style={{ backgroundColor: '#5C2018', color: '#E8A83E' }}
                >
                  Submit
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Press Section */}
      <section id="press" className="py-20 px-6" style={{ backgroundColor: '#E8A83E' }}>
        <div className="max-w-5xl mx-auto">
          <h2 className="font-display text-4xl md:text-5xl font-black mb-12 text-center" style={{ color: '#5C2018' }}>
            In the Press
          </h2>
          
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { outlet: 'Salt Lake Tribune', quote: '"A fresh voice for Utah\'s working families."' },
              { outlet: 'Deseret News', quote: '"Liban brings a unique perspective to the race."' },
              { outlet: 'Utah Public Radio', quote: '"A campaign built on grassroots energy."' },
            ].map((item, i) => (
              <div key={i} className="p-6 rounded-2xl hover-lift" style={{ backgroundColor: '#D6E4E8' }}>
                <p className="font-bold text-sm mb-3 tracking-wider" style={{ color: '#C4652A' }}>
                  {item.outlet}
                </p>
                <p className="font-display text-xl" style={{ color: '#5C2018' }}>
                  {item.quote}
                </p>
                <a href="#" className="inline-block mt-4 text-sm font-bold" style={{ color: '#C4652A' }}>
                  Read More →
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Get Involved Section */}
      <section id="involved" className="py-20 px-6" style={{ backgroundColor: '#5C2018' }}>
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-display text-4xl md:text-6xl font-black mb-6" style={{ color: '#E8A83E' }}>
            Get Involved
          </h2>
          <p className="text-xl mb-10" style={{ color: '#D6E4E8' }}>
            This campaign is powered by people, not PACs. Join us.
          </p>
          
          <div className="grid sm:grid-cols-2 gap-4 mb-10">
            <button onClick={() => setShowVolunteerForm(true)} className="p-6 rounded-2xl hover-lift text-left w-full" style={{ backgroundColor: '#8B3D2A' }}>
              <h3 className="font-display text-2xl font-bold mb-2" style={{ color: '#E8A83E' }}>Volunteer</h3>
              <p style={{ color: '#D6E4E8' }}>Knock doors, make calls, spread the word.</p>
            </button>
            <a href="#" className="p-6 rounded-2xl hover-lift text-left" style={{ backgroundColor: '#8B3D2A' }}>
              <h3 className="font-display text-2xl font-bold mb-2" style={{ color: '#E8A83E' }}>Donate</h3>
              <p style={{ color: '#D6E4E8' }}>Every dollar comes from someone like you.</p>
            </a>
            <a href="#" className="p-6 rounded-2xl hover-lift text-left" style={{ backgroundColor: '#8B3D2A' }}>
              <h3 className="font-display text-2xl font-bold mb-2" style={{ color: '#E8A83E' }}>Events</h3>
              <p style={{ color: '#D6E4E8' }}>Town halls, canvasses, and community gatherings.</p>
            </a>
            <a href="#" className="p-6 rounded-2xl hover-lift text-left" style={{ backgroundColor: '#8B3D2A' }}>
              <h3 className="font-display text-2xl font-bold mb-2" style={{ color: '#E8A83E' }}>Endorse</h3>
              <p style={{ color: '#D6E4E8' }}>Organizations and leaders standing with Liban.</p>
            </a>
          </div>

          {/* Email Signup */}
          <div className="p-8 rounded-3xl" style={{ backgroundColor: '#8B3D2A' }}>
            <h3 className="font-display text-2xl font-bold mb-4" style={{ color: '#E8A83E' }}>
              Stay Updated
            </h3>
            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input 
                type="email" 
                placeholder="Your email"
                className="flex-1 px-4 py-3 rounded-full text-base outline-none"
                style={{ backgroundColor: '#D6E4E8', color: '#5C2018' }}
              />
              <button className="cta-btn px-6 py-3 rounded-full text-white font-bold">
                Sign Up
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6" style={{ backgroundColor: '#D6E4E8' }}>
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg ridge-pattern border-2" style={{ borderColor: '#5C2018' }}></div>
              <span className="font-display text-xl font-black" style={{ color: '#5C2018' }}>
                LIBAN FOR CONGRESS
              </span>
            </div>
            
            <div className="flex gap-6">
              {['Twitter', 'Instagram', 'Facebook', 'TikTok'].map((social) => (
                <a key={social} href="#" className="font-medium text-sm hover:underline" style={{ color: '#5C2018' }}>
                  {social}
                </a>
              ))}
            </div>
          </div>
          
          <div className="mt-8 pt-8 border-t text-center text-sm" style={{ borderColor: '#5C2018', color: '#8B3D2A' }}>
            <p>Paid for by Liban for Congress</p>
            <p className="mt-2">
              <a href="#" className="underline">Privacy Policy</a> · <a href="#" className="underline">Contact</a> · press@libanforcongress.com
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
