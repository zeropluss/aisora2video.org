'use client'

import { useState } from 'react'

export default function PromptsPage() {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedPrompt, setSelectedPrompt] = useState<any>(null)

  const categories = [
    { id: 'all', name: 'All Categories', icon: '📂' },
    { id: 'ecommerce', name: 'E-commerce', icon: '🛒' },
    { id: 'content', name: 'Content Creation', icon: '🎬' },
    { id: 'marketing', name: 'Marketing', icon: '📱' },
    { id: 'architecture', name: 'Architecture', icon: '🏗️' },
    { id: 'education', name: 'Education', icon: '📚' },
    { id: 'art', name: 'Art & Creative', icon: '🎨' },
    { id: 'nature', name: 'Nature & Wildlife', icon: '🌿' },
    { id: 'food', name: 'Food & Beverage', icon: '🍽️' },
    { id: 'fashion', name: 'Fashion & Beauty', icon: '👗' },
    { id: 'travel', name: 'Travel & Tourism', icon: '✈️' },
    { id: 'sports', name: 'Sports & Fitness', icon: '⚽' },
    { id: 'tech', name: 'Technology', icon: '💻' },
  ]

  const prompts = [
    // E-commerce (6 prompts)
    { 
      id: '1', 
      title: 'Product Showcase - 360° Rotation', 
      category: 'ecommerce', 
      description: 'Professional product photography with smooth 360-degree rotation on white background', 
      successRate: 92, 
      testCount: 15, 
      icon: '🛒',
      prompt: 'A sleek modern product rotating slowly on a clean white surface. Camera orbits 360 degrees around the product, maintaining perfect focus. Professional studio lighting creates subtle reflections. Product details are crisp and clear. Smooth, controlled rotation speed. Commercial photography style, 4K quality.'
    },
    { 
      id: '2', 
      title: 'Product Unboxing Experience', 
      category: 'ecommerce', 
      description: 'First-person unboxing with realistic hand movements', 
      successRate: 89, 
      testCount: 14, 
      icon: '📦',
      prompt: 'First-person POV of hands carefully opening a premium product box. Soft natural lighting from above. Hands reveal layers of packaging, showing product nestled inside. Camera focuses on texture details of packaging materials. Smooth, deliberate hand movements. ASMR-style audio with paper rustling sounds. Clean, minimalist aesthetic.'
    },
    { 
      id: '3', 
      title: 'E-commerce Hero Banner', 
      category: 'ecommerce', 
      description: 'Dynamic product display with floating elements', 
      successRate: 91, 
      testCount: 13, 
      icon: '🛍️',
      prompt: 'Product floating in center frame against gradient background. Supporting elements (flowers, geometric shapes) drift slowly around main product. Subtle particle effects add depth. Soft shadows beneath objects. Camera slowly pushes in on product. Dreamy, ethereal atmosphere. Colors pop with high saturation. Cinematic color grading.'
    },
    { 
      id: '4', 
      title: 'Lifestyle Product Integration', 
      category: 'ecommerce', 
      description: 'Product shown in realistic daily use scenario', 
      successRate: 88, 
      testCount: 16, 
      icon: '🏡',
      prompt: 'Modern lifestyle scene with product integrated naturally. Golden hour lighting through windows. Person interacts casually with product in beautifully designed space. Camera glides smoothly through scene. Authentic, unscripted feeling. Warm color palette. Shallow depth of field keeps focus on product.'
    },
    { 
      id: '5', 
      title: 'Product Comparison Shot', 
      category: 'ecommerce', 
      description: 'Side-by-side comparison with competitors', 
      successRate: 85, 
      testCount: 12, 
      icon: '⚖️',
      prompt: 'Split-screen composition showing two products side by side. Even lighting across frame. Camera slowly zooms in to highlight key differences. Text overlays point out features. Clean, professional presentation. Neutral background. Sharp focus on both products. Informative yet visually appealing.'
    },
    { 
      id: '6', 
      title: 'Product Assembly Time-lapse', 
      category: 'ecommerce', 
      description: 'Fast-motion assembly demonstration', 
      successRate: 90, 
      testCount: 11, 
      icon: '⚡',
      prompt: 'Time-lapse of product assembly from flat pack to finished item. Overhead camera angle captures entire process. Hands move efficiently through steps. Components snap together smoothly. 10x speed creates satisfying rhythm. Clear workspace with organized parts. Final product reveal with normal speed. Instructional yet entertaining.'
    },

    // Content Creation (6 prompts)
    { 
      id: '7', 
      title: 'Cinematic B-Roll - Urban', 
      category: 'content', 
      description: 'Dynamic city street scenes with natural lighting', 
      successRate: 88, 
      testCount: 12, 
      icon: '🎬',
      prompt: 'Golden hour city street with people moving through frame. Camera slowly tracks alongside pedestrians. Natural lens flares from setting sun. Authentic urban atmosphere. Shallow depth of field isolates subjects. Color graded with warm tones. 24fps cinematic frame rate. Handheld feel with subtle camera shake.'
    },
    { 
      id: '8', 
      title: 'Drone Aerial Footage', 
      category: 'content', 
      description: 'Sweeping aerial views with smooth movements', 
      successRate: 86, 
      testCount: 16, 
      icon: '🚁',
      prompt: 'Drone ascending from ground level revealing expansive landscape. Smooth gimbal movements track forward. Sunrise casting long shadows across terrain. Wide establishing shot gradually becoming more intimate. No sudden movements. Professional stabilization. Epic scale. Atmospheric haze adds depth.'
    },
    { 
      id: '9', 
      title: 'Time-lapse City Life', 
      category: 'content', 
      description: 'Fast-paced urban activity time-lapse', 
      successRate: 90, 
      testCount: 11, 
      icon: '⏱️',
      prompt: 'Fixed camera position capturing busy city intersection. 300x speed time-lapse over 2 hours. Traffic flows like rivers. Pedestrians blur into streams. Shadows rotate rapidly showing time passage. Day to night transition. Light trails from vehicles. Hypnotic rhythm of urban life.'
    },
    { 
      id: '10', 
      title: 'Slow Motion Action', 
      category: 'content', 
      description: 'High-speed capture of dynamic movements', 
      successRate: 87, 
      testCount: 15, 
      icon: '🎯',
      prompt: 'Action captured at 240fps playing back at 24fps. Water splashes freeze in mid-air. Fabric ripples flow gracefully. Hair moves in elegant waves. Every detail visible. High shutter speed eliminates blur. Dramatic lighting emphasizes motion. Epic, larger-than-life feeling.'
    },
    { 
      id: '11', 
      title: 'Documentary Interview Style', 
      category: 'content', 
      description: 'Professional talking head setup', 
      successRate: 91, 
      testCount: 13, 
      icon: '🎤',
      prompt: 'Subject positioned at rule of thirds. Soft key light from 45 degrees. Background slightly out of focus showing context. Eye-level camera height. Subject looking just off camera. Natural, conversational tone. Warm color temperature. Professional audio quality. Intimate yet professional atmosphere.'
    },
    { 
      id: '12', 
      title: 'Product Review B-Roll', 
      category: 'content', 
      description: 'Detailed close-ups for review videos', 
      successRate: 89, 
      testCount: 14, 
      icon: '🔍',
      prompt: 'Extreme close-ups of product details. Hands demonstrate features and build quality. Camera slides along surface revealing textures. Macro photography shows fine details. Clean, well-lit setup. Multiple angles of same feature. Slow, deliberate movements. Professional product reviewer style.'
    },

    // Marketing (6 prompts)
    { 
      id: '13', 
      title: 'Brand Story - Corporate', 
      category: 'marketing', 
      description: 'Professional corporate environment showcase', 
      successRate: 90, 
      testCount: 18, 
      icon: '📱',
      prompt: 'Modern office space with teams collaborating. Natural window lighting creates professional atmosphere. Camera glides through open floor plan. Employees engaged in authentic work. Diverse team members. Clean, organized workspace. Inspirational messaging. Corporate yet human. Aspirational brand positioning.'
    },
    { 
      id: '14', 
      title: 'Social Media Ad - 15sec', 
      category: 'marketing', 
      description: 'Attention-grabbing short-form content', 
      successRate: 93, 
      testCount: 20, 
      icon: '📲',
      prompt: 'Hook in first 2 seconds with striking visual. Quick cuts maintain energy. Product hero shot at 7 seconds. Clear value proposition displayed. Strong call-to-action at end. Vertical 9:16 format. Optimized for mobile viewing. Bright, high-contrast colors. Trending audio style. Thumb-stopping content.'
    },
    { 
      id: '15', 
      title: 'Product Demo - Tech', 
      category: 'marketing', 
      description: 'Clean demonstration of features', 
      successRate: 87, 
      testCount: 15, 
      icon: '⚡',
      prompt: 'Product on clean surface against solid color backdrop. Hands demonstrate key features systematically. On-screen graphics highlight benefits. Smooth transitions between feature demos. Professional voiceover explains functionality. Camera maintains steady framing. Well-lit, shadow-free. Simple, clear, effective communication.'
    },
    { 
      id: '16', 
      title: 'Customer Testimonial', 
      category: 'marketing', 
      description: 'Authentic customer review format', 
      successRate: 88, 
      testCount: 17, 
      icon: '💬',
      prompt: 'Real customer in their environment. Casual, conversational delivery. Mix of interview and product usage footage. Natural lighting. Genuine enthusiasm visible. Before/after comparison shown. Name and title lower-third graphic. Builds trust through authenticity. Relatable, believable messaging.'
    },
    { 
      id: '17', 
      title: 'Launch Campaign Video', 
      category: 'marketing', 
      description: 'High-energy product announcement', 
      successRate: 91, 
      testCount: 12, 
      icon: '🚀',
      prompt: 'Dramatic build-up to product reveal. Epic music swells. Quick cuts build anticipation. Product emerges from darkness into light. Dynamic camera movements. Particle effects and lens flares. Tagline appears with impact. Excitement and innovation conveyed. Memorable, shareable moment created.'
    },
    { 
      id: '18', 
      title: 'Explainer Animation', 
      category: 'marketing', 
      description: 'Animated concept explanation', 
      successRate: 85, 
      testCount: 16, 
      icon: '📊',
      prompt: 'Simple geometric shapes illustrate complex concept. Smooth transitions between scenes. Color-coded elements aid understanding. Text appears in sync with narration. Icons and symbols clarify meaning. Clean, minimal design aesthetic. Engaging without overwhelming. Educational yet entertaining approach.'
    },

    // Architecture (5 prompts)
    { 
      id: '19', 
      title: 'Interior Walkthrough', 
      category: 'architecture', 
      description: 'Smooth movement through interior spaces', 
      successRate: 85, 
      testCount: 14, 
      icon: '🏗️',
      prompt: 'Steady glide through modern interior. Camera flows naturally through doorways. Natural light streaming through windows. Architecture and design details highlighted. Smooth gimbal movements. Human scale maintained. Materials and textures emphasized. Aspirational lifestyle conveyed. Professional real estate style.'
    },
    { 
      id: '20', 
      title: 'Building Exterior Showcase', 
      category: 'architecture', 
      description: 'Dramatic exterior architectural shots', 
      successRate: 88, 
      testCount: 12, 
      icon: '🏢',
      prompt: 'Low angle emphasizing building height. Golden hour side-lighting reveals texture. Camera tilts up facade slowly. Clouds move in time-lapse behind structure. Geometric patterns highlighted. Glass reflections show surroundings. Monumental feeling. Architectural photography principles applied.'
    },
    { 
      id: '21', 
      title: 'Real Estate Virtual Tour', 
      category: 'architecture', 
      description: 'Complete property walkthrough', 
      successRate: 84, 
      testCount: 17, 
      icon: '🏠',
      prompt: 'Entry through front door opening to reveal interior. Systematic room-by-room tour. Each space shown from multiple angles. Natural transitions between areas. Highlighting key features and spaces. Warm, inviting atmosphere. Well-staged and styled. Buyers perspective maintained throughout.'
    },
    { 
      id: '22', 
      title: 'Construction Progress', 
      category: 'architecture', 
      description: 'Time-lapse of building construction', 
      successRate: 87, 
      testCount: 13, 
      icon: '🏗️',
      prompt: 'Fixed camera position showing construction site. Time-lapse over months compressed to seconds. Foundation to completion visible. Workers and machinery in constant motion. Structure grows before eyes. Weather and seasons change. Impressive transformation documented. Achievement and progress celebrated.'
    },
    { 
      id: '23', 
      title: 'Interior Design Details', 
      category: 'architecture', 
      description: 'Close-up shots of design elements', 
      successRate: 90, 
      testCount: 11, 
      icon: '🎨',
      prompt: 'Intimate shots of material textures and finishes. Camera caresses surfaces slowly. Natural light reveals subtle details. Color palettes highlighted. Craftsmanship appreciated. Artistic composition. Tactile feeling conveyed. Design decisions explained visually. Luxury and quality emphasized.'
    },

    // Education (5 prompts)
    { 
      id: '24', 
      title: 'Science Concept Animation', 
      category: 'education', 
      description: 'Clear visualization of scientific processes', 
      successRate: 87, 
      testCount: 16, 
      icon: '📚',
      prompt: 'Abstract scientific concept made visible through 3D animation. Labeled components move and interact. Color-coding aids understanding. Camera orbits showing different perspectives. Step-by-step process revealed. Complex made simple. Educational narration complements visuals. Engaging learning experience created.'
    },
    { 
      id: '25', 
      title: 'Tutorial - Step by Step', 
      category: 'education', 
      description: 'Clear instructional demonstration', 
      successRate: 91, 
      testCount: 13, 
      icon: '✏️',
      prompt: 'Overhead shot showing workspace clearly. Hands demonstrate technique slowly. Each step clearly defined. Pauses allow absorption. Materials and tools identified. Common mistakes highlighted. Success indicators shown. Encouraging and accessible approach. Anyone can follow along.'
    },
    { 
      id: '26', 
      title: 'Historical Timeline', 
      category: 'education', 
      description: 'Animated historical progression', 
      successRate: 85, 
      testCount: 14, 
      icon: '📜',
      prompt: 'Timeline stretches across screen. Events appear chronologically with dates. Images and icons represent key moments. Camera pans along timeline smoothly. Connections between events shown. Context provided through visuals. Narrative arc clear. History comes alive through motion.'
    },
    { 
      id: '27', 
      title: 'Language Learning Visual', 
      category: 'education', 
      description: 'Vocabulary with contextual visuals', 
      successRate: 89, 
      testCount: 12, 
      icon: '🗣️',
      prompt: 'Word appears in target language. Real-world scene demonstrates meaning. Native speaker pronounces word. Phonetic spelling shown. Usage example in sentence. Related vocabulary suggested. Cultural context included. Multi-sensory learning approach. Memory retention optimized.'
    },
    { 
      id: '28', 
      title: 'Math Problem Visualization', 
      category: 'education', 
      description: 'Abstract math concepts made visual', 
      successRate: 84, 
      testCount: 15, 
      icon: '🔢',
      prompt: 'Mathematical problem appears as 3D objects. Numbers and symbols interact spatially. Solutions build step by step. Abstract concepts gain physical form. Color-coding clarifies relationships. Animation reveals logical progression. Aha moments engineered. Math becomes less intimidating, more intuitive.'
    },

    // Art & Creative (5 prompts)
    { 
      id: '29', 
      title: 'Abstract Color Flow', 
      category: 'art', 
      description: 'Mesmerizing color transitions', 
      successRate: 91, 
      testCount: 13, 
      icon: '🎨',
      prompt: 'Liquid colors blend and swirl organically. Smooth gradients morph continuously. Vibrant hues mix and separate. Fluid dynamics create natural patterns. Hypnotic, meditative motion. No hard edges. Pure color and form. Macro photography of paint in water aesthetic. Artistic and abstract.'
    },
    { 
      id: '30', 
      title: 'Particle Effects Display', 
      category: 'art', 
      description: 'Dynamic particle systems', 
      successRate: 89, 
      testCount: 15, 
      icon: '✨',
      prompt: 'Thousands of particles move in coordinated patterns. Formations emerge and dissolve. Trails of light trace movements. Depth created through layering. Rhythmic, musical quality to motion. Dark background makes particles pop. Mesmerizing visual experience. Digital art aesthetic.'
    },
    { 
      id: '31', 
      title: 'Geometric Transformations', 
      category: 'art', 
      description: 'Morphing geometric shapes', 
      successRate: 90, 
      testCount: 12, 
      icon: '🔷',
      prompt: 'Perfect geometric forms rotate in 3D space. Shapes morph from one to another seamlessly. Mathematical precision in movements. Minimal color palette emphasizes form. Lighting reveals surfaces and depth. Sacred geometry principles applied. Sophisticated, elegant aesthetic. Art meets mathematics.'
    },
    { 
      id: '32', 
      title: 'Digital Painting Process', 
      category: 'art', 
      description: 'Time-lapse of artwork creation', 
      successRate: 87, 
      testCount: 14, 
      icon: '🖌️',
      prompt: 'Blank canvas evolves into finished artwork. Brush strokes appear rapidly in time-lapse. Layers build up showing artistic process. Colors chosen and applied. Details emerge gradually. Artists vision made visible. Creative journey documented. Inspiring and educational.'
    },
    { 
      id: '33', 
      title: 'Surreal Landscape', 
      category: 'art', 
      description: 'Dreamlike impossible scenery', 
      successRate: 85, 
      testCount: 16, 
      icon: '🌌',
      prompt: 'Impossible architecture defies physics. Multiple suns cast contradictory shadows. Floating islands drift slowly. Waterfalls flow upward. Dreamlike atmosphere pervades. Surreal color palette. M.C. Escher meets Salvador Dali. Reality and fantasy blur. Imagination unleashed.'
    },

    // Nature & Wildlife (4 prompts)
    { 
      id: '34', 
      title: 'Wildlife Documentary Shot', 
      category: 'nature', 
      description: 'Animal behavior in natural habitat', 
      successRate: 86, 
      testCount: 15, 
      icon: '🦁',
      prompt: 'Animal in natural environment going about daily life. Patient, observational camera work. Natural behaviors captured. Golden hour lighting. Telephoto lens compresses background. Respectful distance maintained. David Attenborough documentary style. Nature and wildlife celebrated.'
    },
    { 
      id: '35', 
      title: 'Macro Nature Close-up', 
      category: 'nature', 
      description: 'Extreme close-ups of natural details', 
      successRate: 89, 
      testCount: 12, 
      icon: '🐛',
      prompt: 'Tiny details of plant or insect fill frame. Macro lens reveals unseen world. Shallow depth of field isolates subject. Natural lighting enhanced. Dewdrops magnify. Colors intensified. Planet Earth microscopic sequences style. Wonder in small things.'
    },
    { 
      id: '36', 
      title: 'Landscape Panorama', 
      category: 'nature', 
      description: 'Sweeping natural vistas', 
      successRate: 88, 
      testCount: 14, 
      icon: '🏔️',
      prompt: 'Wide vista of natural landscape. Camera pans slowly across scene. Layers of depth from foreground to horizon. Dramatic clouds move overhead. Golden hour light painting terrain. Majestic, awe-inspiring scale. National Geographic style cinematography. Natures grandeur captured.'
    },
    { 
      id: '37', 
      title: 'Ocean Underwater', 
      category: 'nature', 
      description: 'Underwater marine life footage', 
      successRate: 84, 
      testCount: 16, 
      icon: '🐠',
      prompt: 'Crystal clear tropical waters. Colorful fish swim through coral reef. Sunbeams penetrate from surface. Slow motion captures grace of movement. Rich, saturated colors. Blue Planet documentary aesthetic. Underwater world explored. Marine ecosystem showcased.'
    },

    // Food & Beverage (4 prompts)
    { 
      id: '38', 
      title: 'Food Preparation Close-up', 
      category: 'food', 
      description: 'Cooking process in detail', 
      successRate: 90, 
      testCount: 13, 
      icon: '👨‍🍳',
      prompt: 'Hands prepare ingredients with skill. Knife cuts produce satisfying sounds. Steam rises from hot pan. Oil sizzles and ingredients cook. Overhead camera captures entire process. Each step clearly shown. Chef POV perspective. Food photography principles applied. Appetizing and instructional.'
    },
    { 
      id: '39', 
      title: 'Product Shot - Beverage', 
      category: 'food', 
      description: 'Hero shot of drink with condensation', 
      successRate: 92, 
      testCount: 11, 
      icon: '🥤',
      prompt: 'Perfectly lit glass of beverage. Condensation beads on surface. Ice cubes visible through liquid. Garnish adds color accent. Droplets run down glass. Refreshing feeling conveyed. Commercial beverage photography style. Makes viewer thirsty.'
    },
    { 
      id: '40', 
      title: 'Restaurant Ambiance', 
      category: 'food', 
      description: 'Dining atmosphere and experience', 
      successRate: 87, 
      testCount: 15, 
      icon: '🍽️',
      prompt: 'Warm, inviting restaurant interior. Soft candlelight on tables. Servers deliver dishes gracefully. Diners enjoy meals and conversation. Background subtly out of focus. Cozy, upscale atmosphere. Food arrives beautifully plated. Dining experience elevated. Lifestyle and aspiration.'
    },
    { 
      id: '41', 
      title: 'Recipe Time-lapse', 
      category: 'food', 
      description: 'Full recipe from start to finish', 
      successRate: 88, 
      testCount: 14, 
      icon: '⏲️',
      prompt: 'Complete recipe shown in compressed time. Ingredients assembled. Preparation steps flow quickly. Cooking process accelerated. Final plating revealed. Two-minute recipe video format. Easy to follow even at speed. Tasty-style overhead shots. Social media optimized.'
    },

    // Fashion & Beauty (4 prompts)
    { 
      id: '42', 
      title: 'Fashion Lookbook', 
      category: 'fashion', 
      description: 'Model showcasing clothing collection', 
      successRate: 89, 
      testCount: 13, 
      icon: '👗',
      prompt: 'Model walks toward camera with confidence. Outfit details visible. Fabric movement natural and fluid. Urban or studio backdrop. Multiple angles cut together. Fashion photography style. Clean, editorial aesthetic. Clothing hero. Current fashion trends reflected.'
    },
    { 
      id: '43', 
      title: 'Makeup Tutorial', 
      category: 'fashion', 
      description: 'Beauty application demonstration', 
      successRate: 91, 
      testCount: 12, 
      icon: '💄',
      prompt: 'Close-up of face as makeup applied. Each product shown before application. Brush strokes visible. Transformation from bare to complete. Well-lit from front. Mirror setup for optimal angles. Before and after comparison. Beauty influencer production quality.'
    },
    { 
      id: '44', 
      title: 'Runway Show POV', 
      category: 'fashion', 
      description: 'Fashion show perspective', 
      successRate: 85, 
      testCount: 16, 
      icon: '🚶‍♀️',
      prompt: 'Models walk down runway toward camera. Dramatic lighting. Audience visible on sides. Music drives energy. Quick cuts between models. Each look displayed fully. Fashion week coverage style. Glamorous and professional. High fashion aesthetic.'
    },
    { 
      id: '45', 
      title: 'Product Photography - Accessories', 
      category: 'fashion', 
      description: 'Still life of fashion accessories', 
      successRate: 90, 
      testCount: 11, 
      icon: '👜',
      prompt: 'Luxury accessories arranged artistically. Slow rotating turntable reveals all angles. Soft, even lighting eliminates harsh shadows. Materials and textures emphasized. Branding subtle but visible. Minimalist composition. High-end boutique aesthetic. Desire created through presentation.'
    },

    // Travel & Tourism (4 prompts)
    { 
      id: '46', 
      title: 'Destination Highlight Reel', 
      category: 'travel', 
      description: 'Fast-paced location showcase', 
      successRate: 88, 
      testCount: 14, 
      icon: '✈️',
      prompt: 'Quick cuts of destination landmarks. Local culture glimpses. Food scenes. Nature shots. Urban and rural mix. Energetic music drives pace. Wanderlust induced. Travel vlog style. Makes viewer want to book trip immediately.'
    },
    { 
      id: '47', 
      title: 'Hotel Tour Walkthrough', 
      category: 'travel', 
      description: 'Luxury accommodation showcase', 
      successRate: 87, 
      testCount: 13, 
      icon: '🏨',
      prompt: 'Smooth glide through hotel spaces. Lobby, room, amenities shown. Luxury and comfort emphasized. Perfect staging visible. Golden hour light through windows. Aspirational lifestyle conveyed. Boutique hotel aesthetic. Sells experience not just room.'
    },
    { 
      id: '48', 
      title: 'Adventure Activity', 
      category: 'travel', 
      description: 'Exciting outdoor adventures', 
      successRate: 85, 
      testCount: 15, 
      icon: '🏔️',
      prompt: 'Action-packed outdoor activity captured. GoPro-style POV shots. Adrenaline and excitement palpable. Beautiful natural setting. Multiple camera angles. Slow motion highlights key moments. Adventure travel documentary style. Thrilling and inspiring.'
    },
    { 
      id: '49', 
      title: 'Cultural Experience', 
      category: 'travel', 
      description: 'Local traditions and customs', 
      successRate: 86, 
      testCount: 12, 
      icon: '🎭',
      prompt: 'Authentic local cultural practices shown respectfully. Traditional clothing, music, or ceremony. Documentary approach. Natural lighting. Genuine interactions. Cultural appreciation not appropriation. Educational and enriching. Travel beyond tourism.'
    },

    // Sports & Fitness (4 prompts)
    { 
      id: '50', 
      title: 'Workout Motivation', 
      category: 'sports', 
      description: 'Fitness training montage', 
      successRate: 89, 
      testCount: 13, 
      icon: '💪',
      prompt: 'Athletes training intensely. Sweat and effort visible. Quick cuts build energy. Slow motion on key movements. Gym or outdoor settings. Motivational music drives tempo. Fitness commercial style. Inspiring and empowering.'
    },
    { 
      id: '51', 
      title: 'Sports Action Replay', 
      category: 'sports', 
      description: 'Key sporting moments captured', 
      successRate: 87, 
      testCount: 14, 
      icon: '⚽',
      prompt: 'Critical sports moment captured perfectly. Multiple angles shown in sequence. Slow motion reveals technique. Athletes skill highlighted. Crowd reaction included. Broadcast sports coverage style. Dramatic and exciting. Peak athletic performance celebrated.'
    },
    { 
      id: '52', 
      title: 'Yoga Flow Sequence', 
      category: 'sports', 
      description: 'Peaceful yoga demonstration', 
      successRate: 90, 
      testCount: 11, 
      icon: '🧘',
      prompt: 'Smooth flow through yoga poses. Serene natural setting. Soft morning light. Graceful transitions between asanas. Calm, meditative pace. Wellness and mindfulness conveyed. Yoga instructional video style. Peaceful and centering.'
    },
    { 
      id: '53', 
      title: 'Outdoor Recreation', 
      category: 'sports', 
      description: 'Adventure sports in nature', 
      successRate: 85, 
      testCount: 15, 
      icon: '🚴',
      prompt: 'Mountain biking, hiking, or climbing in stunning nature. Action combined with scenery. Athletes face natural challenges. Breathtaking vistas. Freedom and adventure emphasized. Outdoor lifestyle brand aesthetic. Active living celebrated.'
    },

    // Technology (4 prompts)
    { 
      id: '54', 
      title: 'Tech Product Reveal', 
      category: 'tech', 
      description: 'Dramatic gadget unveiling', 
      successRate: 91, 
      testCount: 12, 
      icon: '📱',
      prompt: 'Device emerges from darkness. Spotlights illuminate features. Camera orbits product slowly. Screen activates showing interface. Sleek, futuristic aesthetic. Apple-style product launch video. Innovation and design emphasized. Technology as art object.'
    },
    { 
      id: '55', 
      title: 'Software Interface Demo', 
      category: 'tech', 
      description: 'Screen recording with annotations', 
      successRate: 88, 
      testCount: 14, 
      icon: '💻',
      prompt: 'Screen capture shows software in action. Cursor movements deliberate and clear. Key features highlighted with callouts. Smooth screen transitions. Professional voiceover explains functions. SaaS demo video style. Makes complex seem simple.'
    },
    { 
      id: '56', 
      title: 'Data Visualization', 
      category: 'tech', 
      description: 'Animated charts and graphs', 
      successRate: 85, 
      testCount: 16, 
      icon: '📊',
      prompt: 'Complex data becomes visual story. Charts and graphs animate on. Numbers count up dramatically. Color-coded categories clear. 3D elements add depth. Trends and patterns obvious. Infographic animation style. Information beautiful and accessible.'
    },
    { 
      id: '57', 
      title: 'Tech Explainer - AI/VR', 
      category: 'tech', 
      description: 'Futuristic technology concepts', 
      successRate: 87, 
      testCount: 13, 
      icon: '🤖',
      prompt: 'Abstract visualization of AI or VR concepts. Holographic interfaces float. Digital particles represent data. Futuristic, sci-fi aesthetic. Camera moves through virtual spaces. Complex technology made tangible. Tech conference presentation style. Innovation showcased.'
    }
  ]

  const filteredPrompts = selectedCategory === 'all' ? prompts : prompts.filter(p => p.category === selectedCategory)

  return (
    <div className="min-h-screen bg-white">
      {/* Modal for full prompt */}
      {selectedPrompt && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4" onClick={() => setSelectedPrompt(null)}>
          <div className="bg-white rounded-2xl max-w-2xl w-full p-8 max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-start mb-4">
              <div>
                <span className="text-4xl mb-2 block">{selectedPrompt.icon}</span>
                <h2 className="text-2xl font-bold text-slate-900">{selectedPrompt.title}</h2>
              </div>
              <button onClick={() => setSelectedPrompt(null)} className="text-slate-400 hover:text-slate-600">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="mb-4">
              <span className="inline-block bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-semibold mr-2">
                {selectedPrompt.successRate}% Success Rate
              </span>
              <span className="text-slate-500 text-sm">{selectedPrompt.testCount} tests completed</span>
            </div>
            <p className="text-slate-600 mb-6">{selectedPrompt.description}</p>
            <div className="bg-slate-50 rounded-lg p-4 mb-4">
              <h3 className="font-semibold text-slate-900 mb-2">Full Prompt:</h3>
              <p className="text-slate-700 leading-relaxed">{selectedPrompt.prompt}</p>
            </div>
            <button 
              onClick={() => {
                navigator.clipboard.writeText(selectedPrompt.prompt)
                alert('Prompt copied to clipboard!')
              }}
              className="w-full bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition font-semibold"
            >
              Copy Prompt to Clipboard
            </button>
          </div>
        </div>
      )}

      <section className="bg-gradient-to-br from-blue-50 to-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-5xl font-bold text-slate-900 mb-4 text-center">Prompt Library</h1>
          <p className="text-xl text-slate-600 text-center mb-2">
            {prompts.length} Battle-Tested Sora Prompts Across {categories.length - 1} Categories
          </p>
          <p className="text-slate-500 text-center">Click any prompt to see the full prompt text and copy it</p>
        </div>
      </section>

      <section className="py-6 bg-white border-b sticky top-16 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map((cat) => (
              <button 
                key={cat.id} 
                onClick={() => setSelectedCategory(cat.id)} 
                className={`px-4 py-2 rounded-lg font-medium transition-all flex items-center gap-2 ${
                  selectedCategory === cat.id 
                    ? 'bg-blue-600 text-white shadow-md scale-105' 
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                <span>{cat.icon}</span>
                <span>{cat.name}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="mb-6 flex justify-between items-center">
            <p className="text-slate-600">Showing <strong>{filteredPrompts.length}</strong> prompts</p>
            <p className="text-sm text-slate-500">Click any card to view full prompt</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredPrompts.map((prompt) => (
              <div 
                key={prompt.id} 
                onClick={() => setSelectedPrompt(prompt)}
                className="bg-white border rounded-xl overflow-hidden hover:shadow-xl transition cursor-pointer transform hover:scale-105"
              >
                <div className="aspect-video bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center relative">
                  <span className="text-6xl">{prompt.icon}</span>
                  <div className="absolute top-3 right-3 bg-green-500 text-white text-sm font-semibold px-3 py-1 rounded-full">
                    {prompt.successRate}%
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-slate-900 mb-2 line-clamp-2 min-h-[3rem]">
                    {prompt.title}
                  </h3>
                  <p className="text-sm text-slate-600 mb-3 line-clamp-2">
                    {prompt.description}
                  </p>
                  <div className="flex justify-between text-xs text-slate-500 mb-3">
                    <span>{categories.find(c => c.id === prompt.category)?.name}</span>
                    <span>{prompt.testCount} tests</span>
                  </div>
                  <button className="w-full bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition font-medium text-sm">
                    View Full Prompt
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
