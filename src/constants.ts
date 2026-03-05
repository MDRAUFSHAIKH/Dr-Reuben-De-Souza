import { Procedure, Review } from './types';

export const DOCTOR_DETAILS = {
  name: "Dr. Reuben De Sousa",
  title: "Plastic Surgeon in Panaji, Goa",
  tagline: "Restore and Rejuvenate Yourself with Quality Plastic Surgery in Goa",
  credentials: [
    "Dual Board Certified (MCh + DNB Plastic Surgery)",
    "National Gold Medallist in Plastic Surgery",
    "Trained at Armed Forces Medical College",
    "International experience: Paris (France) and Bahrain Royal Medical Services"
  ],
  address: "CMM Hospital, Off Fr. Agnelo Road, Altinho, Panaji, Goa 403001",
  phone: "09423810573",
  whatsapp: "919423810573",
  email: "contact@drreubendesousa.com",
  rating: 5.0,
  reviewCount: 26,
  hours: "Mon - Sat: 10:00 AM - 06:00 PM"
};

export const PROCEDURES: Procedure[] = [
  {
    id: '1',
    title: 'Liposuction',
    slug: 'liposuction',
    category: 'Body',
    description: 'Advanced body contouring to remove stubborn fat deposits and sculpt your silhouette.',
    image: 'https://lh3.googleusercontent.com/d/1VIIkIcDjULSAkG_1lcDdq34TP-l75sU9',
    details: {
      overview: 'Liposuction is a surgical procedure that uses a suction technique to remove fat from specific areas of the body, such as the abdomen, hips, thighs, buttocks, arms or neck.',
      candidates: ['Individuals with stubborn fat pockets', 'Good skin elasticity', 'Stable weight'],
      benefits: ['Improved body contour', 'Permanent fat removal', 'Boosted self-confidence'],
      steps: ['Anesthesia', 'Incision', 'Fat Suction', 'Closing Incisions'],
      recovery: 'Most patients return to work within a week. Full results visible in 3-6 months.',
      risks: ['Bruising', 'Swelling', 'Numbness', 'Infection (rare)'],
      faqs: [
        { question: 'Is liposuction for weight loss?', answer: 'No, it is for body contouring and removing localized fat.' },
        { question: 'Are results permanent?', answer: 'Yes, as long as you maintain a stable weight.' }
      ]
    }
  },
  {
    id: '2',
    title: 'Tummy Tuck',
    slug: 'tummy-tuck',
    category: 'Body',
    description: 'Abdominoplasty to remove excess skin and tighten abdominal muscles for a flatter stomach.',
    image: 'https://lh3.googleusercontent.com/d/1sF44uLoX1-gs1ON5o5uoFCEngo0drCJP',
    details: {
      overview: 'A tummy tuck removes excess fat and skin and, in most cases, restores weakened or separated muscles creating an abdominal profile that is smoother and firmer.',
      candidates: ['Excess abdominal skin', 'Weakened abdominal muscles', 'Post-pregnancy changes'],
      benefits: ['Flatter abdomen', 'Tighter muscles', 'Improved posture'],
      steps: ['Incision', 'Muscle Repair', 'Skin Removal', 'Closing'],
      recovery: '2-4 weeks for initial recovery. Avoid strenuous activity for 6 weeks.',
      risks: ['Scarring', 'Fluid accumulation', 'Poor wound healing'],
      faqs: [
        { question: 'Will I have a scar?', answer: 'Yes, but it is usually placed low enough to be hidden by swimwear.' }
      ]
    }
  },
  {
    id: '3',
    title: 'Breast Augmentation',
    slug: 'breast-augmentation',
    category: 'Breast',
    description: 'Enhancing breast size and shape using high-quality implants or fat transfer.',
    image: 'https://lh3.googleusercontent.com/d/1TBnR-RVWVIvDiVMOlEz63ftW2XFCVj7_',
    details: {
      overview: 'Breast augmentation involves using breast implants or fat transfer to increase the size of your breasts or restore breast volume that has been lost.',
      candidates: ['Small breast size', 'Asymmetry', 'Loss of volume after pregnancy'],
      benefits: ['Increased volume', 'Better symmetry', 'Enhanced proportions'],
      steps: ['Incision', 'Pocket Creation', 'Insertion', 'Closing'],
      recovery: '1-2 weeks. Full recovery in 4-6 weeks.',
      risks: ['Capsular contracture', 'Implant rupture', 'Changes in sensation'],
      faqs: [
        { question: 'How long do implants last?', answer: 'They are not lifetime devices but typically last 10-20 years.' }
      ]
    }
  },
  {
    id: '4',
    title: 'Rhinoplasty',
    slug: 'rhinoplasty',
    category: 'Face',
    description: 'Reshaping the nose for aesthetic harmony or functional improvement.',
    image: 'https://lh3.googleusercontent.com/d/17vvNqBkvVvg7ff3jm4rO0ppTa9wdVKNX',
    details: {
      overview: 'Rhinoplasty is surgery to change the shape of the nose. The motivation for rhinoplasty may be to change the appearance of the nose, improve breathing or both.',
      candidates: ['Dissatisfaction with nose shape', 'Breathing issues', 'Nasal trauma'],
      benefits: ['Facial harmony', 'Improved breathing', 'Corrected birth defects'],
      steps: ['Anesthesia', 'Incision (Open or Closed)', 'Reshaping', 'Closing'],
      recovery: '1 week for splint removal. Swelling subsides over months.',
      risks: ['Difficulty breathing', 'Numbness', 'Asymmetry'],
      faqs: [
        { question: 'When can I see final results?', answer: 'Initial results in weeks, but final shape takes up to a year.' }
      ]
    }
  },
  {
    id: '5',
    title: 'Gynecomastia Surgery',
    slug: 'gynecomastia',
    category: 'Body',
    description: 'Reduction of enlarged male breasts for a more masculine chest contour.',
    image: 'https://lh3.googleusercontent.com/d/1gkU_uua2YlnK3X0prl12ovVkqXBipz4k',
    details: {
      overview: 'Gynecomastia surgery reduces breast size in men, flattening and enhancing the chest contours.',
      candidates: ['Men with enlarged breasts', 'Stable weight', 'Healthy individuals'],
      benefits: ['Masculine chest', 'Improved self-esteem', 'Better clothing fit'],
      steps: ['Liposuction', 'Excision', 'Closing'],
      recovery: '1 week return to work. 4 weeks for exercise.',
      risks: ['Asymmetry', 'Nipple sensation changes'],
      faqs: [
        { question: 'Is it permanent?', answer: 'Yes, provided a healthy lifestyle is maintained.' }
      ]
    }
  }
];

export const REVIEWS: Review[] = [
  {
    id: '1',
    author: 'Anjali M.',
    rating: 5,
    text: 'Dr. Reuben is an amazing surgeon. He explained everything so clearly and the results of my rhinoplasty are better than I imagined.',
    date: '2 months ago'
  },
  {
    id: '2',
    author: 'Vikram S.',
    rating: 5,
    text: 'Very professional and ethical. I felt safe throughout my procedure. Highly recommended for anyone in Goa looking for plastic surgery.',
    date: '1 month ago'
  },
  {
    id: '3',
    author: 'Norbert Gomes',
    rating: 5,
    text: "Dr. Reuben De Sousa healed my diabetic foot, allowing me to join my business sooner than I thought. I'm very grateful.",
    date: '3 months ago'
  },
  {
    id: '4',
    author: 'T .P R A K A S H',
    rating: 5,
    text: 'I recently underwent chin agumentation surgery , and iam very happy with my new face and look\n\nThe service was exceptional and iam thrilled with results.\n\nAnd I highly recommend Dr, Rueben de Souza for their expertise and care ,..but I want to say he is an "artist ,,',
    date: '3 months ago'
  },
  {
    id: '5',
    author: 'Becky Davis',
    rating: 5,
    text: "Had a breast reduction 2 weeks ago with Dr Reuben, very knowledgeable about all different surgeries, I'm loving the results already. when I have come back to uk Dr Reuben is still on hand for any questions I have, we spoke loads before the surgery no question was too much highly recommended.\nOnly down side for me was the hospital but that is only because I'm used to the hospitals in the UK.",
    date: '2 months ago'
  },
  {
    id: '6',
    author: 'Pratiksha Somkuwar',
    rating: 5,
    text: 'Amazing experience, Dr. Rueben is very knowledgeable. I am very thankful for his work, I got a big scar on my face, when I reached to him he immediately response postively assure that there will be no scar. He will handle everything.\nPS. - He even cancelled his movie to adjust my appointment.\nThank you so much doc. My scar completely gone because of your help only.',
    date: '1 month ago'
  },
  {
    id: '7',
    author: 'Luiza Fernandes',
    rating: 5,
    text: "Dr. Reuben De Sousa is one of the most trusted and best doctor I have come across. I visited many doctor's for my hernia surgery but all of them said it wouldn't be possible as I had alot of fats. Dr. Reuben made it possible in every way, I had an successful surgery. Even after discharge he takes care of his patients until they are fit and fine. I'm glad that my surgery was done under his hands.",
    date: '3 weeks ago'
  },
  {
    id: '8',
    author: 'Anupriya Sinha',
    rating: 5,
    text: "I have known Dr Reuben De Sousa for a long time.. I have consulted with him for a a variety of issues.. What I really like about him is that he is kind, considerate , very patient beside being extremely knowledgeable. It's amazing that he is able to provide such quality and affordable aesthetic care in Goa.. I would recommend him to anyone who is looking for plastic and reconstructive surgery",
    date: '2 weeks ago'
  }
];
