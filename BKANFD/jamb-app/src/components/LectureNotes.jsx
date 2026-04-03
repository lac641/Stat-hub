import React, { useState } from 'react';

const LectureNotes = ({ subject }) => {
  const [activeTab, setActiveTab] = useState(0);

  const lectureContent = {
    English: [
      {
        title: 'Sentence Structure & Grammar',
        content: `
          Sentence structure is the foundation of English. A sentence must have:
          1. Subject - who or what the sentence is about
          2. Predicate - what the subject is doing or what is happening
          3. Proper punctuation

          Types of Sentences:
          - Simple: One independent clause (The cat sat.)
          - Compound: Two independent clauses joined by conjunction (The cat sat, and the dog ran.)
          - Complex: One independent and one dependent clause (When the cat sat, the dog barked.)

          Common Grammar Rules:
          - Subject-verb agreement: The subject and verb must agree in number
          - Tense consistency: Keep tenses consistent within a sentence/paragraph
          - Proper use of articles: a, an, the
          - Correct pronoun usage: he, she, it, they, etc.
        `
      },
      {
        title: 'Vocabulary & Word Usage',
        content: `
          Synonyms: Words with similar meanings
          - Happy: joyful, cheerful, delighted, content
          - Sad: unhappy, gloomy, melancholy, sorrowful

          Antonyms: Words with opposite meanings
          - Good ↔ Bad
          - Hot ↔ Cold
          - Big ↔ Small

          Common Prefixes:
          - un- (unhappy, unclear)
          - re- (rewrite, rebuild)
          - pre- (preview, prepare)
          - dis- (disagree, dislike)

          Common Suffixes:
          - -tion (action, creation)
          - -ous (dangerous, famous)
          - -ment (government, development)
          - -able (comfortable, manageable)
        `
      },
      {
        title: 'Comprehension & Reading',
        content: `
          Reading Comprehension Tips:
          1. Read the passage carefully first
          2. Identify the main idea
          3. Note key details and supporting information
          4. Understand unfamiliar words from context
          5. Answer questions based on what's written, not assumptions

          Main Idea: The central point or most important message
          Supporting Details: Facts and examples that support the main idea
          Inference: Using clues to figure out something not directly stated

          Common Question Types:
          - Literal: Answer is directly in the text
          - Inferential: Requires reading between the lines
          - Vocabulary: Understanding word meanings
          - Purpose: Why the author wrote something
        `
      }
    ],
    Mathematics: [
      {
        title: 'Algebra Basics',
        content: `
          Algebra is about finding unknown values using variables (usually x, y, z)

          Basic Operations:
          - Addition: a + b
          - Subtraction: a - b
          - Multiplication: a × b or ab
          - Division: a ÷ b or a/b

          Solving Equations:
          1. Isolate the variable on one side
          2. Use inverse operations (opposite operations)
          3. Example: 2x + 5 = 13
             - Subtract 5: 2x = 8
             - Divide by 2: x = 4

          Laws of Exponents:
          - a^m × a^n = a^(m+n)
          - a^m ÷ a^n = a^(m-n)
          - (a^m)^n = a^(mn)
          - a^0 = 1
        `
      },
      {
        title: 'Geometry & Shapes',
        content: `
          Geometry is the study of shapes, sizes, and positions.

          Basic Shapes:
          - Triangle: 3 sides, angles sum to 180°
          - Square: 4 equal sides, all angles 90°
          - Rectangle: Opposite sides equal, all angles 90°
          - Circle: All points equidistant from center

          Perimeter & Area:
          - Triangle Area: (base × height) ÷ 2
          - Square Area: side²
          - Rectangle Area: length × width
          - Circle Area: πr²
          - Circle Circumference: 2πr

          Pythagoras Theorem: a² + b² = c²
          (Used for right triangles)
        `
      },
      {
        title: 'Numbers & Operations',
        content: `
          Types of Numbers:
          - Natural: 1, 2, 3, 4... (positive whole numbers)
          - Whole: 0, 1, 2, 3... (natural + zero)
          - Integers: ..., -2, -1, 0, 1, 2... (whole + negatives)
          - Rational: Can be expressed as fraction (1/2, 0.75)
          - Prime: Only divisible by 1 and itself (2, 3, 5, 7, 11...)

          Order of Operations (BODMAS/PEMDAS):
          1. Brackets/Parentheses
          2. Orders/Exponents
          3. Division and Multiplication (left to right)
          4. Addition and Subtraction (left to right)

          Fractions:
          - Addition: 1/4 + 1/4 = 2/4 = 1/2
          - Subtraction: 3/4 - 1/4 = 2/4 = 1/2
          - Multiplication: 1/2 × 3/4 = 3/8
          - Division: 1/2 ÷ 1/4 = 2
        `
      }
    ],
    Physics: [
      {
        title: 'Motion & Forces',
        content: `
          Motion: Change in position over time

          Newton's Laws of Motion:
          1. First Law: Object at rest stays at rest, object in motion stays in motion unless acted upon by force
          2. Second Law: Force = Mass × Acceleration (F = ma)
          3. Third Law: For every action, there is an equal and opposite reaction

          Key Concepts:
          - Speed: Distance/Time (how fast something moves)
          - Velocity: Speed in a specific direction
          - Acceleration: Change in velocity over time

          Types of Forces:
          - Gravity: Force pulling objects toward Earth
          - Friction: Force resisting motion between surfaces
          - Normal Force: Support force perpendicular to surface
          - Applied Force: Force applied by a person or object
        `
      },
      {
        title: 'Energy & Work',
        content: `
          Energy: Ability to do work or cause change

          Types of Energy:
          - Kinetic: Energy of motion (KE = 1/2 mv²)
          - Potential: Stored energy (PE = mgh)
          - Heat: Energy from temperature
          - Light: Energy from electromagnetic waves
          - Sound: Energy from vibrations

          Work: Force applied over distance
          Work = Force × Distance (W = F × d)

          Power: Rate of doing work
          Power = Work/Time

          Conservation of Energy:
          Total energy in a system remains constant
          - Energy can change forms
          - Energy cannot be created or destroyed
        `
      },
      {
        title: 'Waves & Sound',
        content: `
          Wave: Disturbance that transfers energy through space or matter

          Parts of a Wave:
          - Wavelength: Distance between consecutive peaks
          - Amplitude: Height of the wave
          - Frequency: Number of waves per second (measured in Hz)
          - Period: Time for one complete wave

          Wave Equation: v = f × λ
          (velocity = frequency × wavelength)

          Types of Waves:
          - Mechanical: Requires medium (sound, water waves)
          - Electromagnetic: Doesn't require medium (light, radio)

          Sound:
          - Speed of sound in air: ~343 m/s
          - Frequency determines pitch (high/low)
          - Amplitude determines volume (loud/quiet)
          - Doppler Effect: Frequency changes as source moves
        `
      }
    ],
    Chemistry: [
      {
        title: 'Atomic Structure',
        content: `
          Atom: Smallest unit of an element that retains its properties

          Subatomic Particles:
          - Proton: Positive charge, in nucleus
          - Neutron: No charge, in nucleus
          - Electron: Negative charge, orbits nucleus

          Atomic Number: Number of protons (identifies the element)
          Mass Number: Total protons + neutrons

          Electron Configuration:
          - Electrons occupy shells around nucleus
          - First shell can hold 2 electrons
          - Second shell can hold 8 electrons
          - Third shell can hold 8 electrons (simplified)

          Ions:
          - Cation: Positive ion (lost electrons)
          - Anion: Negative ion (gained electrons)
        `
      },
      {
        title: 'Chemical Bonds & Reactions',
        content: `
          Chemical Bond: Force holding atoms together in compounds

          Types of Bonds:
          - Ionic: Transfer of electrons (Na+ and Cl-)
          - Covalent: Sharing of electrons (H-H, O=O)
          - Metallic: Sea of electrons in metals

          Chemical Reaction: Process where substances combine or break down

          Balanced Equation:
          - Same number of each atom on both sides
          - Example: 2H₂ + O₂ → 2H₂O

          Types of Reactions:
          - Synthesis: A + B → AB
          - Decomposition: AB → A + B
          - Single Displacement: A + BC → AC + B
          - Double Displacement: AB + CD → AD + CB
        `
      },
      {
        title: 'Acids, Bases & pH',
        content: `
          pH Scale: Measures acidity or basicity (0-14)
          - pH < 7: Acidic
          - pH = 7: Neutral
          - pH > 7: Basic/Alkaline

          Acids: Substances that donate hydrogen ions (H+)
          - Examples: HCl (hydrochloric), H₂SO₄ (sulfuric)
          - Properties: Sour taste, corrosive, conduct electricity

          Bases: Substances that accept hydrogen ions
          - Examples: NaOH (sodium hydroxide), NH₃ (ammonia)
          - Properties: Bitter taste, slippery, conduct electricity

          Neutralization: Acid + Base → Salt + Water
          Example: HCl + NaOH → NaCl + H₂O
        `
      }
    ],
    Biology: [
      {
        title: 'Cell Structure & Function',
        content: `
          Cell: Basic unit of life, all living things are made of cells

          Cell Types:
          - Prokaryotic: No nucleus (bacteria)
          - Eukaryotic: Has nucleus (animals, plants)

          Organelles (in Eukaryotic Cells):
          - Nucleus: Controls cell activities
          - Mitochondria: Produces energy (ATP)
          - Chloroplast: Photosynthesis (plants only)
          - Endoplasmic Reticulum: Protein synthesis
          - Golgi Apparatus: Packages proteins
          - Ribosome: Makes proteins
          - Vacuole: Stores materials

          Cell Membrane: Controls what enters/exits cell
          Osmosis: Water movement across membrane
          Active Transport: Movement requiring energy
        `
      },
      {
        title: 'Photosynthesis & Respiration',
        content: `
          Photosynthesis: Plants convert light energy to chemical energy

          Equation: 6CO₂ + 6H₂O + light → C₆H₁₂O₆ + 6O₂

          Process:
          1. Light Reactions: Occurs in thylakoids, produces ATP and NADPH
          2. Calvin Cycle: Occurs in stroma, produces glucose

          Cellular Respiration: Cells break down glucose for energy

          Aerobic Respiration: 
          C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + Energy (36 ATP)

          Anaerobic Respiration:
          - Fermentation: Glucose → Lactic acid or Ethanol
          - Produces only 2 ATP per glucose
        `
      },
      {
        title: 'Genetics & Heredity',
        content: `
          Gene: Unit of heredity that codes for a trait

          DNA Structure:
          - Double helix
          - Made of nucleotides
          - Contains bases: A, T, G, C
          - A pairs with T
          - G pairs with C

          Chromosomes:
          - Humans have 46 chromosomes (23 pairs)
          - 23 from mother, 23 from father

          Inheritance:
          - Dominant: Shows in phenotype (capital letter)
          - Recessive: Only shows if homozygous (lowercase)
          - Heterozygous: Two different alleles
          - Homozygous: Two same alleles

          Punnett Square: Shows possible offspring traits
        `
      }
    ]
  };

  const topics = lectureContent[subject] || [];

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">{subject} - Lecture Notes</h2>
      
      <div className="flex space-x-2 mb-6 overflow-x-auto">
        {topics.map((topic, index) => (
          <button
            key={index}
            onClick={() => setActiveTab(index)}
            className={`px-4 py-2 rounded-lg font-semibold whitespace-nowrap transition duration-200 ${
              activeTab === index
                ? 'bg-blue-600 text-white'
                : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
            }`}
          >
            {topic.title}
          </button>
        ))}
      </div>

      <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
        <h3 className="text-xl font-bold mb-4 text-gray-800">{topics[activeTab]?.title}</h3>
        <p className="text-gray-700 whitespace-pre-line leading-relaxed">
          {topics[activeTab]?.content}
        </p>
      </div>
    </div>
  );
};

export default LectureNotes;
