const fs = require('fs');
let code = fs.readFileSync('components/Navbar/Navbar.tsx', 'utf8');

code = code.replace(
  /<button className="text-sm text-gray-600 font-medium hover:text-\\[#11141D\\] transition-colors">\s*Login\s*<\/button>/g,
  '<Link href="/login" className="text-sm text-gray-600 font-medium hover:text-[#11141D] transition-colors">Login</Link>'
);

code = code.replace(
  /<button className="bg-\\[#11141D\\] hover:bg-\\[#2A2F3D\\] text-white px-6 py-2.5 rounded-full text-sm font-medium transition-all shadow-md shadow-gray-900\/10">\s*Contact Sales\s*<\/button>/g,
  '<Link href="/contact-sales" className="bg-[#11141D] hover:bg-[#2A2F3D] text-white px-6 py-2.5 rounded-full text-sm font-medium transition-all shadow-md shadow-gray-900/10 inline-block">Contact Sales</Link>'
);

code = code.replace(
  /<button className="w-full text-center text-gray-900 font-medium border border-gray-200 py-3 rounded-xl hover:bg-gray-50 transition-colors">\s*Login\s*<\/button>/g,
  '<Link href="/login" className="w-full text-center text-gray-900 font-medium border border-gray-200 py-3 rounded-xl hover:bg-gray-50 transition-colors inline-block" onClick={() => setIsOpen(false)}>Login</Link>'
);

code = code.replace(
  /<button className="w-full text-center bg-\\[#11141D\\] text-white font-medium py-3 rounded-xl hover:bg-\\[#2A2F3D\\] transition-colors">\s*Contact Sales\s*<\/button>/g,
  '<Link href="/contact-sales" className="w-full text-center bg-[#11141D] text-white font-medium py-3 rounded-xl hover:bg-[#2A2F3D] transition-colors inline-block" onClick={() => setIsOpen(false)}>Contact Sales</Link>'
);

fs.writeFileSync('components/Navbar/Navbar.tsx', code);
