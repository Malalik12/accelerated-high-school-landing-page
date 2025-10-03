import React from 'react';

const FeatureItem: React.FC<{ icon: React.ReactNode; title: string; children: React.ReactNode }> = ({ icon, title, children }) => (
  <div className="flex items-start gap-4">
    <div className="flex-shrink-0">
      {icon}
    </div>
    <div>
      <h4 className="font-display text-xl font-bold text-white">{title}</h4>
      <p className="text-white/90">{children}</p>
    </div>
  </div>
);

const WhyAHS: React.FC = () => {
  return (
    <section className="bg-[#ff8f17] py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Decorative elements */}
      <img 
        src="/sec 3 right.png" 
        alt="Decorative wavy lines" 
        className="absolute bottom-8 right-8 w-24 h-auto hidden md:block"
        aria-hidden="true"
      />
      
      <div className="container mx-auto flex flex-col lg:flex-row items-center gap-12 relative z-10">
        <div className="lg:w-7/12 space-y-8 lg:pl-5">
          <div className="flex items-center justify-center lg:justify-start gap-4">
              <h2 className="font-display text-4xl md:text-5xl font-semibold text-white">
                  Why Stay with AHS?
              </h2>
              {/* USER: Replaced SVG star with an image placeholder */}
              <img 
                src="/sec 3 star.png" 
                alt="Decorative star" 
                className="w-10 h-10"
              />
          </div>
          <div className="space-y-6">
            {/* USER: Replaced icons with image placeholders */}
            <FeatureItem icon={<img src="/Aligned Curriculum.png" alt="Aligned Curriculum icon" className="w-16 h-16" />} title="Aligned Curriculum:">
              Matches Pakistan curriculum (Punjab Text, Oxford, Cambridge) + U.S. State Standards.
            </FeatureItem>
            <FeatureItem icon={<img src="/Interactive Learning.png" alt="Interactive Learning icon" className="w-16 h-16" />} title="Interactive Learning:">
              Engaging videos, practice questions, worksheets, and assessments.
            </FeatureItem>
            <FeatureItem icon={<img src="/Track Student Progress.png" alt="Track Student Progress icon" className="w-16 h-16" />} title="Track Student Progress:">
              Simple dashboards for teachers & coordinators.
            </FeatureItem>
            <FeatureItem icon={<img src="/Aligned Curriculum (2).png" alt="Certificate icon" className="w-16 h-16" />} title="Aligned Curriculum:">
              Matches Pakistan curriculum (Punjab Text, Oxford, Cambridge) + U.S. State Standards.
            </FeatureItem>
          </div>
        </div>
        <div className="lg:w-5/12 w-full flex justify-center items-center mt-8 lg:mt-0">
            <img 
                src="/third section.png"
                alt="Students learning and engaging in a classroom"
                className="rounded-2xl w-full max-w-md transform hover:scale-105 transition-transform"
            />
        </div>
      </div>
    </section>
  );
};

export default WhyAHS;