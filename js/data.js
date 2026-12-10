export const PROFILE = {
  fullName: 'Carmela Joy M. Lamadrid',
  firstName: 'Carmela',
  brandName: 'Carmela',
  initials: 'CL',
  courseSection: 'BTLED – Home Economics · 3A',
  university: 'University of Camarines Norte',
  heroCutout: 'assets/img/profile.jpg',
  avatar: 'assets/img/profile.jpg',
  songTitle: 'Fly — Nicki Minaj ft. Rihanna',
  audioSrc: 'assets/audio/fly.mp3',
  motto: 'You will never taste the sweetest success if you never experienced the bitterness of sacrifice.',
  shortIntro:
    '“You will never taste the sweetest success if you never experienced the bitterness of sacrifice.” — 3rd-year BTLED-HE student at the University of Camarines Norte, showcasing 13 PCK 2 activities.',
  authorBio:
    'Carmela Joy Lamadrid is a student at the University of Camarines Norte, a 3rd year student taking up the Bachelor of Technical and Livelihood Education (Home Economics, BTLED-HE 3A). Her motto in life is: “You will never taste the sweetest success if you never experienced the bitterness of sacrifice.”',
};

export const COURSE = {
  tabTitle: 'About the Course',
  title: 'Technology for Teaching and Learning 1',
  paragraphs: [
    'This course introduces pre-service teachers to the effective integration of educational technology in teaching and learning. Grounded in Pedagogical Content Knowledge (PCK), it focuses on how digital tools, resources, and platforms can be used to design engaging, learner-centered, and outcomes-based instruction.',
    'Students explore how technology supports lesson planning, content delivery, assessment, collaboration, and inclusive education — while developing core digital competence, practicing ethical and responsible use, and aligning tools with curriculum standards to strengthen teaching effectiveness and student learning.',
  ],
  metadata: [
    { icon: 'assets/icons/book-open.svg', text: 'Course Code: PCK 2' },
    { icon: 'assets/icons/graduation-cap.svg', text: 'University of Camarines Norte · BTLED-HE 3A' },
    { icon: 'assets/icons/calendar-blank.svg', text: 'AY 2026' },
  ],
};

export const ACTIVITIES = [
  {
    id: '01',
    title: 'Survey',
    subtitle: 'AI Adoption & Classroom Integration Survey',
    date: '',
    mediaLabel: '1 Photo',
    description:
      'In this activity, I created a survey to find out which teachers are already using AI and how they are applying it in their teaching. I enjoyed going through the responses because it was interesting to see that many teachers are already exploring AI tools for lesson preparation, making assessments, and creating learning materials. Some were excited about the time it saves, while others were worried about accuracy and students becoming too dependent on technology. This experience made me realize that AI is already becoming part of education, but it must be used thoughtfully and responsibly. Moving forward, I need to improve my skills in crafting clearer survey questions and organizing the results so I can better understand and share what teachers truly need when it comes to AI integration in the classroom.',
    media: {
      type: 'gallery',
      items: [
        { src: 'assets/img/act-01-survey.jpg', alt: 'Carmela and classmates during the classroom survey activity' },
      ],
    },
  },
  {
    id: '02',
    title: 'Teachable Machine',
    subtitle: 'No-Code Image Classification Model (100% Confidence)',
    date: '',
    mediaLabel: '1 Photo',
    description:
      'In this activity, I explored Teachable Machine for the very first time and was truly amazed at how simple and user-friendly the platform is. As I tried training the model with different photos, sounds, and even my own gestures, I felt excited realizing that even someone like me with no deep technical background can actually create a working AI model in just a few minutes. It made me imagine my future students doing the same thing in my TLE class — identifying safety signs, sorting items, or recognizing equipment all while having fun. However, I also realized that knowing how to use the tool is different from knowing how to teach with it effectively. What I need to improve is designing complete lesson activities around it, preparing clear step-by-step guides, and creating backup plans for learners who might not have reliable internet access at home so no one gets left behind.',
    media: {
      type: 'gallery',
      contain: true,
      items: [
        { src: 'assets/img/act-02-teachable-machine.jpg', alt: 'Teachable Machine webcam preview classifying Vegetable Crackers at 100% confidence' },
      ],
    },
  },
  {
    id: '03',
    title: 'Lesson Plan',
    subtitle: '4As Format · Grade 9 TLE Cookery: Mise en Place & Fresh Cold Appetizers',
    date: '',
    mediaLabel: '4As Plan & Doc',
    description:
      'In this activity, I wrote a lesson plan prompt and pasted it into Gamma to generate a complete lesson plan. I was amazed at how quickly it produced a structured outline with objectives, activities, and assessments, which saved me so much time. However, I also learned that AI-generated drafts still need my personal touch — I had to adjust some parts to match my learners’ needs and our curriculum standards. It taught me that AI is a helpful assistant but never a replacement for my own judgment. What I need to improve is learning how to write more detailed prompts so the output is closer to what I need, and developing the habit of reviewing and personalizing every AI-generated lesson plan before using it in class.',
    media: {
      type: 'lesson-plan',
      items: [
        { src: 'assets/img/act-02-lesson-plan.jpg', alt: 'Formatted Grade 9 TLE Cookery 4As lesson plan document preview' },
      ],
      docxUrl: 'assets/docs/grade-9-cookery-lesson-plan-4as.docx',
      lessonPlan: {
        header: 'Lesson Plan in Grade 9 TLE: Cookery',
        sub: '4As Format · Preparing Fresh Appetizers & Practicing Mise en Place',
        meta: [
          { label: 'Subject', value: 'Technology and Livelihood Education (TLE)' },
          { label: 'Grade Level', value: 'Grade 9' },
          { label: 'Topic', value: 'Mise en Place & Fresh Cold Appetizers' },
          { label: 'Time Allotment', value: '60 Minutes' },
        ],
        objectivesIntro:
          'By the end of the 60-minute lesson, 100% of Grade 9 students are expected to achieve the following performance standards with at least 85% mastery:',
        objectives: [
          { label: 'Cognitive', text: 'Identify the fundamental components of mise en place and classify appetizers according to their ingredients and preparation methods.' },
          { label: 'Psychomotor', text: 'Perform precise knife cuts (julienne and dice) to prepare a simple fresh appetizer following food safety guidelines.' },
          { label: 'Affective', text: 'Value the importance of workplace safety, hygiene, and teamwork during practical kitchen execution.' },
        ],
        subjectMatter: [
          { label: 'Topic', value: 'Mise en Place & Preparation of Fresh Cold Appetizers (Canapés & Vegetable Sticks with Dip)' },
          { label: 'References', value: 'Department of Education (DepEd) K-to-12 TLE Cookery Learning Module (Grade 9); TESDA Commercial Cooking NC II Training Regulations' },
          { label: 'Materials', value: 'Chef’s knives, color-coded cutting boards, mixing bowls, serving platters, aprons, hairnets, disposable gloves, fresh ingredients (carrots, cucumbers, bell peppers, cream cheese base)' },
        ],
        procedures: [
          {
            phase: 'Preliminary Activities (5 minutes)',
            items: [
              'Routine: Greeting, prayer, attendance checking, and brief review of personal protective equipment (PPE) in the kitchen.',
            ],
          },
          {
            phase: 'A. Activity — Mystery Box Relay (10 minutes)',
            items: [
              'Divide the class into 4 groups.',
              'Hand each group a “Mystery Box” containing raw whole vegetables, a cutting board, a chef’s knife, a timer, and an unorganized set of bowls.',
              'Task: Organize their station and present washed, peeled, and prepped items within 5 minutes without prior instruction from the teacher.',
              'Teacher observes student strategies regarding order, safety, and organization.',
            ],
          },
          {
            phase: 'B. Analysis — Guided Processing (10 minutes)',
            items: [
              'What challenges did your group face when trying to start immediately without planning your station?',
              'Why is it risky to cut vegetables without securing your cutting board first?',
              'What does the French culinary term “Mise en Place” mean to you based on this exercise?',
              'How does organized preparation affect the quality and presentation of a finished dish?',
            ],
          },
          {
            phase: 'C. Abstraction — Interactive Discussion & Demonstration (15 minutes)',
            items: [
              'Core Concept 1 (Mise en Place): Literally means “everything in its place” — gathering tools, measuring ingredients, and washing, peeling, and cutting produce before heating or assembling.',
              'Core Concept 2 (Cold Appetizers): Canapés (small open-faced sandwiches with a base, spread, and main topping/garnish) and Cocktails/Crudités (raw fresh vegetable sticks paired with an emulsion or dairy-based dip).',
              'Teacher Demonstration: Safe knife handling (Claw grip and Pinch grip), standard cuts (Julienne 1/8 in × 1/8 in × 2 in and Medium Dice 1/2 in × 1/2 in × 1/2 in), and securing a sanitized cutting board with a damp cloth underneath.',
            ],
          },
          {
            phase: 'D. Application — Hands-on Kitchen Lab: Appetizer Assembly Line (15 minutes)',
            items: [
              'Students return to their groups in full PPE (aprons, hairnets, gloves) to prepare a Crudité Platter featuring uniformed julienned vegetable sticks around a central yogurt-herb dip.',
              'Establish a clear, sanitized mise en place workstation within 3 minutes.',
              'Demonstrate claw grip while making julienne cuts on carrots and cucumbers.',
              'Plate the appetizers with aesthetic balance and neatness.',
            ],
          },
        ],
        rubricIntro: 'Practical performance is evaluated over 5 minutes using the criteria below:',
        rubric: [
          {
            criteria: 'Sanitation & Safety',
            exemplary: 'Wore complete PPE; knife safety strictly maintained; clean workstation throughout.',
            satisfactory: 'Minor slip in PPE or safety; station cleaned only after prompting.',
            needsImprovement: 'Disregarded safety rules or PPE; messy or unsafe station.',
          },
          {
            criteria: 'Technique & Execution',
            exemplary: 'Perfect claw grip; uniform julienne cuts (1/8 in thickness).',
            satisfactory: 'Inconsistent cut sizes, but proper grip maintained.',
            needsImprovement: 'Improper knife grip; non-uniform cuts.',
          },
          {
            criteria: 'Mise en Place & Plating',
            exemplary: 'Organized prep order; visually appealing, balanced platter.',
            satisfactory: 'Basic organization; acceptable plating presentation.',
            needsImprovement: 'Disorganized prep; cluttered or careless plating.',
          },
        ],
        assignment: [
          'Draw and label the parts of a standard Chef’s Knife in your TLE notebook.',
          'Research 3 common hot appetizers and list their main ingredients for next week’s session.',
        ],
        references: [
          'Department of Education (DepEd). (2016). K-to-12 Technology and Livelihood Education (TLE) Student Learning Module: Cookery Grade 9. Pasig City, Philippines: Department of Education.',
          'Department of Education (DepEd). (2020). Grade 9 TLE Cookery Most Essential Learning Competencies (MELCs) Curriculum Guide. Pasig City, Philippines: Department of Education.',
          'Technical Education and Skills Development Authority (TESDA). (2015). Training Regulations for Commercial Cooking NC II / Cookery NC II (Module 3: Preparing Hot and Cold Appetizers & Performing Mise en Place). Taguig City, Philippines: TESDA.',
        ],
      },
    },
  },
  {
    id: '04',
    title: 'Generate Image',
    subtitle: 'AI Visual Transformation — Reference Photo & Descriptive Prompt',
    date: '',
    mediaLabel: 'Before & After',
    description:
      'In this activity, I wrote a prompt to generate an image that I wanted to create. At first, my descriptions were too simple and the results weren’t exactly what I had in mind, but as I learned to add more details — like style, lighting, and specific elements — the images became much clearer and more useful for my future lessons. I realized that visual aids are powerful tools in teaching, and knowing how to describe what I need is the key to getting good results. I want to improve by practicing more descriptive prompts, double-checking that all details are accurate and appropriate, and learning the proper ethical guidelines for using AI-generated images in educational materials.',
    media: {
      type: 'gallery-prompt',
      items: [
        { src: 'assets/img/act-03-before.jpg', alt: 'Original indoor portrait photo used as reference for AI image generation' },
        { src: 'assets/img/act-03-after.jpg', alt: 'AI-generated nighttime neon city street portrait with motion blur and light trails' },
      ],
      prompt:
        'Experimental ultra-realistic smartphone photo of a person based on the reference image, taken at night on a city street, from a high angle, showing a three-quarter back profile, with heavy motion blur and light trails. The image feels dynamic, distorted, and slightly chaotic. He is wearing sunglasses, with hair catching colored light. His head is slightly tilted back and to the side, giving a relaxed, almost daydreaming expression. Lighting & Effects: Strong mixed neon lighting dominated by yellow and orange tones with hints of green, creating abstract streaks and color smears across the frame. Light trails stretch diagonally, suggesting camera movement or slow shutter. Parts of the face and body remain recognizable, but most of the scene is blurred due to intentional camera shake. Environment: A nighttime city street with faint silhouettes of buildings and streetlights. On one side, a graffiti-style neon sign glows green, partially readable but distorted. Camera: Handheld smartphone, slow shutter effect, motion blur, slightly tilted. Close to medium shot, off-center framing. Light trail distortion dominates the composition. Style: experimental, abstract, nightlife aesthetic, neon chaos, long exposure feel, not clean or sharp, no HDR, intentional blur, artistic imperfections. Aspect ratio 3:4.',
    },
  },
  {
    id: '05',
    title: 'PowerPoint Presentation (Gamma.com)',
    subtitle: 'Mise en Place & Fresh Cold Appetizers — 10-Slide Visual Deck',
    date: '',
    mediaLabel: 'Google Slides',
    description:
      'In this activity, I used Gamma to create a presentation, and I was impressed by how quickly it produced a clean, professional-looking design. It helped me organize my content beautifully without spending hours adjusting layouts. However, I also noticed that I still need to carefully edit the text so my slides only highlight the most important points and don’t look too crowded. I learned that a good presentation guides the audience without overwhelming them with words. I need to improve by practicing simpler slide designs, keeping text concise, and rehearsing my delivery so I can explain my lessons naturally instead of just reading from the screen.',
    media: {
      type: 'google-slides',
      thumb: 'assets/img/act-04-gamma.jpg',
      items: [
        { src: 'assets/img/act-04-gamma.jpg', alt: 'Gamma presentation slide preview showing Mise en Place and Fresh Cold Appetizers' },
      ],
      embedUrl: 'https://docs.google.com/presentation/d/1HwT8tPi77UDpMCGf1YmU5zZfQjP12v7F/embed?start=false&loop=false&delayms=5000',
      slidesUrl: 'https://docs.google.com/presentation/d/1HwT8tPi77UDpMCGf1YmU5zZfQjP12v7F/edit?slide=id.p1#slide=id.p1',
      pptxUrl: 'assets/docs/mise-en-place-fresh-cold-appetizers.pptx',
    },
  },
  {
    id: '06',
    title: 'Application (Google AI Studio)',
    subtitle: 'Garde Manger — Interactive Culinary Web Application',
    date: '',
    mediaLabel: 'Web App',
    description:
      'Exploring Google AI Studio opened my eyes to the many different ways that artificial intelligence can support me as a future educator. I tried using the tool to draft my lesson guides, create example scenarios for group activities, and make sets of guide questions for our class discussions. It amazed me how much time I can save during my lesson preparation. However, this activity also gave me a very important realization: AI is only an assistant and never a complete replacement for my own critical thinking. Every output that AI creates still needs my careful review so I can make sure that the content fits my curriculum and the unique needs of my learners. I will build a routine of fact-checking, editing, and improving all AI-generated materials before I share them with anyone. I will also practice writing better prompts so the AI can give me more relevant and useful drafts. Most importantly, I will keep studying our official curriculum guides so I can confidently evaluate whether the AI’s suggestions are aligned with the learning goals that I need to achieve for my TLE classes.',
    media: {
      type: 'web-app',
      tag: 'Google AI Studio · Garde Manger',
      appUrl: 'https://garde-manger-1.ai.studio/',
    },
  },
  {
    id: '07',
    title: 'Oral Recitation',
    subtitle: 'Classroom Q&A and Spontaneous Articulation',
    date: '',
    mediaLabel: '1 Photo',
    description:
      'In this activity, I answered questions during our oral recitation sessions. I admit I felt nervous at first and my heart was beating fast, especially when I wasn’t completely sure about my answer. But every time I spoke, I felt a little more confident. I learned that truly understanding a topic means being able to explain it in my own words, not just memorizing definitions from my notes. I also realized that it’s okay to say “I’m not sure yet” as long as I make an effort to learn the correct answer. I need to improve by reviewing my notes more consistently so I can recall concepts faster, practicing speaking at a steady pace, and not letting nervousness stop me from sharing what I know.',
    media: {
      type: 'gallery',
      items: [
        { src: 'assets/img/act-05-recitation.jpg', alt: 'Carmela answering a prompt in front of the smartboard during classroom oral recitation' },
      ],
    },
  },
  {
    id: '08',
    title: 'Enroll to Arden University (Certificate)',
    subtitle: 'FutureLearn & Arden University — Mindset for Success',
    date: '',
    mediaLabel: 'Certificate',
    description:
      'In this activity, I completed a free online certification course from Arden University alongside my regular college requirements. Honestly, there were moments when I felt overwhelmed — balancing my usual assignments with this extra course wasn’t always easy, and there were days I just wanted to take a break instead of finishing another module. But seeing that certificate with my name on it gave me such a strong sense of pride and achievement. It reminded me that learning truly doesn’t stop after graduation; professional development is a continuous journey. I need to improve my time management skills so I can better balance my studies with future training opportunities, and keep building an organized portfolio of certifications that will help me grow as an educator.',
    media: {
      type: 'gallery',
      contain: true,
      items: [
        { src: 'assets/img/act-06-arden-cert.jpg', alt: 'FutureLearn and Arden University Certificate of Achievement awarded to Carmela Joy Lamadrid' },
      ],
    },
  },
  {
    id: '09',
    title: 'Unit 6: Innovative Technologies for Teaching, Learning, and Assessment',
    subtitle: 'Interactive Digital Teaching & Assessment Module (5 of 5 Done)',
    date: '',
    mediaLabel: '5 of 5 Done',
    description:
      'In this activity, I studied various innovative technologies that can be used not only to deliver lessons but also to assess what my students have actually learned. Before this unit, I used to think that assessment only meant giving written tests and checking if students memorized their lessons. Now I realize there are so many creative digital tools that can help me measure my students’ practical skills, performance, and understanding in much more authentic ways. It completely changed how I view classroom assessment. I need to improve by taking more time to explore each tool personally, practice creating sample assessments with them, and build a personal collection of resources that I can confidently use once I have my own classroom.',
    media: {
      type: 'gallery',
      contain: true,
      items: [
        { src: 'assets/img/act-07-unit6.jpg', alt: 'Unit 6 Innovative Technologies for Teaching, Learning, and Assessment completion screen' },
      ],
    },
  },
  {
    id: '10',
    title: 'World Café Activity',
    subtitle: 'Collaborative Table Discussions & Shared Teaching Insights',
    date: '',
    mediaLabel: '1 Photo',
    description:
      'In this activity, we rotated from table to table and exchanged ideas with different groups of classmates. At first, I felt a little nervous and hesitant to share my own thoughts because I’m naturally a quiet person. But as I listened to my groupmates sharing their own experiences, challenges, and creative teaching ideas, I felt encouraged and inspired. I realized that my classmates and I have so much to learn from each other, and teamwork really does produce better ideas than working alone. I need to improve by becoming more confident in speaking up during group discussions, being a more attentive listener when others are talking, and valuing every contribution that my future students will share in my classroom.',
    media: {
      type: 'gallery',
      items: [
        { src: 'assets/img/act-08-world-cafe.jpg', alt: 'Small group discussion circle during the World Café classroom activity' },
      ],
    },
  },
  {
    id: '11',
    title: 'Unit 7: Social, Ethical, and Legal Responsibilities in Technology Use',
    subtitle: 'Digital Citizenship, Privacy & Responsible Tech Module (6 of 6 Done)',
    date: '',
    mediaLabel: '6 of 6 Done',
    description:
      'In this activity, I learned about the important principles of copyright, protecting learner privacy, preventing the spread of misinformation, and modeling responsible digital citizenship. Some lessons really made me pause and reflect on my own online behavior and the kind of example I will be setting for my students someday. It made me realize that being a teacher means I carry a big responsibility — my students will look up to me not just for what I teach, but also for how I act and use technology myself. I need to improve by making these ethical principles a natural part of my daily practice, and planning regular lessons that will help my future students become responsible, respectful, and ethical digital citizens.',
    media: {
      type: 'gallery',
      contain: true,
      items: [
        { src: 'assets/img/act-09-unit7.jpg', alt: 'Unit 7 Social, Ethical, and Legal Responsibilities in Technology Use completion screen' },
      ],
    },
  },
  {
    id: '12',
    title: 'Week-Talk: Deal or No Deal',
    subtitle: 'Interactive Classroom Game Review Session',
    date: '',
    mediaLabel: '1 Photo',
    description:
      'In this activity, our class reviewed lessons through the “Deal or No Deal” game format. It was such a fun and lively experience that I barely felt like I was studying — the friendly competition made recalling important concepts much easier and more enjoyable. I noticed that I remembered answers better because the activity was interactive and engaging. It gave me a wonderful idea for my own future classes: learning and reviewing don’t always have to be serious or stressful. I need to improve by reviewing my notes little by little every week instead of cramming everything right before an assessment, and collecting simple game ideas that I can use to make my future students’ learning experience just as fun and memorable.',
    media: {
      type: 'gallery',
      items: [
        { src: 'assets/img/act-10-deal-or-no-deal.jpg', alt: 'Carmela and classmate standing in front of the Week-Talk Deal or No Deal classroom screen' },
      ],
    },
  },
  {
    id: '13',
    title: 'Advocacy — “Every Drop Counts”',
    subtitle: 'Water Conservation Video Campaign · “Save Water Today for a Better Tomorrow!”',
    date: '',
    mediaLabel: 'Video · 2 Frames',
    description:
      'In this activity, we created and presented our advocacy project titled “Every Drop Counts,” which focuses on raising awareness about environmental concerns specifically related to water conservation. It reminded everyone that water is a precious and limited resource, and that we all have the responsibility to use it wisely instead of wasting it. Our campaign carried the meaningful message: “Save Water Today for a Better Tomorrow!” Working on this advocacy made me realize that small changes in our daily habits — like turning off the faucet while brushing our teeth or fixing leaks right away — can actually make a huge difference in protecting our environment. It felt really fulfilling to know that I was not just completing a school requirement, but also using my voice to encourage others to care for our planet. What I need to improve is finding more creative and engaging ways to share this important message so it reaches even more people and truly inspires them to take action in their own homes and communities.',
    media: {
      type: 'local-video',
      tag: 'Advocacy Campaign Video',
      videoSrc: 'assets/video/every-drop-counts.mp4',
      posterSrc: 'assets/img/act-11-advocacy-2.jpg',
      items: [
        { src: 'assets/img/act-11-advocacy-1.jpg', alt: 'Advocacy campaign clip highlighting environmental pollution reduction efforts' },
        { src: 'assets/img/act-11-advocacy-2.jpg', alt: 'Advocacy video frame showing a dripping water faucet for water conservation awareness' },
      ],
    },
  },
];

export const REFLECTION = {
  title: 'Overall Reflection',
  paragraphs: [
    'Throughout this semester, the different activities in PCK 2 have truly broadened my perspective on what it means to be a future educator in this digital age. From exploring how teachers are already using artificial intelligence to creating my own lesson plans, visual aids, and presentations, I’ve learned that technology is a powerful tool, but it works best when guided by a teacher’s careful judgment and personal touch. I’ve come to see that although AI can provide excellent beginning points and save a lot of time, it can never replace the creativity, empathy, and professional judgment that only a human instructor can give. Furthermore, I discovered that clear communication — whether in writing survey questions, creating image prompts, or giving a presentation — is a talent I will keep honing since it greatly affects how well ideas are grasped.',
    'Beyond technical knowledge, this path molded me personally. Finishing a certification program in addition to my regular coursework helped me to appreciate the importance of persistence and ongoing education, even when things seem unattainable. Stepping outside of my comfort zone by engaging in oral recitation activities and the World Café helped me realize that my voice matters and that I have a great deal to learn from my classmates. I also grew to have a greater sense of accountability, realizing that as a future educator I am not merely a teacher, but also a role model. The lectures on ethical technology usage and our campaign for water conservation reminded me that my decisions, in real life as well as online, impact others and that I have a responsibility to lead with honesty, compassion, and awareness of the environment around me.',
    'I am aware that there is yet so much to enhance going forward. I want to be more confident in presenting my ideas, more effective in managing my time, and more deliberate in incorporating technology in ways that genuinely benefit my students. These encounters have given me the proper attitude for teaching as well as knowledge: it is a lifelong process of learning, developing, and adapting. Knowing that everything I have learned here will one day enable me to design significant, interesting, and responsible learning experiences for my own students, I am enthused and eager to continue honing my craft.',
  ],
};

export const SNAPSHOTS = [
  {
    src: 'assets/img/act-05-recitation.jpg',
    alt: 'Carmela answering a prompt during classroom oral recitation',
  },
  {
    src: 'assets/img/act-10-deal-or-no-deal.jpg',
    alt: 'Carmela beside the Week-Talk Deal or No Deal screen',
    focusRight: true,
  },
  {
    src: 'assets/img/act-03-after.jpg',
    alt: 'AI-generated neon street portrait from Generate Image activity',
  },
  {
    src: 'assets/img/act-01-survey.jpg',
    alt: 'Carmela and classmates during the Survey activity',
  },
  {
    src: 'assets/img/act-08-world-cafe.jpg',
    alt: 'Collaborative small group circle during World Café',
  },
  {
    src: 'assets/img/act-03-before.jpg',
    alt: 'Original reference portrait from Generate Image activity',
  },
  {
    src: 'assets/img/act-04-gamma.jpg',
    alt: 'Gamma Cookery presentation preview on Mise en Place & Fresh Cold Appetizers',
  },
];
