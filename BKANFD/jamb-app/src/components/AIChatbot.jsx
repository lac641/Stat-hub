import React, { useState, useRef, useEffect } from 'react';

const AIChatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { type: 'bot', text: 'Hi! I\'m your AI study assistant. Ask me any questions about Statistics (STAT 121) and I\'ll explain them clearly!' }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const generateResponse = (userMessage) => {
    const lowerMessage = userMessage.toLowerCase().trim();

    // Comprehensive knowledge base for Statistics (STAT 121) topics
    const knowledgeBase = [
      // GREETING & HELP
      { keywords: ['hello', 'hi', 'hey', 'greetings'], response: 'Hello! I\'m your Statistics (STAT 121) AI tutor. I can help you with descriptive statistics, probability, distributions, hypothesis testing, and more. What would you like to learn about?' },
      { keywords: ['help', 'what can you do', 'capabilities'], response: 'I can help explain:\n📚 Statistics (STAT 121) - Descriptive statistics, probability, distributions\n📊 Statistics (STAT 111) - Basic statistics concepts and analysis\n\nAsk me anything about these courses!' },
      
      // STATISTICS - BASIC DEFINITIONS
      { keywords: ['what is statistics', 'statistics definition', 'define statistics', 'statistics', 'what is stat', 'stat definition'], response: 'Statistics is the science of collecting, analyzing, interpreting, and presenting data. It helps us make sense of information and make informed decisions.\n\nKey Areas:\n📊 Descriptive Statistics - Summarizing and describing data (mean, median, mode, standard deviation)\n🎲 Probability - Study of chance and uncertainty\n📈 Inferential Statistics - Making conclusions about populations from samples\n📊 Data Analysis - Organizing and interpreting data patterns\n\nStatistics is used in business, medicine, social sciences, engineering, and many other fields to:\n• Make predictions\n• Test hypotheses\n• Measure relationships\n• Support decision-making\n\nExample: A company uses statistics to analyze customer satisfaction surveys and improve their products.' },
      
      // ENGLISH - GRAMMAR
      { keywords: ['subject', 'verb', 'agreement'], response: 'Subject-Verb Agreement:\nThe subject and verb must match in number.\n✓ Correct: "The cat runs" (singular)\n✓ Correct: "The cats run" (plural)\n✗ Wrong: "The cat run"\n\nTip: Prepositional phrases don\'t affect agreement:\n"The manager OF THE COMPANY is coming" (not "are")\nDo you need help with other grammar rules?' },
      { keywords: ['tense', 'past', 'present', 'future'], response: 'English Tenses:\n• Simple Present: "I go" (habitual)\n• Present Continuous: "I am going" (right now)\n• Simple Past: "I went" (completed)\n• Past Continuous: "I was going" (ongoing)\n• Present Perfect: "I have gone" (recent/relevant)\n• Future: "I will go" (later)\n\nExample: "She WORKS here" (present) vs "She WORKED here" (past)\nWhat tense issue are you facing?' },
      { keywords: ['article', 'a', 'an', 'the'], response: 'Articles in English:\n• "a" - before consonant sounds: "a book", "a university"\n• "an" - before vowel sounds: "an apple", "an hour"\n• "the" - specific item: "the book on the desk"\n• No article - general: "I like books" (any books)\n\nTip: Use "the" when both speaker and listener know what you\'re talking about.\n"Did you see THE movie?" (specific one we discussed)' },
      { keywords: ['comma', 'punctuation', 'semicolon'], response: 'Punctuation Rules:\n• Period (.) - End of sentence\n• Comma (,) - Pause or list: "I bought apples, oranges, and bananas"\n• Semicolon (;) - Connect related sentences: "I studied; I passed"\n• Colon (:) - Introduce list/quote: "Remember: be on time"\n• Apostrophe (\') - Possession/contraction: "John\'s book", "don\'t"\n\nCommon Error: "Its" (possessive) vs "It\'s" (it is)' },
      { keywords: ['word', 'meaning', 'vocabulary', 'define'], response: 'Would you like me to explain a specific word? Tell me:\n• The word itself\n• How it\'s used in a sentence\n\nFor example: "What does \'ubiquitous\' mean?"or "Explain \'paradigm shift\'"\n\nI can help with synonyms, antonyms, and context too!' },
      
      // ENGLISH - LITERATURE
      { keywords: ['theme', 'literary', 'author', 'plot'], response: 'Literature Analysis:\n• Theme - Main idea/message of the story\n• Plot - Sequence of events: exposition, rising action, climax, falling action, resolution\n• Character - Development (static vs dynamic)\n• Setting - Where and when the story occurs\n• Tone - Writer\'s attitude (serious, humorous, etc.)\n• Style - How the author writes\n\nExample: In "Things Fall Apart", the theme is colonialism\'s impact on traditional societies.\nWhat story are you analyzing?' },
      { keywords: ['symbolism', 'metaphor', 'simile', 'literary device'], response: 'Literary Devices:\n• Metaphor: "Time is money" (direct comparison)\n• Simile: "The sky is LIKE a canvas" (uses "like" or "as")\n• Symbolism: Objects represent ideas (white = purity, black = death)\n• Hyperbole: Extreme exaggeration for effect\n• Personification: Giving human qualities to non-living things\n• Irony: When something happens opposite to expectation\n\nThese make writing more interesting and meaningful!' },
      
      // MATHEMATICS - ALGEBRA
      { keywords: ['algebra', 'equation', 'solve', 'variable'], response: 'Algebra Basics:\nTo solve: 2x + 5 = 13\n1. Subtract 5 from both sides: 2x = 8\n2. Divide by 2: x = 4\n3. Check: 2(4) + 5 = 13 ✓\n\nKey Rules:\n• What you do to one side, do to the other\n• Inverse operations: add↔subtract, multiply↔divide\n• Combine like terms: 3x + 2x = 5x\n\nWhat equation are you stuck on?' },
      { keywords: ['quadratic', 'factoring', 'quadratic formula'], response: 'Quadratic Equations (ax² + bx + c = 0):\nMethod 1: Factoring\nx² - 5x + 6 = 0\n(x - 2)(x - 3) = 0\nx = 2 or x = 3\n\nMethod 2: Quadratic Formula\nx = [-b ± √(b² - 4ac)] / 2a\n\nFor x² - 5x + 6 = 0:\nx = [5 ± √(25-24)] / 2 = [5 ± 1] / 2\nx = 3 or x = 2\n\nBoth methods give the same answer!' },
      { keywords: ['inequality', 'greater than', 'less than'], response: 'Inequalities:\n• x > 5 means x is greater than 5 (can be 5.1, 6, 100...)\n• x ≤ 10 means x is less than or equal to 10\n\nSolving:\n3x + 2 > 11\n3x > 9\nx > 3\n\n⚠️ Important: When multiplying/dividing by NEGATIVE, flip the sign!\n-2x > 6\nx < -3 (sign flipped!)\n\nGraph on number line: open circle for >, closed for ≤' },
      
      // MATHEMATICS - GEOMETRY
      { keywords: ['triangle', 'angle', 'degrees'], response: 'Triangle Properties:\n• Sum of angles = 180°\n• If one angle is 60° and another is 50°, the third is 70°\n• Isosceles: Two equal sides and angles\n• Equilateral: All three sides equal, all angles 60°\n• Right triangle: One 90° angle\n\nArea of triangle = (1/2) × base × height\n\nPythagorean Theorem (right triangles):\na² + b² = c² (where c is hypotenuse)\n\nExamples help! What triangle problem do you have?' },
      { keywords: ['circle', 'radius', 'diameter', 'circumference'], response: 'Circle Formulas:\n• Circumference (perimeter) = 2πr or πd\n• Area = πr²\n• r = radius, d = diameter = 2r\n• π ≈ 3.14159...\n\nExample: Circle with radius 5\n• Circumference = 2π(5) = 10π ≈ 31.4\n• Area = π(5²) = 25π ≈ 78.5\n\nArc length = (θ/360) × 2πr (where θ is angle in degrees)\n\nWhat calculation do you need?' },
      { keywords: ['pythagor'], response: 'Pythagorean Theorem: a² + b² = c²\nFor RIGHT triangles:\n\nExample 1: Find hypotenuse\na = 3, b = 4\n3² + 4² = c²\n9 + 16 = 25\nc = 5 ✓ (This is a 3-4-5 triangle)\n\nExample 2: Find missing side\na = 5, c = 13, find b\n25 + b² = 169\nb² = 144\nb = 12 ✓ (This is a 5-12-13 triangle)\n\nCommon Pythagorean triples: 3-4-5, 5-12-13, 8-15-17' },
      { keywords: ['percentage', 'percent'], response: 'Percentages:\nPercentage = (Part/Whole) × 100\n\nExample: 15 out of 20\nPercentage = (15/20) × 100 = 75%\n\nFinding part: What is 25% of 80?\n(25/100) × 80 = 20\n\nFinding whole: 40 is 50% of what?\n40 = 0.50 × x\nx = 80\n\nPercent change = (New-Old)/Old × 100\nIf price goes from $10 to $12:\nChange = (12-10)/10 × 100 = 20% increase' },
      
      // PHYSICS - FORCES & MOTION
      { keywords: ['newton', 'motion', 'force', 'laws'], response: 'Newton\'s Laws of Motion:\n\n1st Law: Object at rest stays at rest; moving object stays moving unless force acts\n(Inertia: resist change in motion)\n\n2nd Law: F = ma (Force = Mass × Acceleration)\n• Heavier objects need more force to move\n• Push harder = greater acceleration\n\n3rd Law: Action-reaction\n• If A pushes B, B pushes A equally opposite\n• When you jump, you push ground down; ground pushes you up\n\nExample: 2kg object needs 10N force\n10 = 2 × a → a = 5 m/s²' },
      { keywords: ['velocity', 'speed', 'acceleration'], response: 'Speed vs Velocity:\n• Speed - How fast (100 km/h) - scalar\n• Velocity - Speed + direction (100 km/h north) - vector\n\nAcceleration = Change in velocity / Time\na = (v_final - v_initial) / t\n\nExample: Car goes from 0 to 100 km/h in 5 seconds\na = (100 - 0) / 5 = 20 km/h per second\n\n⚠️ Acceleration includes slowing down (negative acceleration/deceleration)\nBraking from 100 km/h to 0 in 10 seconds is -10 km/h/s acceleration' },
      { keywords: ['energy', 'kinetic', 'potential'], response: 'Energy:\n• Kinetic Energy (KE) - Energy of motion\n  KE = (1/2)mv² (m=mass, v=velocity)\n  \n• Potential Energy (PE) - Stored energy\n  PE = mgh (m=mass, g=9.8 m/s², h=height)\n  \n• Work = Force × Distance\n• Power = Work / Time\n\nExample: 2kg ball at 10m height\nPE = 2 × 9.8 × 10 = 196 J\n\nAs it falls, PE converts to KE\nTotal energy stays constant (conservation of energy)!' },
      { keywords: ['wave', 'frequency', 'wavelength', 'sound'], response: 'Waves:\n• Wavelength (λ) - Distance between peaks\n• Frequency (f) - Number of waves per second (Hertz/Hz)\n• Speed = Frequency × Wavelength (v = fλ)\n\nSound:\n• Speed of sound ≈ 343 m/s in air\n• Lower frequency = deeper sound\n• Higher frequency = higher pitch\n\nLight:\n• Speed of light = 300,000,000 m/s (3×10⁸ m/s)\n• Visible light: 400-700 nm wavelength\n\nExample: If f=100 Hz and λ=0.5m, then v = 50 m/s' },
      
      // CHEMISTRY - ATOMS & BONDING
      { keywords: ['atom', 'electron', 'proton', 'neutron', 'nucleus'], response: 'Atomic Structure:\n• Proton - Positive charge, in nucleus\n• Neutron - Neutral, in nucleus\n• Electron - Negative charge, orbits nucleus\n\nKey Numbers:\n• Atomic number = # of protons (defines element)\n• Mass number = # of protons + # of neutrons\n• Electrons = # of protons (in neutral atom)\n\nExample: Carbon-12\n• Atomic # = 6 (6 protons)\n• Mass # = 12 (6 protons + 6 neutrons)\n• Electrons = 6\n\nThis is why carbon is carbon!' },
      { keywords: ['ion', 'ionic', 'charge'], response: 'Ions:\nAn ion is an atom that gained/lost electrons\n\n• Cation - Positive ion (lost electrons)\n  Na → Na⁺ + e⁻ (sodium loses 1 electron)\n  \n• Anion - Negative ion (gained electrons)\n  Cl + e⁻ → Cl⁻ (chlorine gains 1 electron)\n\nIonic Bonding:\nCations and anions attract → form ionic compounds\nNa⁺ + Cl⁻ → NaCl (table salt)\n\nIonic compounds form when electron transfer happens (metal + nonmetal usually)' },
      { keywords: ['acid', 'base', 'ph', 'neutral'], response: 'Acids and Bases:\npH Scale (0-14):\n• pH < 7: Acidic (sour taste) - e.g., vinegar (pH 3), lemon (pH 2)\n• pH = 7: Neutral - e.g., pure water\n• pH > 7: Basic/Alkaline (bitter taste) - e.g., baking soda (pH 8)\n\nChemistry:\n• Acid - Donates H⁺ ions: HCl → H⁺ + Cl⁻\n• Base - Accepts H⁺ ions or donates OH⁻\n\nNeutralization:\nAcid + Base → Salt + Water\nHCl + NaOH → NaCl + H₂O\n\nCommon acids: HCl, H₂SO₄, HNO₃\nCommon bases: NaOH, KOH, Ca(OH)₂' },
      { keywords: ['reaction', 'chemical', 'balance', 'equation'], response: 'Chemical Reactions:\nTypes:\n1. Synthesis: A + B → AB (combine)\n2. Decomposition: AB → A + B (break down)\n3. Combustion: Fuel + O₂ → CO₂ + H₂O (burning)\n4. Redox: Electron transfer\n\nBalancing Equations:\nUnbalanced: H₂ + O₂ → H₂O\nBalanced: 2H₂ + O₂ → 2H₂O\n\n• Count atoms on each side\n• Balance one element at a time\n• Use smallest whole numbers\n\nExample: C + O₂ → CO₂ (already balanced!)\n✓ 1 Carbon on each side\n✓ 2 Oxygen on each side' },
      
      // BIOLOGY - CELLS & PHOTOSYNTHESIS
      { keywords: ['cell', 'mitochondria', 'chloroplast', 'nucleus'], response: 'Cell Organelles:\n• Nucleus - Control center (contains DNA)\n• Mitochondria - Power plant (produces ATP energy)\n• Chloroplast - Makes food (photosynthesis) - PLANTS ONLY\n• Ribosome - Makes proteins\n• Lysosome - Digests waste (animal cells)\n• Vacuole - Stores water/nutrients (large in plant cells)\n• Cell membrane - Controls what enters/exits\n• Cell wall - Support structure (plants only)\n\nProcaryote vs Eukaryote:\n• Prokaryote: No nucleus (bacteria)\n• Eukaryote: Has nucleus (animals, plants, fungi)' },
      { keywords: ['photosynthesis', 'sunlight', 'chlorophyll'], response: 'Photosynthesis (Plants make food):\nEquation: 6CO₂ + 6H₂O + light energy → C₆H₁₂O₆ + 6O₂\n\nTwo Stages:\n1. Light Reactions (in thylakoids)\n   • Chlorophyll absorbs sunlight\n   • Water splits, oxygen released\n   • Energy stored in ATP\n   \n2. Calvin Cycle (in stroma)\n   • CO₂ converted to glucose\n   • Uses ATP from light reactions\n   • Glucose is food for plant\n\nWhy it matters:\n• Plants produce oxygen we breathe\n• Plants produce glucose for growth\n• Basis of food chain!' },
      { keywords: ['respiration', 'atp', 'cellular', 'mitochondria'], response: 'Cellular Respiration (All cells get energy):\nAerobic Respiration (with oxygen):\nC₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + 36 ATP\n• Occurs in mitochondria\n• Produces lots of ATP (energy)\n• Used when exercising\n\nAnaerobic Respiration (without oxygen):\nC₆H₁₂O₆ → 2 Lactate + 2 ATP (or ethanol + CO₂ in yeast)\n• When muscles lack oxygen (sprinting)\n• Produces lactate (causes muscle burn)\n• Much less ATP than aerobic\n\nSummary: Cells break down glucose to get energy in form of ATP' },
      { keywords: ['dna', 'gene', 'chromosome', 'genetic'], response: 'DNA & Genetics:\nDNA Structure:\n• Double helix\n• Made of nucleotides: A, T, G, C\n• Base pairing: A↔T, G↔C\n• Sugar-phosphate backbone\n\nChromosomes:\n• Humans: 46 chromosomes (23 pairs)\n• Each has thousands of genes\n• Genes code for traits\n\nInheritance:\n• Get 23 from mom, 23 from dad\n• Each parent contributes different versions (alleles)\n• Alleles determine traits\n\nDNA → RNA → Protein (Central Dogma)\nDNA carries instructions for everything!' },
      
      // ECONOMICS
      { keywords: ['supply', 'demand', 'market'], response: 'Supply & Demand:\nDemand - Quantity consumers want at each price\n• Price ↑ → Demand ↓ (inverse relationship)\n• Price ↓ → Demand ↑\n\nSupply - Quantity producers offer\n• Price ↑ → Supply ↑ (positive relationship)\n• Price ↓ → Supply ↓\n\nEquilibrium:\n• Where supply = demand\n• Market clears (no shortage/surplus)\n• Price is stable\n\nShifts:\n• Demand shift: Tastes, income, related goods change\n• Supply shift: Technology, cost of production change\n\nExample: New iPhone. Initial high demand but low supply → high price' },
      { keywords: ['gdp', 'gross', 'domestic', 'product', 'economy'], response: 'GDP (Gross Domestic Product):\nTotal value of goods/services produced in a country\nGDP = C + I + G + (X - M)\nWhere:\n• C = Consumer spending\n• I = Investment\n• G = Government spending\n• X = Exports\n• M = Imports\n\nExample: Nigeria\'s GDP includes all cars made, haircuts, phones sold, etc.\n\nReal vs Nominal:\n• Nominal: At current prices\n• Real: Adjusted for inflation (more accurate)\n\nGrowth: Increase in GDP year over year indicates economic health' },
      
      // GOVERNMENT & CIVICS
      { keywords: ['government', 'democracy', 'constitution'], response: 'Government Systems:\nDemocracy - Rule by people\n• Representatives chosen by voting\n• Everyone has equal voice\n• Examples: Nigeria (presidential), UK (parliamentary)\n\nAutocrazy - Rule by one\n• Monarchy, Dictatorship\n• No elections\n\nOligarchy - Rule by few\n• Elite class holds power\n• Military/corporate control\n\nConstitution:\n• Highest law of the land\n• Defines government structure\n• Protects citizen rights\n• Cannot be easily changed\n\nSeparation of Powers:\n• Executive (President)\n• Legislative (Parliament/Congress)\n• Judicial (Courts)\nEach checks the others\' power' },
      
      // DEFAULT RESPONSE
    ];

    // Try to find matching response
    for (const item of knowledgeBase) {
      if (item.keywords.some(keyword => lowerMessage.includes(keyword))) {
        return item.response;
      }
    }

    // If no match, provide helpful default
    return 'I can help with: English (grammar, literature), Mathematics (algebra, geometry), Physics (forces, energy), Chemistry (atoms, reactions), Biology (cells, genetics), Economics, Government, and Literature.\n\nTry asking:\n• "Explain photosynthesis"\n• "How to solve quadratic equations"\n• "What is an ionic bond"\n• "Explain Newton\'s laws"\n• "What does GDP mean"\n\nWhat topic would you like to learn about?';
  };

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;

    // Add user message
    const newMessages = [...messages, { type: 'user', text: inputValue }];
    setMessages(newMessages);
    setInputValue('');
    setIsLoading(true);

    // Simulate API delay and generate response
    setTimeout(() => {
      const response = generateResponse(inputValue);
      setMessages([...newMessages, { type: 'bot', text: response }]);
      setIsLoading(false);
    }, 500);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-8 right-8 w-16 h-16 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-full shadow-lg hover:shadow-xl transition duration-300 flex items-center justify-center text-2xl z-40"
        title="AI Study Assistant"
      >
        🤖
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-28 right-8 w-96 h-[500px] bg-white rounded-lg shadow-2xl flex flex-col z-50 border border-gray-200">
          {/* Header */}
          <div className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white p-4 rounded-t-lg flex justify-between items-center">
            <h3 className="font-bold text-lg">AI Study Assistant</h3>
            <button
              onClick={() => setIsOpen(false)}
              className="text-white hover:text-gray-200 text-xl"
            >
              ×
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-xs px-4 py-2 rounded-lg ${
                    msg.type === 'user'
                      ? 'bg-blue-600 text-white rounded-br-none'
                      : 'bg-gray-200 text-gray-800 rounded-bl-none'
                  }`}
                >
                  <p className="whitespace-pre-line text-sm">{msg.text}</p>
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-gray-200 text-gray-800 px-4 py-2 rounded-lg rounded-bl-none">
                  <p className="text-sm">Thinking...</p>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="border-t border-gray-200 p-4 bg-gray-50">
            <div className="flex space-x-2">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask me a question..."
                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600"
              />
              <button
                onClick={handleSendMessage}
                disabled={isLoading || !inputValue.trim()}
                className="bg-purple-600 hover:bg-purple-700 disabled:bg-gray-400 text-white px-4 py-2 rounded-lg transition duration-200"
              >
                Send
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AIChatbot;
