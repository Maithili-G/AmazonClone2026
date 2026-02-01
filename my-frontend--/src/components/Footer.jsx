import React from 'react';

function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  return (
    <footer className="font-sans text-white mt-auto">
      {/* 1. Back to Top Button */}
      <div 
        onClick={scrollToTop} 
        className="bg-gray-700 hover:bg-gray-600 text-center py-4 text-sm cursor-pointer transition-colors"
      >
        Back to top
      </div>

      {/* 2. Main Footer Links */}
      <div className="bg-gray-800 py-10 border-b border-gray-700">
        <div className="container mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
          
          <div>
            <h3 className="font-bold mb-4">Get to Know Us</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li className="hover:underline cursor-pointer">About Us</li>
              <li className="hover:underline cursor-pointer">Careers</li>
              <li className="hover:underline cursor-pointer">Press Releases</li>
              <li className="hover:underline cursor-pointer">Amazon Science</li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold mb-4">Connect with Us</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li className="hover:underline cursor-pointer">Facebook</li>
              <li className="hover:underline cursor-pointer">Twitter</li>
              <li className="hover:underline cursor-pointer">Instagram</li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold mb-4">Make Money with Us</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li className="hover:underline cursor-pointer">Sell on Amazon</li>
              <li className="hover:underline cursor-pointer">Sell under Amazon Accelerator</li>
              <li className="hover:underline cursor-pointer">Protect and Build Your Brand</li>
              <li className="hover:underline cursor-pointer">Amazon Global Selling</li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold mb-4">Let Us Help You</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li className="hover:underline cursor-pointer">COVID-19 and Amazon</li>
              <li className="hover:underline cursor-pointer">Your Account</li>
              <li className="hover:underline cursor-pointer">Returns Centre</li>
              <li className="hover:underline cursor-pointer">100% Purchase Protection</li>
              <li className="hover:underline cursor-pointer">Help</li>
            </ul>
          </div>

        </div>
      </div>

      {/* 3. Bottom Copyright Area */}
      <div className="bg-gray-900 py-8">
         <div className="text-center">
            <div className="text-2xl font-bold mb-4 cursor-pointer" onClick={() => window.scrollTo(0,0)}>
               Amazon<span className="text-yellow-400">Clone</span>
            </div>
            
            <div className="flex justify-center gap-4 text-xs text-gray-400 flex-wrap px-4">
               <span className="hover:underline cursor-pointer">Conditions of Use & Sale</span>
               <span className="hover:underline cursor-pointer">Privacy Notice</span>
               <span className="hover:underline cursor-pointer">Interest-Based Ads</span>
            </div>
            
            <p className="text-xs text-gray-400 mt-2">
               © 1996-2026, AmazonClone.com, Inc. or its affiliates
            </p>
         </div>
      </div>
    </footer>
  );
}

export default Footer;